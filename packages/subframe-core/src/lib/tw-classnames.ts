import classNames from "classnames"
import { createTailwindMerge, getDefaultConfig, validators } from "tailwind-merge"

// An interface, not a type alias: declaration emit inlines aliases into index.d.ts, where `typeof classNames` has no import.
export interface TwClassNames {
  (...args: Parameters<typeof classNames>): string
}

/**
 * Takes the class names of the theme's own fonts and shadows, such as `text-body` and `shadow-card`. Without them they
 * would count as a text color and a shadow color. Corners need no list, since every `rounded-*` class is one.
 */
export function createTwClassNames(subframeFontMixins: string[], subframeShadows: string[] = []): TwClassNames {
  const customTWMerge = createTailwindMerge(() => {
    const defaultConfig = getDefaultConfig()

    return {
      ...defaultConfig,
      theme: {
        ...defaultConfig.theme,
        borderRadius: [...defaultConfig.theme.borderRadius, validators.isAny],
      },
      classGroups: {
        ...defaultConfig.classGroups,
        shadow: [...defaultConfig.classGroups.shadow, ...subframeShadows],
        // "subframe-colors": [{ text: [isTextColor] }],
        "subframe-font-mixins": subframeFontMixins,
        // "font-size": [{ text: [isFontStyle] }, ...defaultConfig.classGroups["font-size"]],
        // leading: [{ text: [isFontStyle] }, ...defaultConfig.classGroups.leading],
        // "font-weight": [{ text: [isFontStyle] }, ...defaultConfig.classGroups["font-weight"]],
      },
      conflictingClassGroups: {
        ...defaultConfig.conflictingClassGroups,
        // font colors
        // "text-color": ["subframe-colors"],

        // font mixins
        // Applying a mixin replaces the individual typography utilities it bundles
        // (font-size, leading, font-weight, tracking). The reverse is only bidirectional
        // for font-size: a font-size utility replaces the whole mixin because both set
        // font-size and their cascade order is ambiguous. An explicit font-weight,
        // leading, or tracking is intentionally left to win via the cascade (Tailwind
        // emits those after font-size), so overriding one property preserves the rest
        // of the mixin.
        "subframe-font-mixins": ["font-size", "leading", "font-weight", "tracking"],
        "font-size": ["subframe-font-mixins"],
      },
    }
  })

  return (...args) => customTWMerge(classNames(...args))
}

// TODO: Remove. Going forward this is generated into a utils.ts file.
export const twClassNames = createTwClassNames([
  // old font mixins
  "text-label",
  "text-label-bold",
  "text-body",
  "text-body-bold",
  "text-subheader",
  "text-section-header",
  "text-header",
  "text-monospace-body",

  // new font mixins
  "text-caption",
  "text-caption-bold",
  "text-heading-3",
  "text-heading-2",
  "text-heading-1",
])
