

module.exports = () => {
  return async (ctx, next) => {
    console.log("isNotArchived middleware");
    // Add `filters[isArchived][$eq]=false` to the query for non-archived pages
    ctx.query.filters = {
      ...ctx.query.filters,
      isArchived: {
        $eq: false,
      },
    }; 
    await next();
  };
};
