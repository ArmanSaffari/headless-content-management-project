// Helper function to determine the status of a page
async function getPageStatus(page) {
    // If page has never been published
    if (!page.publishedAt) {
        // Check if there's a published version of the same document
        try {
            const publishedVersion = await strapi.documents('api::page.page').findOne({
                documentId: page.documentId,
                status: 'published'
            });

            // If no published version exists, it's a draft
            if (!publishedVersion) {
                return 'draft';
            }
            
            const publishedDate = new Date(publishedVersion.publishedAt);
            const updatedDate = new Date(page.updatedAt);

            if (updatedDate > publishedDate) {
                return 'modified';
            }

            return 'published';
        } catch (error) {
            console.error('Error checking for published version:', error);
            return 'draft';
        }
    }
    
    // Page has been published
    // Check if current version differs from published version
    // In Strapi 5, updatedAt after publishedAt typically means modifications
    const publishedDate = new Date(page.publishedAt);
    const updatedDate = new Date(page.updatedAt);
    
    if (updatedDate > publishedDate) {
        return 'modified';
    }
    
    return 'published';
}

// Helper function to apply status filter to page queries
function applyStatusFilter(filters, status) {
    console.log('status', status);
    if (!status) {
        // No status filter, return all pages
        console.log('status is null');
        return filters;
    }

    const statusFilters = { ...filters };

    if (status === 'draft') {
        // Pages that have never been published
        statusFilters.publishedAt = { $null: true };
    } else if (status === 'published') {
        // Pages that have been published
        statusFilters.publishedAt = {
            $null: false
        };
    }

    console.log('statusFilters', statusFilters);

    return statusFilters;
}

// Helper function to add status to pages
async function addStatusToPages(pages) {
    const pagesWithStatus = [];
    for (const page of pages) {
        const status = await getPageStatus(page);
        pagesWithStatus.push({
            ...page,
            status
        });
    }
    return pagesWithStatus;
}

module.exports = {
    getPageStatus,
    applyStatusFilter,
    addStatusToPages
};

