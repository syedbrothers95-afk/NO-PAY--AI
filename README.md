# NO PAY AI

An independent AI workspace built to make useful AI tools accessible without charging end users a subscription. This is an early foundation, not a copy of ChatGPT or its proprietary models.

## Current build
- Responsive ChatGPT-style chat interface
- Multiple local chat sessions (browser memory for this first build)
- Configurable OpenAI-compatible model provider
- Server-side API proxy with request validation
- Environment-variable configuration and health endpoint

## Run locally
Requirements: Node.js 18 or newer.

```bash
npm install
cp .env.example .env
```

Edit `.env` with your provider's OpenAI-compatible base URL, model name and API key, then run `npm start` and open http://localhost:3000.

The UI also has Model settings for personal testing. The key is stored in that browser's localStorage; do not use this on shared/public computers.

## Deploy
Deploy as a Node.js web service on a host supporting Node 18+. Set `OPENAI_BASE_URL`, `OPENAI_MODEL` and `OPENAI_API_KEY` as private environment variables. Do not commit secrets. For public deployment, restrict provider hosts and add user authentication and quotas.

## Free-access reality
The application can be offered without a subscription, but inference, hosting, storage, image generation and voice services may still have provider costs, limits or free-tier restrictions. Never promise unlimited free usage until capacity is funded.

## Roadmap
1. Streaming responses, markdown and code highlighting
2. Accounts, persistent chat history and database
3. File upload and PDF/document analysis
4. Image understanding and generation
5. Voice input/output
6. Web search and citations
7. Admin dashboard, quotas, monitoring and deployment hardening

## License
MIT. See LICENSE.
