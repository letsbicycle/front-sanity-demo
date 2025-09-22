import React from "react";
import { PortableTextBlock } from "@portabletext/react";
import HeadingWithLevels, { HeadingWithLevelType } from "./HeadingWithLevels";
import RichText from "./RichText";

export type HeadingAndTextProps = {
  headingWithLevels: HeadingWithLevelType;
  text: PortableTextBlock[];
};

export default function HeadingAndText({ headingWithLevels, text }: HeadingAndTextProps) {
  return (
    <div className="space-y-4">
      <HeadingWithLevels level={headingWithLevels.headingLevel} className="mb-4">
        {headingWithLevels.heading}
      </HeadingWithLevels>
      <RichText value={text} className="prose dark:prose-invert max-w-none" />
    </div>
  );
}

