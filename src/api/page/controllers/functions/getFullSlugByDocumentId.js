async function getFullSlugByDocumentId(strapi, documentId, targetLocale, siteSection, depth = 10) {
  try {
    // Build populate array based on depth
    const populateArray = [];
    for (let i = 0; i < depth; i++) {
      let parentPath = "parent";
      for (let j = 0; j < i; j++) {
        parentPath += ".parent";
      }
      populateArray.push(parentPath);
    }

    // Fetch the page with the specified parent depth
    const page = await strapi.documents('api::page.page').findFirst({
      filters: {
        documentId: { $eq: documentId },
        locale: { $eq: targetLocale }
      },
      populate: populateArray
    });

    if (!page) {
      return null;
    }

    // Build the full slug
    let fullSlug = page.slug;
    
    // Add parent slugs if they exist
    if (page.parent) {
      let currentParent = page.parent;
      const parentSlugs = [];
      
      while (currentParent && parentSlugs.length < depth) {
        parentSlugs.unshift(currentParent.slug);
        currentParent = currentParent.parent;
      }
      
      if (parentSlugs.length > 0) {
        fullSlug = parentSlugs.join('/') + '/' + fullSlug;
      }
    }

    // Add site section prefix if it exists in mapping
    if (siteSection !== 'library') {
      fullSlug = siteSection + '/' + fullSlug;
    }
    // else if (page.siteSection !== siteSection) {
    //   // If no mapping exists, use the page's site section
    //   fullSlug = page.siteSection + '/' + fullSlug;
    // }
    
    return fullSlug;
  } catch (error) {
    strapi.log.error(`Error getting full slug for documentId ${documentId} and locale ${targetLocale}:`, error);
    return null;
  }
}

// Site section mapping for different locales
const siteSectionMapping = {
  'en': {
    'library': '',
    'about': 'about',
    'archives': 'archives',
    'nbcl': 'nbcl',
    'contact': 'contact',
    'services': 'services'
  },
  'fr-CA': {
    'library': '',
    'about': 'a-propos',
    'archives': 'archives',
    'nbcl': 'nbcl',
    'contact': 'contact',
    'services': 'services'
  }
  // Add more locale mappings as needed
};

module.exports = getFullSlugByDocumentId;
