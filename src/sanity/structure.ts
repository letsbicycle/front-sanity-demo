import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Singleton Pages")
    .items([
      S.listItem()
        .title("Home Page")
        .id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Module Pages")
        .id("modulePages")
        .child(S.documentTypeList("modulePage")),
      S.divider(),
      S.listItem()
        .title("Portfolio Landing Page")
        .id("portfolioLandingPage")
        .child(S.document().schemaType("portfolioLandingPage").documentId("portfolioLandingPage")),
      S.listItem()
        .title("Portfolio Entries")
        .id("portfolioEntries")
        .child(S.documentTypeList("portfolioEntry")),
      S.divider(),
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
    ]);
