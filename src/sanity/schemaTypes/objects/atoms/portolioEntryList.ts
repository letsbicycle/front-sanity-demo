const portfolioEntryList = {
  title: "Portfolio Entry List",
  name: "portfolioEntryList",
  type: "object",
  fields: [
    { name: "portfolioEntries", title: "Portfolio Entries", type: "array", of: [{ type: "reference", to: [{ type: "portfolioEntry" }] }] },
  ],
};

export default portfolioEntryList;