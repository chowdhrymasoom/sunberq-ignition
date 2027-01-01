# SunBERQ marketplace transformation

- [x] Reposition the homepage, navigation, footer, and brand messaging around the independent solar marketplace.
- [x] Add SunBERQ AI, residential, commercial, industrial, and how-it-works landing pages with unique metadata.
- [x] Preserve the EnergySage-style assessment and move the conversational advisor to its own focused chat URL.
- [x] Add district-based vendor discovery through the existing public API, with no fabricated records and honest unavailable states.
- [x] Store validated customer enquiries securely without sending contact details to the AI model.
- [x] Remove unsupported manufacturer, installation, rating, testimonial, certification, and warranty claims from legacy pages.
- [x] Verify estimation rules, quote-to-AI enquiry flow, vendor failure handling, responsive layouts, metadata, and build health.
- [x] Replace the retired vendors.sunberq.com experience with an in-site page capped at three vendors per district, ranked by Google rating and then review count.
- [x] Connect the corrected external vendor key and verify real Aligarh records.
- [x] Confirm the no-review-data approach: show up to three real vendors alphabetically and clearly state that they are not Google-ranked.

Future option: add Google-review ranking only after an actual ratings source is provided.

The new vendor ranking and interface are covered by simulated API responses. Live Groq inference was deliberately not called; simulated AI streaming, non-persistence, estimate rule tests, enquiry storage, route metadata, and mobile navigation were verified previously. Customer accounts, vendor dashboards, and side-by-side quotation tools remain future scope.
