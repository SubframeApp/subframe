# Subframe

Design or redesign app screens, websites and mockups that reflect your taste, not generic AI slop. Subframe is a visual design tool built on HTML and CSS.

## When to use it

- **Product UI** — Design apps, SaaS dashboards, admin panels and internal tools.
- **Websites** — Lay out landing pages, marketing sites and portfolios.
- **Ecommerce** — Mock up storefronts, product pages and checkout flows for Shopify and other online stores.

## What it can do

- **Find inspiration** from a curated library of real apps and landing pages.
- **Explore design directions** and compare variations side by side on the canvas.
- **Generate images** and place illustrations, icons and product shots in your layout.
- **Build clickable prototypes** by linking screens together.
- **Edit by hand or with AI.**
- **Look back at earlier versions**, so you can explore freely.
- **Remember your taste.** Subframe learns your preferences and records decisions in design documents so new screens build on them.
- **Build a design system** with headless components (Radix, shadcn, Base UI) and theme tokens. It is a single source of truth: new screens use it, and every screen updates when it changes.
- **Import an existing Tailwind theme**, dark mode included.
- **Implement designs in your codebase** in any frontend stack, including React, Vue or plain HTML, with Tailwind or CSS. When a design changes, your agent can see what changed and update just that.
- **Export any page or component** as PNG, JPG or PDF.

## How to use it

You need a Subframe account to use the plugin; a free plan is available. There is no limit on MCP tool calls for reading and editing designs.

1. **Install the plugin.** Open **Customizations** > **Marketplace** in Antigravity, or run `agy plugin install subframe@antigravity-plugins-partners`.
2. **Sign in.** Antigravity opens your browser to sign in to Subframe when the server connects. In the CLI, run `/mcp`, select the Subframe server, and choose **Authenticate**.
3. **Describe what you want.** Your Antigravity agent designs the pages and components in Subframe.
4. **Review the design** on the Subframe canvas in Antigravity's side pane. Compare variations, make edits or ask your agent for changes. Open the editor from the Plugins page or the "+" menu.
5. **Ask your agent to implement the design** in your codebase.

## Example prompts

- Help me redesign a screen from my app that looks too plain. Ask me for a screenshot and what I want to improve first.
- Show me a few design directions for an order and inventory dashboard so I can pick one before we build it.
- Design a mobile app flow for booking a workout class, from browsing the schedule to confirming a spot.
- Find inspiration for a restaurant website, then design a landing page with the menu, hours and a reservation button.
- Mock up a Shopify product page and checkout flow. Make the prototype clickable.
- Import my Tailwind theme, including dark mode, and build a design system for my app.

## Good to know

Your agent can create, edit and delete your Subframe projects and anything in them, and create access tokens for the Subframe CLI. To tailor Subframe to you, we save your design requests, choices and feedback with page snapshots, plus your role, goals and design tools the agent picks up from the chat. If a tool fails, the agent may send us a short report without your messages.

## Links

- [MCP server documentation](https://docs.subframe.com/agent/mcp-server)
- [Privacy policy](https://policies.subframe.com/privacy)
- [Terms of service](https://policies.subframe.com/tos)
- [Support](https://docs.subframe.com/faq)
