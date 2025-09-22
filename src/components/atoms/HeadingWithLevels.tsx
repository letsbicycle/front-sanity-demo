import React, { type ElementType } from "react";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4";

export type HeadingWithLevelType = {
  heading: string;
  headingLevel: HeadingLevel;
}

export type HeadingWithLevelsProps = {
  level?: HeadingLevel;
  children: React.ReactNode;
  className?: string;
  id?: string;
};

function getHeadingClasses(level: HeadingLevel): string {
  switch (level) {
    case "h1":
      return "text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-default";
    case "h2":
      return "text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-default";
    case "h3":
      return "text-2xl sm:text-3xl lg:text-4xl font-semibold text-default";
    case "h4":
      return "text-xl sm:text-2xl lg:text-3xl font-semibold text-default";
    default:
      return "text-base sm:text-lg font-semibold text-default";
  }
}

const HeadingWithLevels = ({
  level = "h2",
  children,
  className,
  id,
}: HeadingWithLevelsProps) => {
  const Tag = (`${level}` as unknown) as ElementType;
  const base = getHeadingClasses(level);
  const classes = className ? `${base} ${className}` : base;
  return (
    <Tag id={id} className={classes}>
      {children}
    </Tag>
  );
}


export default HeadingWithLevels;