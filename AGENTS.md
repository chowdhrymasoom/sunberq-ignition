# Project architecture rules

- Keep SunBERQ AI as one temporary browser conversation and route all Groq requests through a server endpoint so the API key stays private and chat history is not persisted.