# SunBERQ marketplace transformation

- [x] Reposition the homepage, navigation, footer, and brand messaging around the independent solar marketplace.
- [x] Add SunBERQ AI, residential, commercial, industrial, and how-it-works landing pages with unique metadata.
- [x] Preserve the EnergySage-style assessment and move the conversational advisor to its own focused chat URL.
- [x] Add district-based vendor discovery through the existing public API, with no fabricated records and honest unavailable states.
- [x] Store validated customer enquiries securely without sending contact details to the AI model.
- [x] Remove unsupported manufacturer, installation, rating, testimonial, certification, and warranty claims from legacy pages.
- [x] Verify estimation rules, quote-to-AI enquiry flow, vendor failure handling, responsive layouts, metadata, and build health.
- [ ] External blocker: vendors.sunberq.com currently returns no districts and its vendor endpoint returns HTTP 500; only its public API may be used, so real listings cannot be verified until that service is repaired.

Live Groq inference was deliberately not called; simulated AI streaming, non-persistence, eight rule tests, enquiry storage, route metadata, mobile navigation, and public API failure handling were verified. Customer accounts, vendor dashboards, ratings, and side-by-side quotation tools remain future scope.
