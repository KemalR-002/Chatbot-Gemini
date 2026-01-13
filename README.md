# Chatbot

A simple web-based chatbot built with Node.js and client-side JavaScript. The server proxies messages to the Gemini API to generate model responses.

## Features
- Browser chat UI ([index.html](index.html), [script.js](script.js))
- Node.js server ([server.js](server.js)) that forwards requests to the Gemini API
- Easy local setup for development

## Prerequisites
- Node.js (v14+)
- npm

## Installation
1. Clone the repo:
   - `git clone <your-repo-url>`
   - `cd <repo-folder>`
2. Install dependencies:
   - `npm install`

## Running
Start the server locally:

```
node server.js
```

Open your browser at `http://localhost:3000` (or the port printed by the server).

If your `package.json` has a start script, you can also run:

```
npm start
```

## Gemini API configuration
This project uses the Gemini API to power responses. Configure your API key and options before running the server.

Create a `.env` file in the project root (or otherwise set environment variables used by your environment):

```
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-pro
PORT=3000
```

Notes:
- The server code in [server.js](server.js) is expected to read `GEMINI_API_KEY` and forward user messages to the Gemini API. Update [server.js](server.js) if your integration uses different env var names or endpoints.
- Keep your API key secret. Do not commit `.env` to source control; add it to `.gitignore`.

## Usage
- Open the app in the browser and type messages into the chat UI.
- The server forwards messages to the Gemini API and returns model responses to the client.

## Development
- Lint: `npm run lint` (if configured)
- Tests: `npm test` (if configured)
- For hot reload in development, consider using `nodemon`:

```
npx nodemon server.js
```

## Deployment
- Host `server.js` on a provider that supports Node.js (e.g., Heroku, Render, Railway).
- Provide the `GEMINI_API_KEY` (and any other env vars) through the provider's environment configuration.

## Contributing
- Fork the repo, create a branch, implement your changes, and open a pull request.

## Contact
Kemal Raisya — kemalbadrian2004@gmail.com