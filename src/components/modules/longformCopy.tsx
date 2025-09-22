import { PortableTextBlock } from "@portabletext/react";
import { FormattingOptionsType } from "@/sanity/lib/types";
import FormattingOptionsWrapper from "../global/FormattingOptionsWrappper";
import RichText from "../atoms/RichText";

export type LongformCopyProps = {
  title: string
  content: PortableTextBlock[]
  formattingOptions: FormattingOptionsType
}

export default function LongformCopy({ title, content, formattingOptions }: LongformCopyProps) {
  return (
    <FormattingOptionsWrapper formattingOptions={formattingOptions}>
        <h2>{title}</h2>
        <RichText value={content} />
    </FormattingOptionsWrapper>
  )
}