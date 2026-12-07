# NHUKA Finance Website — Plan

## Product and implementation

Extend the existing static site into a customer-facing money-sending website. The user confirms that clients are charged a 5% fee on sending. Display that fee clearly and provide an interactive estimator that calculates five percent of the amount entered. Show the resulting fee and a clearly qualified illustrative total only if the fee is added on top; prominently advise the customer to verify whether NHUKA adds or deducts the fee and confirm the exact payable amount. The tool must not calculate foreign-exchange conversion or imply a transfer quote.

Keep the supplied storefront photograph and collection-point directory, plus the three flyer phone numbers. Add a clear send-money landing message, fee explanation and calculator, a practical contact-before-send process, destination/availability language carefully framed as requiring confirmation, FAQs, and call-to-action links. Do not fabricate exchange rates, send/receive currencies, daily limits, transfer turnaround, recipient payment methods, licenses, security standards, refund policies or transaction terms. This site remains informational: it must not take money, recipient data, identity documents or transfer instructions.

Use semantic HTML, CSS and plain JavaScript on the existing static server. There is no backend or online transaction flow. JavaScript updates the fee and indicative total for a positive amount, preserves the branch search and navigation, and exposes calculator changes accessibly. Preserve the route manifest and static build configuration. Check the fee arithmetic and the mobile CSS source as part of validating the revision.

## Project structure

- `index.html`: complete single-page money-sending customer journey, FAQ and location directory.
- `styles.css`: responsive visual system plus fee calculator, workflow and FAQ treatments.
- `script.js`: mobile navigation, 5% fee estimator, searchable branch directory, and dynamic year.
- `assets/nhuka-storefront.jpg`: user-provided NHUKA location photograph.
- `assets/nhuka-mark.svg`: custom vector favicon.
- `manus-routes.json`: route manifest for `/`.
- `app.config.ts`: project display logo metadata.
- `plan.md` and `TODO.md`: implementation plan and explicit delivery criteria.

## Design direction

Use the user's storefront image and flyer as the source of brand character. **Design Movement:** contemporary African editorial finance, with restrained heritage cues and a precise modern service-business finish. **Core principles:** make fees visible; clarify the next step; local presence made tangible; confidence without unsupported claims. **Color philosophy:** warm ivory and pale sand draw from the flyer and storefront masonry; burnt orange carries the recognizable business accent; charcoal provides legibility; forest green grounds the brand. **Layout paradigm:** an off-center editorial hero, a high-contrast fee calculator, a number-led process, then the branch directory and compact FAQs. **Signature elements:** circular NF monogram, orange fee percentage badge, editorial rules and number-led steps. **Interaction philosophy:** direct, low-friction, touch-friendly controls; explicit phone links; immediate fee math without collecting personal data. **Animation:** restrained transitions only; respect `prefers-reduced-motion`. **Typography system:** high-contrast serif for display statements and neutral sans-serifs for controls and business facts, with system fallbacks. **Brand essence:** a locally present finance business helping customers understand the sending fee and connect with NHUKA; grounded, approachable, clear. **Brand voice:** plain, considerate and confident; examples: “Send money. Know the fee.” “Confirm your route and full total before you send.” **Wordmark & logo:** circular NF monogram paired with a typographic NHUKA FINANCE wordmark informed by the supplied sign. **Signature brand color:** burnt orange.

## Trust and launch boundaries

The user has authorized the 5% sending fee. The flyer and location photograph remain sources for the name, branch labels, and listed phone numbers. Explicitly disclose that an estimate is not a transfer quote and that FX, routes, payout details and the method of collecting the fee must be confirmed with NHUKA. Keep bank details off the public site. Do not imply the website executes transfers or collects customer data. Publication is not authorized by this request; save a Webdev checkpoint only.
