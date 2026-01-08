'use strict';

/**
 * Search Reindex Script
 * 
 * This script triggers a complete re-indexing of all searchable content types
 * for the search service. Can be run manually or scheduled as a cron job.
 * 
 * Usage:
 * npm run reindex:search
 * node scripts/reindex-search.js
 */

const { searchService } = require('../src/api/site-section/controllers/functions/search');

/**
 * Reindex all searchable content types
 * @param {Object} options - Reindex options
 * @param {string} options.locale - Specific locale to reindex (optional)
 * @param {string} options.siteSection - Specific site section to reindex (optional)
 * @param {Array<string>} options.contentTypes - Specific content types to reindex (optional)
 * @param {boolean} options.clearExisting - Whether to clear existing indexes first (default: true)
 */
async function reindexSearch(options = {}) {
  const {
    locale = null,
    siteSection = null,
    contentTypes = null,
    clearExisting = true
  } = options;

  console.log('🔍 Starting search reindex process...');
  console.log('Options:', {
    locale: locale || 'all locales',
    siteSection: siteSection || 'all site sections',
    contentTypes: contentTypes || 'all configured content types',
    clearExisting
  });

  try {
    // Clear existing indexes if requested
    if (clearExisting) {
      console.log('🗑️  Clearing existing search indexes...');
      searchService.clearIndexes();
      console.log('✅ Existing indexes cleared');
    }

    // Get current searchable content types
    const searchableTypes = searchService.getSearchableContentTypes();
    console.log('📋 Searchable content types:', searchableTypes);

    // Determine which content types to reindex
    const typesToReindex = contentTypes || searchableTypes;
    console.log('🔄 Content types to reindex:', typesToReindex);

    const results = [];
    let totalIndexed = 0;
    let successCount = 0;
    let errorCount = 0;

    // Reindex each content type
    for (const contentType of typesToReindex) {
      console.log(`\n📚 Indexing ${contentType}...`);
      
      try {
        const result = await searchService.indexContent(
          contentType, 
          strapi, 
          locale, 
          siteSection
        );
        
        results.push(result);
        totalIndexed += result.indexed;
        successCount++;
        
        console.log(`✅ ${contentType}: ${result.indexed} documents indexed`);
      } catch (error) {
        const errorResult = {
          success: false,
          contentType,
          error: error.message,
          indexed: 0
        };
        
        results.push(errorResult);
        errorCount++;
        
        console.error(`❌ ${contentType}: ${error.message}`);
      }
    }

    // Get final index status
    const finalStatus = searchService.getIndexStatus();

    // Summary
    console.log('\n📊 REINDEX SUMMARY');
    console.log('==================');
    console.log(`Total content types processed: ${typesToReindex.length}`);
    console.log(`Successful indexes: ${successCount}`);
    console.log(`Failed indexes: ${errorCount}`);
    console.log(`Total documents indexed: ${totalIndexed}`);
    console.log(`Total active indexes: ${finalStatus.totalIndexes}`);

    if (errorCount > 0) {
      console.log('\n❌ Errors encountered:');
      results
        .filter(r => !r.success)
        .forEach(r => console.log(`  - ${r.contentType}: ${r.error}`));
    }

    console.log('\n🎉 Search reindex process completed!');

    return {
      success: errorCount === 0,
      totalProcessed: typesToReindex.length,
      successCount,
      errorCount,
      totalIndexed,
      finalIndexCount: finalStatus.totalIndexes,
      results,
      finalStatus
    };

  } catch (error) {
    console.error('\n💥 Fatal error during reindex process:', error);
    throw error;
  }
}

/**
 * Parse command line arguments
 */
function parseArguments() {
  const args = process.argv.slice(2);
  const options = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    switch (arg) {
      case '--locale':
        options.locale = args[i + 1];
        i++; // Skip next argument as it's the value
        break;
      
      case '--site-section':
        options.siteSection = args[i + 1];
        i++; // Skip next argument as it's the value
        break;
      
      case '--content-types':
        options.contentTypes = args[i + 1]?.split(',');
        i++; // Skip next argument as it's the value
        break;
      
      case '--keep-existing':
        options.clearExisting = false;
        break;
      
      case '--help':
        console.log(`
Search Reindex Script Usage:
node scripts/reindex-search.js [options]

Options:
  --locale <locale>              Reindex specific locale only (e.g., en, fr)
  --site-section <section>       Reindex specific site section only (e.g., library, archives, nbcl)
  --content-types <types>        Comma-separated list of content types (e.g., article,book,event)
  --keep-existing               Don't clear existing indexes before reindexing
  --help                        Show this help message

Examples:
  node scripts/reindex-search.js
  node scripts/reindex-search.js --locale en --site-section library
  node scripts/reindex-search.js --content-types article,book,event
  node scripts/reindex-search.js --keep-existing
        `);
        process.exit(0);
        break;
    }
  }

  return options;
}

/**
 * Main execution function
 */
async function main() {
  const startTime = Date.now();
  
  try {
    // Parse command line arguments
    const options = parseArguments();
    
    // Initialize Strapi
    console.log('🚀 Initializing Strapi...');
    const { createStrapi, compileStrapi } = require('@strapi/strapi');
    
    const appContext = await compileStrapi();
    const app = await createStrapi(appContext).load();
    
    // Set global strapi for the search service
    global.strapi = app;
    
    // Suppress verbose logging during reindex
    app.log.level = 'error';
    
    console.log('✅ Strapi initialized successfully');
    
    // Run the reindex process
    const result = await reindexSearch(options);
    
    // Cleanup
    await app.destroy();
    
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\n⏱️  Total execution time: ${duration} seconds`);
    
    // Exit with appropriate code
    process.exit(result.success ? 0 : 1);
    
  } catch (error) {
    console.error('\n💥 Script failed:', error);
    
    // Try to cleanup if strapi was initialized
    if (global.strapi) {
      try {
        await global.strapi.destroy();
      } catch (cleanupError) {
        console.error('Cleanup error:', cleanupError);
      }
    }
    
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⚠️  Received SIGINT, shutting down gracefully...');
  
  if (global.strapi) {
    try {
      await global.strapi.destroy();
    } catch (error) {
      console.error('Error during shutdown:', error);
    }
  }
  
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⚠️  Received SIGTERM, shutting down gracefully...');
  
  if (global.strapi) {
    try {
      await global.strapi.destroy();
    } catch (error) {
      console.error('Error during shutdown:', error);
    }
  }
  
  process.exit(0);
});

// Execute main function if this script is run directly
if (require.main === module) {
  main().catch((error) => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });
}

module.exports = {
  reindexSearch,
  main
};
