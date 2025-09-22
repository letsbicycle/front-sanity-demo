const header = {
  title: "Header",
  name: "header",
  type: "object",
  fields: [
    { name: "logo", title: "Logo", type: "image" },
    {
      name: "navigation",
      title: "Navigation",
      type: "array",
      of: [
        { type: "internalLinkWithLabel" },
      ],
    },
  ],
};

export default header;
