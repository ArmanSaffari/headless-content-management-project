module.exports = () => {
  return async (ctx, next) => {
    const { method, url, query } = ctx.request;

    // Apply only to GET requests on API routes
    if (method === "GET" && url.startsWith("/api/") && !query.ignoreDeletedAt) {
      if (!query.filters) {
        query.filters = {};
      }

      // Check if deletedAt is already specified
      const hasDeletedAtFilter = Object.keys(query.filters).some(
        (key) => key === "deletedAt"
      );

      if (!hasDeletedAtFilter) {
        query.filters.deletedAt = { $null: true };
      }
    }

    await next();
  };
};
