import React from 'react'
import HeadingWithLevels, { HeadingWithLevelType } from '@/components/atoms/HeadingWithLevels'

export type HeroProps = {
  headingWithLevels : HeadingWithLevelType
  subheading: string
  eyebrow: string
}

export default function Hero({ headingWithLevels, subheading, eyebrow }: HeroProps) {
  return (
    <section className="relative isolate">
      <div className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow ? (
            <p className="text-gray-600 dark:text-gray-400 mb-3 text-xs font-semibold uppercase tracking-wide sm:text-sm">
              {eyebrow}
            </p>
          ) : null}
          <HeadingWithLevels level={headingWithLevels.headingLevel} className="mb-4">
            {headingWithLevels.heading}
          </HeadingWithLevels>
          {subheading ? (
            <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400 sm:mt-6 sm:text-lg md:text-xl">
              {subheading}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
