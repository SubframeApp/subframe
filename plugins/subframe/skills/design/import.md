# Importing an existing design system

To bring in one existing page as it looks, capture it with import_capture. To rebuild one by hand, read get_design_guidance's pages topic.

## Establish the inventory

Inspect source tokens, Tailwind configuration, global CSS, fonts, icons, reusable components, and representative usages. For websites, inspect rendered states and accessible styles and assets. A screenshot cannot establish a complete system; distinguish observed values from inferences and identify inaccessible source material.

Compare the source inventory with the destination. Track source names, aliases, groups, modes, dependencies, and destination names and IDs. Define the full requested scope before importing; report progress as N of M.

## Fonts and icons

Import required fonts before the theme and required icons before components. Match families, weights, and styles against list_fonts; reuse identical destination assets. Resolve collisions deliberately: give different artwork distinct names unless replacement is intended. Carry returned import names into component references.

Extract SVG artwork from components or sprites when needed. Keep UI glyphs recolorable and preserve brand artwork's authored colors. Simplify unsupported SVG features only when appearance survives; inspect get_icon_info when fidelity is uncertain. Track upload failures separately.

## Theme mapping

Preserve semantic relationships and, in a full import, the entire requested token set, including tokens absent from the reference screen. Do not redesign the palette or type scale.

Use import_theme for supported Tailwind sources; translate other formats into supported source or edit_theme operations while retaining source mappings. Account for every skipped declaration as an import gap. Retain unsupported measurements in component styling where possible and report that they are not editable tokens.

Map light values to base values and dark values to overrides; enable dark mode before writing overrides. Check aliases in both modes. Keep separate brand themes distinct from dark mode. For multiple themes, inspect list_themes and map each source theme explicitly, keeping shared token meanings consistent.

Read affected themes back with get_theme to compare values, aliases, and overrides. Preserve existing references when merging equivalent roles. Report grouping structures that cannot be represented; record proposed token replacements as concrete mappings.

## Components and verification

Read each component's implementation, styles, dependencies, and usages, then port it yourself with create_component (set `from` to the matching template for a behavioral type) and edit_component. Read get_design_guidance's components topic first for the code Subframe supports. Build primitives before composites, reusing imported dependencies. Compare matching destination components; update intended matches rather than creating duplicates.

Preserve visual structure, variants, slots, and state styling. Keep API calls and application state in the source app; express visual states as variants or examples. Validate a representative component early before repeating the translation across the library.

Read each imported component back with get_component_info; compare screenshot_component with the source across light and dark modes, typography, dimensions, icons, variants, and states. Check representative existing pages with screenshot_page after shared token or asset changes.

Finish the requested inventory. Report tokens, fonts, icons, and components separately, including renamed mappings, failures, approximations, unsupported details, and remaining items. Count only items that exist in the destination; distinguish imported items from those visually verified.