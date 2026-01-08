'use strict';

/**
 * page service
 */

const { createCoreService } = require('@strapi/strapi').factories;


module.exports = createCoreService('api::page.page');

// module.exports = createCoreService('api::page.page', ({ strapi }) => ({
  
//   // Custom service to publish content

//   // 1- get id, documentId and parentDocumentId from the request
//   // 2- get the saved draft using the id
//   // 3- create a new document with same documentId and parentDocumentId and add the published_at field
//   // 4- update all other records with the same parentDocumentId to set the isArchived field to true
//   // 5- return the updated page

//   // async publishContent(pageId) {
//   //     const updatedPage = await strapi.entityService.update('api::page.page', pageId, {
//   //         data: {
//   //             publishedAt: new Date().toISOString(), // Set the publishedAt field
//   //         },
//   //     });
//   //     return updatedPage;
//   // },

//   // Custom service to get all revisions of a parentDocumentId
//   // 1- get parentDocumentId from the request
//   // 2- get all records with the same parentDocumentId
//   // 3- return the list of revisions

//   // Custom service to restore a content
//   // 1- get id from the request
//   // 2- find the record with the same parentDocumentId and isArchived = false
//   // 3- Do a transaction:
//   // 3-1- update the found record to set isArchived = true
//   // 3-2- update the record with the id to set isArchived = false

//   // Custom service to get all published pages
//   // 1- add another criteria as isArchived = false

//   // Custom service to get a specific page
//   // 1- add another criteria as isArchived = false

// }));