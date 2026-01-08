const generateArticlePopulate = async () => {
  const populate = [
    "editedBy",
    "cover",
    "blocks",
    "blocks.files",
    "blocks.file",
    "blocks.items",
    "blocks.items.files",
    "blocks.items.file",
  ];

  return populate;
};

module.exports = generateArticlePopulate;
