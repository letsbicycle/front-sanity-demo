import { type SchemaTypeDefinition } from "sanity";
// Documents
import homePage from "./documents/homePage";
import portfolioEntry from "./documents/portfolioEntry";
import siteSettings from "./documents/siteSettings";
import modulePage from "./documents/modulePage";
import portfolioLandingPage from "./documents/portfolioLandingPage";

// Objects
import header from "./objects/global/header";
import seoSettings from "./objects/global/seoSettings";
import formattingOptions from "./objects/global/formattingOptions";
import hero from "./objects/modules/hero";
import longformCopy from "./objects/modules/longformCopy";
import twoColumnSection from "./objects/modules/twoColumnSection";


// Atoms
import internalLinkWithLabel from "./objects/atoms/internalLinkWithLabel";
import blockContent from "./objects/atoms/blockContent";
import headingAndText from "./objects/atoms/headingAndText";
import imageWithDescription from "./objects/atoms/imageWithDescription";
import headingAndSubheadingList from "./objects/atoms/headingAndSubheadingList";
import headingLevel from "./objects/atoms/headingLevel";
import headingWithLevels from "./objects/atoms/headingWithLevels";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Documents
    homePage,
    portfolioEntry,
    portfolioLandingPage,
    siteSettings,
    modulePage,

    // Objects
    header,
    seoSettings,
    formattingOptions,
    hero,
    longformCopy,
    twoColumnSection,

    // Atoms
    blockContent,
    headingAndText,
    imageWithDescription,
    headingAndSubheadingList,
    headingLevel,
    headingWithLevels,
    internalLinkWithLabel,
  ],
};
