# Project architecture rules

- Keep SunBERQ AI as one temporary browser conversation and route all Groq requests through a server endpoint so the API key stays private and chat history is not persisted.
- Keep the AI introduction at `/sunberq-ai` and its temporary conversation at `/sunberq-ai/chat` so discovery and the focused advisor are separate experiences.
- Proxy vendor discovery through the external Supabase REST source with bounded, validated payloads and a server-only publishable key; return at most three real records per district, ordered by Google rating then review count, without changing the external data or backend.
- Store customer enquiries separately from temporary chat history, through a validated same-origin server endpoint with private database access; never provide enquiry contact fields to the model.
- Keep initial estimate calculations in one pure shared module with concrete tests so illustrative assumptions cannot drift between screens.
