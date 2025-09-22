const internalLinkWithLabel = {
  title: "Internal Link",
  name: "internalLinkWithLabel",
  type: "object",
  fields: [
    { name: "label", title: "Label", type: "string" },
    {
      name: "reference",
      title: "Reference",
      type: "reference",
      to: [
        { type: "homePage" },
        { type: "modulePage" },
        { type: "portfolioLandingPage" },
        { type: "portfolioEntry" },
      ],
    },
  ],
};

export default internalLinkWithLabel;
