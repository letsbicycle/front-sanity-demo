import { ReactElement } from "react";

import * as ComponentModules from "@/components/modules";
import { HeroType, LongformCopyType, TwoColumnSectionType } from "@/sanity/lib/types";

type SanityModuleContent = HeroType | LongformCopyType | TwoColumnSectionType;

export const mapContentToComponents = (content: SanityModuleContent[], componentModules: typeof ComponentModules): (ReactElement | null)[] => {
  return content.map(({ ...contentProps }: SanityModuleContent) => {
    const key = contentProps._key;
    switch (contentProps._type) {
      case "hero":
        const Hero = componentModules["Hero"];
        const { headingWithLevels, subheading, eyebrow } = contentProps; 
        return <Hero key={key} headingWithLevels={headingWithLevels} subheading={subheading} eyebrow={eyebrow} />;
      case "longformCopy":
        const LongformCopy = componentModules["LongformCopy"];
        const { title, content } = contentProps;
        return <LongformCopy key={key} title={title} content={content} formattingOptions={contentProps.formattingOptions} />;
      case "twoColumnSection":
        const TwoColumnSection = componentModules["TwoColumnSection"];
        const { left, right, columnWidth } = contentProps;
        return (
          <TwoColumnSection
            key={key}
            left={left}
            right={right}
            columnWidth={columnWidth}
            formattingOptions={contentProps.formattingOptions}
          />
        );
      default:
        return null;
    }
  });
};
