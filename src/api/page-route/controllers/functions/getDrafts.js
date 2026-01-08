async function getDrafts({ locale, siteSection, sort, pagination } = {}, strapi) {
    try {

        console.log('getDrafts', locale, siteSection, sort, pagination);
        const knex = strapi.db.connection;

        // Default pagination values (Strapi defaults)
        const pageSize = pagination?.pageSize || 10;
        const page = pagination?.page || 1;
        const offset = (page - 1) * pageSize;

        // Build base query for draft pages (publishedAt is null)
        let query = knex('pages')
            .where('published_at', null)
            .where('locale', locale || 'en')
            .where('site_section', siteSection);

        // Filter out documents that have a published version
        // This excludes drafts that are modifications of published pages
        query = query.whereNotIn('document_id', function() {
            this.select('document_id')
                .from('pages')
                .whereNotNull('published_at')
                .where('locale', locale || 'en');
        });

        // Apply sorting
        if (sort) {
            if (Array.isArray(sort)) {
                sort.forEach(sortItem => {
                    if (typeof sortItem === 'string') {
                        const [field, direction] = sortItem.split(':');
                        query = query.orderBy(field, direction || 'asc');
                    }
                });
            } else if (typeof sort === 'string') {
                const [field, direction] = sort.split(':');
                query = query.orderBy(field, direction || 'asc');
            }
        } else {
            // Default sort by updated_at desc
            query = query.orderBy('updated_at', 'desc');
        }

        // Apply pagination
        query = query.limit(pageSize).offset(offset);

        // Execute query - only select document_id
        const drafts = await query.select('document_id');

        // Extract just the documentIds
        const documentIds = drafts.map(draft => draft.document_id);

        return documentIds;
    } catch (error) {
        strapi.log.error(error);

        throw new Error(error);
    }
}

module.exports = getDrafts;
