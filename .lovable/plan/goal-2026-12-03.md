## Goal

After visitors finish the existing SunBERQ quote wizard, take them directly to a single-session SunBERQ AI sales chat, preloaded with their estimate context.

## Visitor experience

- Preserve the one-question-at-a-time quote wizard and its current estimation calculations.
- After contact details are submitted, navigate to `/sunberq-ai` instead of leaving the visitor at the estimate result page. Show the estimate summary in the chat screen so it is not lost.
- Keep one conversation in page memory only. Do not save message history to a database, local storage, or browser session storage.
- Use a warm, product-specific SunBERQ assistant identity and existing theme tokens. Render markdown responses, streaming state, and a focused message composer using AI Elements.
- Ground recommendations in SunBERQ’s published panels, inverters, and storage catalog plus the visitor’s estimate. Treat pricing, savings, subsidy, and suitability as indicative, not a final quote.
- Include a direct link to the SunBERQ vendor directory. The directory currently returns no districts and its public vendor endpoint returns HTTP 500, so the assistant must not invent vendor names; it should direct visitors to the live directory when vendor listings are requested.

## Groq and cost controls

- Use the already configured `GROQ_API_KEY` only in a server-side chat endpoint; never expose it to the browser or ask the user to enter it again.
- Use Groq’s documented lowest-priced production chat model, `openai/gpt-oss-20b`. Keep the account on Groq’s Free tier; do not activate or switch to a paid plan, add a paid fallback, or make live inference requests during verification. If the Free tier blocks access or reaches its limit, show a clear unavailable message rather than upgrading or switching models.
- Groq’s model documentation lists per-token Developer-plan pricing; the app cannot inspect or change the account’s billing tier. The app code must not perform any billing or plan action.

## Technical approach

- Add a `/sunberq-ai` route with route-specific title, description, Open Graph, and Twitter metadata.
- Add a server-only streaming chat endpoint using Groq’s documented OpenAI-compatible API and the existing secret. Validate message payloads and keep provider errors private.
- Transfer only non-contact quote inputs and estimate values to the chat during the handoff; do not send the visitor’s name, phone, or email to the model.
- Install and compose AI Elements conversation, message, prompt input, and loading primitives. Keep the existing site navigation and other pages unchanged.
- Record the server boundary and non-persistence rule in `AGENTS.md`; track implementation and verification in `roadmap.md`.

## Verification

- Typecheck/build and lint through the project workflow; inspect the current build log after edits.
- Test quote completion and the chat screen in the browser with a mocked chat response, including the responsive layout and vendor-directory link. Do not make a live model call, to avoid possible charges.
- Confirm the new route metadata and verify chat messages are not persisted.

## Out of scope

- Database, login, stored chat history, automatic vendor directory repairs, and paid Groq usage.