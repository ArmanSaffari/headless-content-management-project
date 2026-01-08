const generatePagePopulate = async () => {
  const populate = [
    "editedBy",
    "blocks",
    "blocks.files",
    "blocks.file",
    "blocks.items",
    "blocks.items.files",
    "blocks.items.file",
  ];

  return populate;
};

module.exports = generatePagePopulate;
