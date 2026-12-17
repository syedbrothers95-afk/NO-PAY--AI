# NO PAY AI

An independent AI chat workspace designed to be free to access. The default engine runs a compact open model directly on the visitor's device using WebGPU — no account, API key, or paid inference server is required.

## Current build
- Responsive chat interface and local chat sessions
- Local Llama 3.2 1B inference through WebLLM / WebGPU
- Model downloads once and is cached by the browser
- No API key required for the default local chat
- Optional Node.js server and OpenAI-compatible proxy remain available for future cloud-provider integrations

## Use it
Open the deployed GitHub Pages website in a recent Chrome or Edge browser with WebGPU enabled. On the first chat, NO PAY AI downloads the model (roughly around 1 GB; exact size depends on model files) and initializes it. Keep the tab open until loading finishes. Later sessions should reuse the browser cache.

If the model fails to load, update Chrome/Edge and graphics drivers, make sure browser hardware acceleration is enabled, and check that the device has enough free GPU memory and storage. WebGPU availability varies by device.

## Deploy on GitHub Pages
1. Open repository **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` publishes the root website whenever `main` changes.
4. Check the Actions tab for the deployment result. The published URL appears in the workflow deployment.

## Run the optional Node server
Node.js 18+ is needed only if you want the optional cloud API proxy:
```bash
npm install
cp .env.example .env
npm start
``
Set `OPENAI_BASE_URL`, `OPENAI_MODEL` and `OPENAI_API_KEY` privately on the server. Do not commit secrets.

## Important limitations
- The local model is much smaller than hosted frontier models; answer quality, speed and context length are limited by the model and user's hardware.
- Local chat inference needs WebGPU and a first-time model download. Unsupported devices cannot run this local engine.
- The website's static hosting and local inference can be free within GitHub Pages and device/network limits, but this does not provide unlimited hosted GPU capacity.
- File analysis, vision/image generation, voice, web search, accounts and shared cloud chat are not implemented yet.
- Conversations in this first build are held in the current page session; persistent history is a planned feature.

## Privacy
In local mode, prompts are processed by the model in the user's browser rather than sent to an AI inference API. The browser must still download the app and model files from their hosting/CDN sources. Do not treat this early build as a security-audited product.

## Roadmap
1. Streaming chat and polished markdown/code rendering
2. Persistent local chat history and export
3. Document upload and local document retrieval
4. Optional image understanding and generation integrations
5. Voice input/output
6. Search integration with source citations
7. Accessible settings, device diagnostics and robust fallbacks

## License
MIT. See `LICENSE`.
