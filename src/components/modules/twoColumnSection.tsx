import React from "react";
import { PortableTextBlock } from "@portabletext/react";
import HeadingAndText from "@/components/atoms/HeadingAndText";
import ImageWithDescription from "@/components/atoms/SanityImageWithDescription";
import HeadingAndSubheadingList from "@/components/atoms/HeadingAndSubheadingList";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import FormattingOptionsWrapper from "@/components/global/FormattingOptionsWrappper";
import { FormattingOptionsType } from "@/sanity/lib/types";
import { HeadingWithLevelType } from "../atoms/HeadingWithLevels";
import { HeadingAndTextType } from "@/sanity/lib/types";

type ImageWithDescriptionType = {
  _type: "imageWithDescription";
  image: SanityImageSource;
  alt: string;
  description?: string;
};

type HeadingAndSubheadingListItem = {
  title: string;
  subheading?: string;
};

type HeadingAndSubheadingListType = {
  _type: "headingAndSubheadingList";
  heading: string;
  items?: HeadingAndSubheadingListItem[];
};

export type TwoColumnSectionProps = {
  left?: Array<HeadingAndTextType | ImageWithDescriptionType | HeadingAndSubheadingListType>;
  right?: Array<HeadingAndTextType | ImageWithDescriptionType | HeadingAndSubheadingListType>;
  columnWidth: "50-50" | "60-40" | "40-60";
  formattingOptions: FormattingOptionsType;
};

function renderColumnItem(
  item: HeadingAndTextType | ImageWithDescriptionType | HeadingAndSubheadingListType
) {
  switch (item._type) {
    case "headingAndText": {
      return <HeadingAndText headingWithLevels={item.headingWithLevels} text={item.text} />;
    }
    case "imageWithDescription": {
      return (
        <ImageWithDescription
          image={item.image}
          alt={item.alt}
          description={item.description}
        />
      );
    }
    case "headingAndSubheadingList": {
      return (
        <HeadingAndSubheadingList heading={item.heading} items={item.items} />
      );
    }
    default:
      return null;
  }
}

export default function TwoColumnSection({
  left,
  right,
  columnWidth,
  formattingOptions,
}: TwoColumnSectionProps) {
    
  const leftItem = left?.[0];
  const rightItem = right?.[0];

  const gridTemplateClass =
    columnWidth === "50-50"
      ? "md:grid-cols-2"
      : "md:grid-cols-5";

  const leftColSpan =
    columnWidth === "50-50" ? "md:col-span-1" : columnWidth === "60-40" ? "md:col-span-3" : "md:col-span-2";
  const rightColSpan =
    columnWidth === "50-50" ? "md:col-span-1" : columnWidth === "60-40" ? "md:col-span-2" : "md:col-span-3";
  return (
    <FormattingOptionsWrapper formattingOptions={formattingOptions}>
      <div className={`grid grid-cols-1 ${gridTemplateClass} gap-8 lg:gap-12`}>
        <div className={leftColSpan}>{leftItem ? renderColumnItem(leftItem) : null}</div>
        <div className={rightColSpan}>{rightItem ? renderColumnItem(rightItem) : null}</div>
      </div>
    </FormattingOptionsWrapper>
  );
}


