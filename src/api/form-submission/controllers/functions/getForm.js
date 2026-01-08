async function getForm(documentId, locale) {
    // return await strapi.db
    //   .query('api::form.form')
    //   .findOne({
    //     where: { documentId, locale },
    //     populate: ['preSubmissionActions', 'postSubmissionActions', 'postSubmissionActions.template', 'onErrorActions', 'onErrorActions.template'],
    //   });
    const form = await strapi.documents("api::form.form").findOne({
        documentId: documentId,
        locale: locale || 'en',
        populate: ['preSubmissionActions', 'postSubmissionActions', 'postSubmissionActions.template', 'onErrorActions', 'onErrorActions.template'],
    });
    console.log("form", form);
    return form;
  }
  
  module.exports = getForm;