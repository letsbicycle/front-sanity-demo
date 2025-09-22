import { PortableTextBlock } from "next-sanity";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { HeadingWithLevelType } from "@/components/atoms/HeadingWithLevels";

export type HeroType = {
  _type: "hero";
  _key: string;
  headingWithLevels: HeadingWithLevelType;
  subheading: string;
  eyebrow: string;
}

export type LongformCopyType = {
  _type: "longformCopy";
  _key: string;
  title: string;
  content: PortableTextBlock[];
  formattingOptions: FormattingOptionsType;
}

export type HeadingAndTextType = {
  _type: "headingAndText";
  headingWithLevels: HeadingWithLevelType;
  text: PortableTextBlock[];
}

export type FormattingOptionsType = {
  _type: "formattingOptions";
  backgroundColor: string;
  paddingTop: "none" | "sm" | "md" | "lg";
  paddingBottom: "none" | "sm" | "md" | "lg";
}

export type ImageWithDescriptionType = {
  _type: "imageWithDescription";
  image: SanityImageSource; // SanityImageSource
  alt: string;
  description?: string;
}

export type HeadingAndSubheadingListItemType = {
  title: string;
  subheading?: string;
}

export type HeadingAndSubheadingListType = {
  _type: "headingAndSubheadingList";
  heading: string;
  items?: HeadingAndSubheadingListItemType[];
}

export type TwoColumnSectionColumnItem =
  | HeadingAndTextType
  | ImageWithDescriptionType
  | HeadingAndSubheadingListType;

export type TwoColumnSectionType = {
  _type: "twoColumnSection";
  _key: string;
  left?: TwoColumnSectionColumnItem[];
  right?: TwoColumnSectionColumnItem[];
  columnWidth: "50-50" | "60-40" | "40-60";
  formattingOptions: FormattingOptionsType; 
}
