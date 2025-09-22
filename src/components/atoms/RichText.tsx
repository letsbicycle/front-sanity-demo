import React from "react";
import Image from "next/image";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { urlFor } from "@/sanity/lib/image";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import { getDimensionsFromRef } from "./SanityImageWithDescription";

type RichTextProps = {
  value: PortableTextBlock[];
  className?: string;
};


const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      type ImageValue = SanityImageSource & {
        caption?: string;
        width?: '100%' | '75%' | '50%';
      };
      const imageValue = value as unknown as ImageValue;
      const src = urlFor(imageValue).width(1600).auto("format").url();
      const intrinsic = getDimensionsFromRef(imageValue);
      const width = intrinsic?.width ?? 1600;
      const height = intrinsic?.height ?? 900;
      const caption = (value as Partial<ImageValue>)?.caption;
      const widthOption = (value as Partial<ImageValue>)?.width || '100%';
      const widthClass =
        widthOption === '75%'
          ? 'md:w-3/4 w-full'
          : widthOption === '50%'
          ? 'md:w-1/2 w-full'
          : 'w-full';

      return (
        <figure className={`my-6 ${widthClass} mx-auto`}>
          <Image
            src={src}
            alt=""
            width={width}
            height={height}
            sizes="100vw"
            className="w-full h-auto rounded-lg"
          />
          {caption ? (
            <figcaption className="mt-2 text-sm text-muted text-center">
              {caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
  },
  block: {
    normal: ({ children }) => (
      <p className="leading-7 text-default">{children}</p>
    ),
    h1: ({ children }) => (
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-default">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-default">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-default">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-default">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-300 dark:border-gray-700 pl-4 italic text-muted">
        {children}
      </blockquote>
    ),
    eyebrow: ({ children }) => (
      <p className="uppercase tracking-widest text-sm text-subtle">{children}</p>
    ),
    excerpt: ({ children }) => (
      <p className="text-lg text-muted italic">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 space-y-2 text-default">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 space-y-2 text-default">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="rounded bg-gray-100 dark:bg-gray-800 px-1 py-0.5 text-[90%]">
        {children}
      </code>
    ),
    indentation: ({ children }) => (
      <span className="inline-block pl-4">{children}</span>
    ),
    link: ({ children, value }) => {
      const href = (value as { href?: string })?.href || "#";
      return (
        <a
          href={href}
          className="underline underline-offset-2 decoration-gray-400 hover:decoration-gray-700 dark:hover:decoration-gray-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    },
    internalLink: ({ children }) => (
      <span className="underline underline-offset-2 decoration-dotted">{children}</span>
    ),
  },
};

export default function RichText({ value, className }: RichTextProps) {
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}

