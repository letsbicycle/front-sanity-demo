import React from "react";

export type HeadingAndSubheadingListItem = {
  title: string;
  subheading?: string;
};

export type HeadingAndSubheadingListProps = {
  heading: string;
  items?: HeadingAndSubheadingListItem[];
};

export default function HeadingAndSubheadingList({ heading, items }: HeadingAndSubheadingListProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-default">
        {heading}
      </h3>
      {items && items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="">
              <div className="font-medium text-default">
                {item.title}
              </div>
              {item.subheading ? (
                <div className="text-sm text-muted">
                  {item.subheading}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

