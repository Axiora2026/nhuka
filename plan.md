# NHUKA Finance Website — Plan

## Product and implementation

Build a static, mobile-first company website for NHUKA Finance, centered on a branch directory and direct enquiries. The old URL requires ChatGPT sign-in, but the user supplied a branch flyer and a photo of NHUKA's storefront. Use only details visible in those references: the NHUKA Finance name, collection-branch framing, listed branch labels, central contact phone numbers, and storefront photo. Do not show the flyer’s bank account details. Do not infer products, investment advice, licensing, regulation, guarantees, operating hours, exact map coordinates, or response times. Describe the directory as locations shown on the supplied flyer and ask visitors to contact NHUKA to confirm details.

Deliver a static site with no backend or database. Use semantic HTML, CSS, and plain JavaScript for responsive navigation, live branch search, and click-to-call contact links. No map is used because precise addresses/coordinates are not available. The flyer is rasterized and some small print is uncertain, so omit doubtful branch-specific telephone strings. Use the supplied storefront photo as the primary image; the flyer can inform the palette/mark but must not be rendered as a page screenshot or expose account information.

## Project structure

- `index.html`: complete single-page site with home, about/approach, collection points, and contact sections.
- `styles.css`: responsive visual system, layouts, interaction states, and reduced-motion/accessibility rules.
- `script.js`: mobile menu, searchable/filterable collection-point directory, and footer year.
- `assets/nhuka-storefront.jpg`: user-provided location photograph.
- `assets/nhuka-mark.svg`: custom vector favicon.
- `manus-routes.json`: source route manifest for `/`.
- `app.config.ts`: project display logo metadata.
- `plan.md`: this implementation and design plan.
- `TODO.md`: independently deliverable outcome criteria and progress.

## Design direction

Use the user's storefront image and flyer as the source of brand character. **Design Movement:** contemporary African editorial finance, with restrained heritage cues and a precise, modern service-business finish. **Core principles:** clarity before persuasion; local presence made tangible; confidence without unsupported claims; calm usability on a phone. **Color philosophy:** warm ivory and pale sand draw from the printed flyer and storefront masonry; burnt orange carries the recognizable business accent; ink-charcoal provides legibility; forest green grounds the editorial section. **Layout paradigm:** an off-center editorial composition with a large storefront hero image, number-led branch directory, and a darker brand-story panel rather than a generic centered-card landing page. **Signature elements:** a circular NF monogram inspired by the supplied mark; orange location index tags; thin rules and editorial numerals. **Interaction philosophy:** direct, low-friction, touch-friendly navigation and branch discovery; call links are explicit and keyboard accessible. **Animation:** restrained transitions for hover, mobile menu and buttons; respect `prefers-reduced-motion`; no parallax or persistent movement. **Typography system:** high-contrast serif for display statements and neutral sans-serifs for navigation, controls and business facts, with system fallbacks. **Brand essence:** a locally present finance business helping visitors connect with NHUKA collection points; grounded, approachable, capable. **Brand voice:** plain, considerate and confident; examples: “Find your NHUKA collection point.” “Not sure where to go? Speak directly with NHUKA and confirm the details before you travel.” **Wordmark & logo:** custom circular NF monogram paired with a typographic NHUKA FINANCE wordmark, informed by the supplied sign. **Signature brand color:** burnt orange.

## Content and trust boundaries

The two user images are the factual source for this build. Use no fabricated customer quotes, regulatory badges, years-in-business claims, performance results or named finance products. Contact phones shown most clearly on the flyer: South Africa `+27 83 873 5949`, `+27 73 729 2506`; Zimbabwe `+263 776 00 6496`. If a flyer branch's local number is difficult to read, omit it rather than risk publishing the wrong contact. Phrase all branch list information as “Locations shown on the supplied NHUKA collection-branches flyer” and provide the central contact numbers for confirmation. Do not publish the bank account number or account name from the flyer. Include a simple contact section, but do not imply submissions are stored or sent: use direct `tel:`/`mailto:` links only for available phone contact and do not implement a fake enquiry form.
