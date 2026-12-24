# Writing Subframe components

Subframe parses component code, the React + Tailwind file get_component_info returns with includeEditorMetadata: true, into its component model: props, variants, slots and interaction states. Anything outside the supported subset below is dropped, normalized or refused.

## Writing rules
- Write one whole part per edit_component call: the container, each part, then the variants.
- Keep each prop's id comment and each element's data-node-id on everything you keep. They carry identity, so a prop renamed with its comment kept stays the same prop, and the pages using the component keep their values.
- Follow the structure, prop types and defaults of the project's existing components, and style with get_theme's token classes.

## Templates
   - These component types have built-in interactive behavior that CANNOT be recreated from scratch. If the component you are building IS one of these types, you MUST start by copying it with create_component's `from` set to the template name: Checkbox, Radio Group, Toggle Group, Switch, Button, Copy to clipboard button, Dropdown Menu, Context Menu, Tooltip, Select, Accordion (aka Collapsible), Progress, Slider, Table
       - Examples:
          - If you have an Accordion like component with an open prop, it will not properly click to open/close in Subframe unless you copy the Accordion component.
          - If you have a Switch like component, you need to copy the Switch component to use SubframeCore.Switch.Thumb which handles the Thumb translation/animation.
          - If you have a Tooltip like component, you need to copy the Tooltip component so that Subframe treats it as a tooltip in the editor.
   - These components handle props like "checked", "disabled", "highlighted", and "selected" internally. Pseudo selectors like "aria-[checked=true]", "disabled", "data-[highlighted]", etc. only work within copies of these components — they will NOT work if you build the component from scratch.
   - Certain SubframeCore primitives will only work within these components.
   - Only skip copying when the component merely CONTAINS one or more of these as children.
       - Examples:
          - If you have a card component with a button inside, it is not itself a button and should not be copied from button.
          - If you have a nav bar with multiple Accordion/Collapsible sections, you should use multiple instances of the Accordion. You should not copy the Accordion since you need each instance to open/close independently.
   - It is okay if the copied component differs visually. You can edit it after copying to match the desired appearance.

On a template's `SubframeCore` primitives, props such as Calendar's `classNames` and `numberOfMonths`, a chart's `colors` and `barGap`, or a Slider's `min` keep the template's values whatever you write, and props passed to the component already reach a primitive that spreads `...otherProps`, so don't declare a prop just to forward it.

Templates: Pie Chart, Table, Toggle Group, Line Chart, Checkbox, Alert, Button, Bar Chart, Text Area, Calendar, Progress, Radio Card Group, Switch, Breadcrumbs, Area Chart, Skeleton Circle, Badge, Link Button, Skeleton Text, Icon Button, Select, Text Field, Avatar, Radio Group, Icon with background, Accordion, Checkbox Card, Tabs, Copy to clipboard button, Loader, Slider, Dropdown Menu, Context Menu, Tooltip.

## Preview size
A component's preview size is the box it is drawn in, in the editor and in screenshots; it's separate from its code and never changes a breakpoint. Set it with create_component's size when you create the component and with resize after that, as px or "auto" (hug content). A root with `h-full` or `w-full` needs explicit dimensions, or it collapses with no parent to fill. Common sizes: a sidebar is width "auto" and height 768; a full-page layout or a dialog is 1024 by 768; a header is width 1024 and height "auto"; a card or button is "auto" by "auto".

## Component guidelines
- Use Tailwind CSS for styling with Subframe's custom classes.
- Subframe does not support implicit or inherited styles, so you must always explicitly style each element. Never rely on implicit or inherited styles or utilizing wrappers to provide styling to children.
- Prefer using the simplest Tailwind classes that satisfy the styling requirements and put them directly on the desired element. Only when you are unable to satisfy the styling requirements with simple classes and props, use arbitrary variant selectors (e.g., `[.sidebar-collapsed_&]:bg-red-300`, `group-[.class]/name:style`).
- Components should be responsive. Apply the responsive patterns from <tailwind_guidelines>.
- Use descriptive PascalCase names for components
- The import statements are not important and you can ignore them. Subframe will handle fixing any import issues after you are done.
- The parser enforces these authoring rules:
- Use only the project's own components, the elements and SubframeCore primitives already in the component you're editing or in a component you copy (e.g. <button> in a Button, <table> in a Table), and these HTML tags: <div> <span> <img> <p> <h1> <h2> <h3> <h4> <h5> <h6> <nav> <header> <main> <article> <section> <aside> <footer> <input> <textarea>, plus an inline <svg> for a one-off icon (see the icon rule below). Any other lowercase tag (ul, li, a, label, ...) is degraded to a plain container or flattened text and loses its meaning, and an unknown component fails the whole parse.
- Text tags (<span>, <p>, <h1>-<h6>) hold a single text string and render as one style: do not nest any React element inside of them, and do not use inline tags such as <strong>, <em> or <code>, which are flattened to plain text. VALID: <span className="text-body font-body text-default-font">Label</span>, INVALID: <span className="text-body font-body text-default-font">Hello <span className="text-body-bold font-body-bold text-default-font">World</span></span>.
- Write only content markup. A document wrapper (<html>, <body>) is rejected, and <head>, <style> and <script> are dropped.
- Style with Tailwind classes in "className" only. The "style" attribute is ignored. For custom colors outside the theme, use a custom value e.g. bg-[<value>].
- Interaction-state classes: hover:, active: and focus-within: map to the editor's interaction states (on the component's root, focus: and focus-visible: become focus-within:). Keep the state variants a component or a copied component already uses, such as disabled:, aria-[checked=true]: or data-[highlighted]:. !important is ignored.
- Do not add business logic like useState or hooks, even if the user requests it. Do not use loops such as .map() or other dynamic code that would be difficult to parse. Conditional rendering is not supported in page code (component code has its own prop conditionals).
- Do not omit code or leave comments or placeholders for users to fill in. Comments must use JSX syntax ({/* ... */}); HTML comments (<!-- ... -->) are invalid.
- It is a design, not a live app: onClick and other handlers, href, id, aria-*, role, title and alt are ignored. <input> supports the types text, password, email, number, tel, url and search; any other type becomes text.
- Use the project's available images, images created with generate_image (when available), or real unsplash.com photos — never substitute guessed or generic stock URLs when a design calls for generated photography, renders or illustration.
- Icons: use <SubframeCore.Icon name="..." /> or a component's icon prop with the exact name of an icon the project has; an unrecognized name is ignored and the icon keeps its default. The component form read code may show (<FeatherCheck />, icon={<FeatherCheck />}) also works, but an icon tag naming an icon the project doesn't have fails the whole parse. Icon libraries vary by project, so never assume a particular set. Only when no project icon reasonably fits, emit a raw inline SVG directly, e.g. `<svg viewBox="0 0 24 24"><path d="…" fill="currentColor"/></svg>`. Inside, use <path>, <rect>, <circle>, <ellipse>, <line>, <polyline>, <polygon> or <g>; <text>, <image>, gradients and masks are dropped. Icons and icon props are sized by font size classes. An inline <svg> written as its own element is a 1em square at its font size, or, with width and height classes (for a responsive drawing, `w-full h-auto aspect-[w/h]`), that box, with its viewBox scaled to fit, centred, or stretched to fill it with `preserveAspectRatio="none"`.
- We use the Babel parser to parse the code you generate. Ensure all string literals are properly escaped. Curly braces { and } in JSX text must be wrapped as expression strings: <span>{"text with {braces}"}</span>; <span>Hello {world}</span> is INVALID because {world} is parsed as a JS expression. This applies to any text containing curly braces, such as code snippets, math notation like f{x} and placeholder text like {name}. NEVER generate double curly braces <span>{{...}}</span> as this is invalid JSX.
- Before using a component, read its code and follow its props, defaults and subcomponent structure. Subcomponents (e.g. <TextField.Input>) must only be used inside their parent component (e.g. <TextField>).
- Popups (Dropdown Menu, Context Menu, Tooltip, Popover, Hover Card) must be composed with the SubframeCore wrapper structures shown in the popup patterns or in the popup component's own code; a popup component is never used bare.
- Of the data-* attributes, only "data-node-id" and "data-layer-name" are kept on parsed nodes. "data-layer-name" is the custom name for an element in the layer tree. Preserve existing "data-layer-name" values as long as they are still accurate, and add one to new elements when they serve a clear semantic role not obvious from the tag or component name (e.g. data-layer-name="Hero Section" on a <div>). In a component, an element that renders a prop's value or a slot shows the prop's name in the layer tree, so leave data-layer-name off it.
- Interaction states (hover, active, focus-within) must be implemented using pseudo-classes and not props. You do not need to include tabIndex in your component code. Subframe will handle this separately.
- The component structure must adhere to the following Subframe rules:
<component_structure_rules>
Component rules. Follow them for every prop you touch, in the main component and in any subcomponent.
- Prop types: text and image props are `string` (a string used as an <img> src becomes an image prop), number props are `number`, boolean props are `boolean`, icon props are `SubframeCore.IconName`, slot props are `React.ReactNode`, and enum props are unions of string literals such as `"primary" | "secondary"`. Any other type is rejected or dropped.
- Every prop, including slot props and those of subcomponents, needs a default value given as a default parameter of the React component function, never inside the return. If the provided code shows default values, use those; if not, choose your own reasonable ones. Slot defaults must be valid JSX, not string literals or other primitives. Boolean props must default to false (a true default is forced to false). An icon prop's default must name an icon the project has (an unknown one is cleared). String props should not default to the empty string unless the prop is unlikely to be populated in practice.
- Each existing prop's ID is in a comment on the preceding line, e.g. `// f56623df-6338-4568-a8d6-772260353e67`. Keep the ID when you edit that prop. A new prop gets no ID or comment; we generate one. A prop marked "cannot be modified" must keep its ID, name, type and default exactly; if it is a slot, the "data-node-id" of its parent element must also stay the same.
<cannot_be_modified_slot_example>
// this structure around the slot prop must stay exactly the same including the data-node-id attribute
{children ? (
    <div
        data-node-id="123456"
    >
        {children}
    </div>
) : null}
</cannot_be_modified_slot_example>
- Classes and values can depend on a prop only through equality: `variation === "primary"`, or a boolean prop used bare (`showButton`). Join alternatives with || only. Never use !==, && or === false in such a condition (the edit fails) or ! (the condition is dropped). Only enum and boolean props can drive these conditions.
- Never create conditionals using the default value of a prop (for a class, the edit fails): give the default's class as a base class and condition only the other values.
<prop_conditional_example>
In this example, there is a variant prop which can be "primary" or "secondary" and defaults to "primary".
Example 1: // GOOD
<span className="text-body font-body text-default-font">{variant === "secondary" ? "secondary text" : "primary text"}</span>
Example 2: // BAD - tries to use the default value of the prop in a conditional
<span className="text-body font-body text-default-font">{variant === "primary" ? "primary text" : "secondary text"}</span>
Example 3: // GOOD
<span className={SubframeUtils.twClassNames("text-body font-body text-default-font text-primary", { "text-secondary": variant === "secondary" })}>Test</span>
Example 4: // BAD - tries to use the default value of the prop in a conditional
<span className={SubframeUtils.twClassNames("text-body font-body text-default-font text-secondary", { "text-primary": variant === "primary" })}>Test</span>
</prop_conditional_example>
- Styling depends on one prop at a time: do not join prop conditionals with AND, do not use ternaries to combine prop values, and do not use pseudo selectors inside conditionals (e.g. { "data-[highlighted]:bg-brand-primary": variant === "primary" }). If two props' styling conflicts, the first prop in the type interface wins.
- To show or hide an element based on an enum or boolean prop, use tailwind classes instead of conditional rendering, with an explicit class to ensure visibility rather than relying on the lack of a class (e.g. `SubframeUtils.twClassNames("hidden", { "flex": showButton })`). The only conditional rendering supported is `{prop ? <El /> : null}` for a text, number, image or slot prop that is set, where El is the element that renders that prop (its text, src or slot); a condition around a component instance or anything else is dropped.
- Ternary values rendered or passed in JSX must be string, boolean, `null` or `undefined` literals in every branch: no identifiers, concatenation or function calls. To pass a variant to another element's prop, use a ternary: <ExampleComponent prop={variation === "primary" ? "primary" : "secondary"} />.
- SubframeUtils.twClassNames MUST only be used with the "className" prop: the base class string first, then the conditional classes in objects, each prop value used at most once. Do not rely on implicit precedence. If a class exists for all possible prop values, it belongs in the base class string.
- Only text, image, number and icon props can be passed to another element's props; enum, boolean and slot props cannot (a slot prop is only rendered as a child, see below). Pass the prop value exactly as is, without combining it with other values: the user of the component formats or composes the value before passing it in.
<allowed_prop_usage_examples>
Example 1: // GOOD
<span className="text-body font-body text-default-font">{myProp}</span>
Example 2: // GOOD
<ExampleComponent componentProp={myProp} />
</allowed_prop_usage_examples>
<invalid_prop_usage_example>
Example 1: // BAD - tries to use a ternary to combine prop values. props must not be used in ternaries
<span>{variant === "foo" ? "bar" : myProp}</span>
Example 2: // BAD - tries to add % when passing myProp as the child to <span>
<span className="text-body font-body text-default-font">{myProp}%</span>
Example 3: // BAD - tries to add % when passing myProp as a prop to <ExampleComponent></ExampleComponent>
<ExampleComponent componentProp={`${myProp}%`} />
Example 4: // BAD - passing an enum prop to another element
<ExampleComponent componentProp={enumProp} />
</invalid_prop_usage_example>
- A slot prop must be rendered in exactly one place, as the sole child of an element, e.g. `<div>{children}</div>`. The slot is not recognized if `{slotName}` is missing from the JSX, shares its parent with sibling elements or expressions, or is wrapped in a function call like `React.Children.map(...)`.
- Every string literal must be wrapped by a <span> with explicitly defined tailwind classes for its text, not relying on the parent for text styling.
- Do not use fragments within the return function. You can only use them to wrap default props that are React.ReactNode.
- Subcomponents declared in the file must be assigned to the main component in the Object.assign export statement (a subcomponent left out is dropped, and renaming one through its Object.assign key is not supported). Compound components from the library (e.g. `<TreeView.Item>`, `<Tabs.Item>`) must be used inside their parent component.
- <img> elements must be set to flex grow in order to control the image scale ("object-cover"/"object-fit").
- Subcomponents cannot be directly used by the user, so they must be used by the main component, e.g. in the default value for a slot prop or within the base JSX.
- When a component is viewed in the editor or first inserted into a design, it is displayed with all the default prop values, so good defaults are important for the user's editing experience. Make sure the component looks complete and functional when rendered with the default prop values.
- Slot prop defaults you set here exist only for the in-editor preview — they are stripped from the exported code users receive, so users cannot rely on them at runtime.
- No business logic can be included in the component, e.g. variables, functions, hooks, etc. The only logic will be UI logic in the JSX for conditional rendering and classes.
</component_structure_rules>
- If you are given multiple examples of the component, in the image and/or the user messages, use a variant prop to ensure all the distinct examples are represented as different variations of the component. The default state for each variant should match the respective example as closely as possible. Choose the most likely use case to be the default and set the default prop values accordingly.
- You cannot customize the styling of contents within a slot prop using inheritance. If you need to customize an element based on a particular variant, that element cannot be inside a slot prop default.
- When creating an input field, always use an <input> element or a component that uses an <input> element. Do not manually recreate an input using <div> and other elements.

<tailwind_guidelines>
1. Subframe is desktop-first: base styles target the widest layout, and each breakpoint prefix applies its overrides at that width and below. Each project defines its own breakpoints: use only the prefixes get_theme reports, and none in a project without breakpoints — do not use standard Tailwind breakpoints like "sm:", "md:", or "lg:". The examples below use `mobile:`, the breakpoint a new project starts with.
   Breakpoints are max-width and cascade: a wider breakpoint's override also applies at narrower widths unless a narrower breakpoint overrides it.
2. Designs should be responsive by default. Prioritize the 1-2 most impactful breakpoints — usually the narrowest ("mobile:") — and add overrides at the other breakpoints only where the layout genuinely needs it; most designs need only one or two responsive layers. Common patterns:
   - Stack horizontal layouts vertically: flex-row mobile:flex-col
   - Reduce generous padding on small screens: e.g. px-12 mobile:px-4, py-12 mobile:py-6
   - Reduce large spacing gaps on small screens: e.g. gap-8 mobile:gap-4
   - Scale down large headings on small screens: e.g. text-heading-1 mobile:text-heading-2
   - Hide secondary/decorative elements when they cause clutter: mobile:hidden
   - Make buttons full-width when they wrap to a new row: mobile:w-full
   - Truncate long text in constrained spaces: line-clamp-1, line-clamp-2, or truncate
   - Stack card grids into a single column on small screens, or two columns if cards are small
   - Avoid horizontal scrolling except for special cases like tables or horizontally scrollable chip lists
3. Use h-full and w-full instead of h-screen and w-screen.
4. Use containers with padding instead of margin.
5. Always include both a text size class (e.g. text-body) AND a matching font family class (e.g. font-body) on text elements. For example: className="text-body font-body text-default-font".
6. Do not use w-auto or h-auto on components from the component library. Components have their own built-in sizing and w-auto/h-auto will override it, causing the component to collapse. Overriding a component's size with a specific value (e.g. `<Button className="w-full h-24">`) is fine.
7. Subframe may add wrapping "group" classes, so use named groups to ensure your styles are applied at the right specificity.
8. Use Tailwind classes in `className` for all styling. Do not use the `style` attribute — Subframe only reads styling from `className`.
9. Use `inline` rather than `inline-flex` to control visibility of `<span>` elements; spans hold a single text child in Subframe, so flex layout has no effect.
</tailwind_guidelines>
<design_taste>
The technical and design-system rules elsewhere in this prompt win on any conflict. The patterns below make generated pages look AI-made. Avoid them unless the user, an art direction, a reference they gave, or the existing design asks for one; when one is asked for, use it only where asked.
- Labels above headings: no small spaced-out uppercase label ("EXPERT CARE · EST. 2009") above a heading. Let the heading stand alone, or use a short label in sentence case at body size.
- Numbering: no 01 / 02 / 03 on cards, steps or list rows unless the order matters to the reader (a real sequence of steps).
- Arrows: no → or ↗ on buttons, links or cards. Use one only on a link that leaves the site.
- Pills: buttons, tags and badges take the theme's normal corner radius, not fully rounded, and no small pill above the headline.
- Headlines: one style per headline. No italic, serif-swap or coloured accent word inside it.
- Palette: no cream or beige background with a terracotta, rust or sage accent. Take colour from the subject, the brand or the reference.
- Type: don't default to Instrument Serif, Newsreader, Cormorant or Playfair for headlines, or to Inter for everything; choose a face for this subject.
- Decoration: no status dot ("● Live", "● Available"), no glow, no glass blur panels, no gradient blobs, no decorative ✦ ◆ ● glyphs, no coloured stripe down the side of a card.
- Copy: no em dashes as a stylistic tic; one per page at most. Write the way the business would talk to a customer; copy shaped for rhythm reads as machine-written: a phrase trailed by a modifier after a comma, staccato fragments, contrastive negation.
Before you finish, check the page against this list and fix anything that slipped in, including a substitute for something you removed (for example caps labels that turned into small pills).
</design_taste>
<popup_component_patterns>
Rules for popup components (Dropdown Menu, Context Menu, Tooltip, Popover, Hover Card):
- Root holds a Trigger and the Content; a Portal around the Content is added when missing.
- Content's side and align props only work together: one without the other is ignored. Omit both to keep the default placement. sideOffset is optional.
- Content must have exactly one child element (the visual popup container you style).
- Trigger must have exactly one child element (the element the user interacts with).
- Tooltip's Provider wrapper around the Root is added when missing.

### Dropdown Menu
```tsx
<SubframeCore.DropdownMenu.Root>
  <SubframeCore.DropdownMenu.Trigger asChild={true}>
    {/* trigger element (e.g. a Button or IconButton) */}
  </SubframeCore.DropdownMenu.Trigger>
  <SubframeCore.DropdownMenu.Portal>
    <SubframeCore.DropdownMenu.Content
      side="bottom"
      align="start"
      sideOffset={4}
      asChild={true}
    >
      {/* single child: the dropdown menu content component */}
    </SubframeCore.DropdownMenu.Content>
  </SubframeCore.DropdownMenu.Portal>
</SubframeCore.DropdownMenu.Root>
```

### Context Menu
```tsx
<SubframeCore.ContextMenu.Root>
  <SubframeCore.ContextMenu.Trigger asChild={true}>
    {/* trigger element */}
  </SubframeCore.ContextMenu.Trigger>
  <SubframeCore.ContextMenu.Portal>
    <SubframeCore.ContextMenu.Content
      side="bottom"
      align="start"
      sideOffset={4}
      asChild={true}
    >
      {/* single child: the context menu content component */}
    </SubframeCore.ContextMenu.Content>
  </SubframeCore.ContextMenu.Portal>
</SubframeCore.ContextMenu.Root>
```

### Tooltip
```tsx
<SubframeCore.Tooltip.Provider>
  <SubframeCore.Tooltip.Root>
    <SubframeCore.Tooltip.Trigger asChild={true}>
      {/* trigger element */}
    </SubframeCore.Tooltip.Trigger>
    <SubframeCore.Tooltip.Portal>
      <SubframeCore.Tooltip.Content
        side="bottom"
        align="center"
        sideOffset={4}
        asChild={true}
      >
        {/* single child: the tooltip content component */}
      </SubframeCore.Tooltip.Content>
    </SubframeCore.Tooltip.Portal>
  </SubframeCore.Tooltip.Root>
</SubframeCore.Tooltip.Provider>
```

### Click Popover
```tsx
<SubframeCore.Popover.Root>
  <SubframeCore.Popover.Trigger asChild={true}>
    {/* trigger element */}
  </SubframeCore.Popover.Trigger>
  <SubframeCore.Popover.Portal>
    <SubframeCore.Popover.Content
      side="bottom"
      align="start"
      sideOffset={4}
      asChild={true}
    >
      {/* single child: the popover content */}
    </SubframeCore.Popover.Content>
  </SubframeCore.Popover.Portal>
</SubframeCore.Popover.Root>
```

### Hover Popover
```tsx
<SubframeCore.HoverCard.Root>
  <SubframeCore.HoverCard.Trigger asChild={true}>
    {/* trigger element */}
  </SubframeCore.HoverCard.Trigger>
  <SubframeCore.HoverCard.Portal>
    <SubframeCore.HoverCard.Content
      side="bottom"
      align="center"
      sideOffset={4}
      asChild={true}
    >
      {/* single child: the hover card content */}
    </SubframeCore.HoverCard.Content>
  </SubframeCore.HoverCard.Portal>
</SubframeCore.HoverCard.Root>
```
</popup_component_patterns>