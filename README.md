# NO PAY AI

A free-to-open AI chat workspace. The published GitHub Pages build runs a compact open model in the visitor's browser using Transformers.js with CPU/WASM. It does not require WebGPU or a GPU, but generation speed and answer quality depend heavily on the device.

## What is implemented

- Responsive chat interface for desktop and mobile
- Instant handling for common greetings (without loading the model)
- Local chat history saved in the browser (up to 30 conversations)
- Recent-chat switching
- Urdu, Roman Urdu and English prompt support (model capability is limited)
- CPU/WASM text generation using TinyLlama 1.1B
- Optional Node.js OpenAI-compatible API proxy for a separately hosted deployment

## Live site

https://syedbrothers95-afk.github.io/NO-PAY--AI/

## First use

1. Open the site in an up-to-date Chrome or Edge browser.
2. The first non-greeting message loads the Transformers.js runtime and model files from their CDN/model host.
3. Keep the page open while downloads and initialization finish. Later visits may benefit from browser caching.
4. CPU inference can be slow, especially on older computers or devices with limited RAM.

If model loading fails, refresh the page, check your internet connection, try a current Chrome/Edge release, and ensure the device has sufficient memory and storage. This build does not require WebGPU.

## Local Node.js server

Node.js 18+ is required:
```bash
npm install
cp .env.example .env
npm start
```

The server exposes:
- `GET /api/health`
- `POST /api/chat` — OpenAI-compatible chat-completions proxy

Configure these as private environment variables on the server:
- `OPENAI_BASE_URL`
- `OPENAI_MODEL`
- `OPENAI_API_KEY`
- Optional `ALLOWED_MODEL_HOSTS`

Never put a provider API key in `index.html`, browser storage, or a public GitHub repository. GitHub Pages is static hosting and cannot run the Node server. A cloud-powered public version therefore needs a separately hosted backend and authorized provider credentials.

## Important limitations

This is an early prototype, not a frontier-model replacement. TinyLlama 1.1B is a small model; it can misunderstand complex requests, produce weak code, or hallucinate. Browser CPU inference is not guaranteed to be fast. There is no unlimited, reliable, anonymous hosted inference service included.

Not implemented in this build: web search, file/document analysis, image understanding or generation, voice, user accounts, synchronized cloud history, and production-grade moderation/monitoring. These need additional services and engineering.

## Privacy

In the default local mode, prompts are processed in the browser by the downloaded model; chat history is stored in that browser's local storage. The app downloads its JavaScript runtime and model files from external hosting/CDN services. Clearing browser site data can remove local chat history.

The optional Node server forwards chat messages to the configured AI provider. The provider's own privacy and retention terms apply.

## Deploy GitHub Pages

1. In repository Settings → Pages, choose GitHub Actions as the source.
2. The workflow in `.github/workflows/deploy.yml` deploys the root website when changes reach `main`.
3. Check the Actions tab to confirm deployment.

## License

MIT. See `LICENSE`.
