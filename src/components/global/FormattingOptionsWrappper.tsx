import React from 'react'
import { FormattingOptionsType } from '@/sanity/lib/types';



type FormattingOptionsWrapperProps = {
  children: React.ReactNode;
  formattingOptions: FormattingOptionsType;
}

const getPaddingTopValue = (padding: "none" | "sm" | "md" | "lg") => {
  switch (padding) {
    case "none":
      return "pt-0";
    case "sm":
      return "pt-4 md:pt-8";
    case "md":
      return "pt-8 md:pt-12";
    case "lg":
      return "pt-12 md:pt-16";
  }
}

const getPaddingBottomValue = (padding: "none" | "sm" | "md" | "lg") => {
  switch (padding) {
    case "none":
      return "pb-0";
    case "sm":
      return "pb-4 md:pb-8";
    case "md":
      return "pb-8 md:pb-12";
    case "lg":
      return "pb-12 md:pb-16";
  }
}

export default function FormattingOptionsWrappper({ children, formattingOptions }: FormattingOptionsWrapperProps) {
    let { paddingTop, paddingBottom } = formattingOptions;
    paddingTop = paddingTop || "md";
    paddingBottom = paddingBottom || "md";
  return (
    <section className={`${formattingOptions.backgroundColor ?? "bg-transparent"} ${getPaddingTopValue(paddingTop)} ${getPaddingBottomValue(paddingBottom)}`}>
      {children}
    </section>
  )
}
