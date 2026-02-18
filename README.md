# Gemini Chat Interface

A modern React + Vite chat interface powered by Google Gemini streaming responses.  
The app supports multiple chat sessions, markdown rendering, and a responsive two-panel layout.

## Features

- Real-time streamed model responses
- Multi-session chat history stored in browser `localStorage`
- Markdown rendering for assistant responses
- Responsive UI with sidebar, chat area, and message composer
- Built with TypeScript and React 19

## Tech Stack

- React 19
- TypeScript
- Vite
- `@google/genai`
- `react-markdown`
- `lucide-react`

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm 9+
- Gemini API key

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create or update `.env.local` in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

3. Start the development server:

```bash
npm run dev
```

4. Open the app at `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start the local development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally

## Project Structure

```text
.
├─ components/         # UI components (sidebar, chat area, input)
├─ services/           # Gemini API integration
├─ App.tsx             # Main app container and chat session state
├─ index.tsx           # React entry point
├─ types.ts            # Shared TypeScript types
└─ vite.config.ts      # Vite config and env key mapping
```

## Notes

- Chat sessions are persisted in browser storage under `chat_sessions`.
- The Gemini API key is injected at build/dev time from `GEMINI_API_KEY`.
