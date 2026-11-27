# Wave Frontend

The Wave frontend is a responsive React chat interface built with Vite and Tailwind CSS.
It lets a user enter a thread ID, create or reopen chats, stream Gemini responses, and view persistent chat history.

## Main Features

- Thread ID setup before opening the chat workspace.
- Multiple saved chats within each thread.
- First-message chat titles in the sidebar.
- Gemini response streaming with a typing indicator.
- Enter-to-send and Shift+Enter line-break support.
- Starter prompts for brainstorming, summarizing, and planning.
- Responsive desktop and mobile layouts.
- Loading, connection, and chat-selection error messages.
- Custom Wave logo and animated SVG background.
- Accessible labels and reduced-motion support.

## Technology Stack

- React 19
- React DOM 19
- Vite 7
- Tailwind CSS 4
- `@tailwindcss/vite`
- `@vitejs/plugin-react`
- JavaScript ES modules
- Inline SVG
- Browser Fetch and Streams APIs

## Frontend Structure

```text
frontend/
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
├── FRONTEND_README.md
└── .gitignore
```

## File Responsibilities

### `src/main.jsx`

- Imports React `StrictMode`.
- Imports `createRoot` from React DOM.
- Imports `App` and the global stylesheet.
- Mounts the application into `<div id="root">`.

### `src/App.jsx`

Contains the complete frontend application.

It implements:

- Thread setup.
- Chat creation and selection.
- Sidebar rendering.
- User and assistant message components.
- Starter prompts.
- Message composer.
- Backend API requests.
- Stream decoding.
- Loading indicators.
- Error handling.
- Desktop and mobile layout behavior.
- Custom logo, icons, and background artwork.

### `src/index.css`

Provides global styling and Tailwind CSS integration.

It includes:

- `@import "tailwindcss"` for Tailwind utilities.
- Light color scheme.
- Global font settings.
- Custom conversation scrollbar styles.
- Typing-dot animation.
- Background and wave animations.
- Reduced-motion support.
- Dot-grid application background.

### `index.html`

Provides the browser entry document:

- React root element.
- Page title.
- Theme metadata.
- Description metadata.
- Inline Wave favicon.
- Vite application module.

### `vite.config.js`

Configures Vite with:

- `@vitejs/plugin-react`
- `@tailwindcss/vite`

## User Flow

```text
Open frontend
  -> Enter a thread ID
  -> Load existing chats or create the first chat
  -> Select a chat from the sidebar
  -> Load saved messages
  -> Enter and send a message
  -> Read Gemini chunks as they stream
  -> Refresh or reopen chat to load saved history
```

## Thread Setup

The application starts with a full-screen thread setup form.

The form:

- Requires a non-empty thread ID.
- Uses an `autoFocus` text field.
- Shows a loading state as `Opening...`.
- Calls `GET /threads/{thread_id}/chats`.
- Opens the latest existing chat.
- Creates a new chat when the thread has no chats.
- Displays connection or API errors below the field.

The thread ID is stored in React state for the current page session.

## Chat Sidebar

The sidebar is visible on medium and larger screens.

It contains:

- The Wave logo and name.
- A New chat button.
- The current thread ID.
- A list of saved chats.
- The active chat highlight.
- A personal workspace footer.

The sidebar loads chat records from:

```text
GET /threads/{thread_id}/chats
```

Selecting a chat loads:

```text
GET /threads/{thread_id}/chats/{chat_id}/messages
```

The New chat button creates a chat using:

```text
POST /chats
```

## Conversation Interface

When no messages exist, the interface shows:

- The Wave logo.
- `Your thinking companion`.
- `Where should we begin?`.
- Three starter cards:
  - Brainstorm
  - Summarize
  - Plan

When messages exist, the interface:

- Aligns user messages to the right.
- Displays assistant messages beside the Wave logo.
- Displays a three-dot typing indicator while loading.
- Automatically scrolls to the newest message.
- Uses a conversation `role="log"` region.

## Message Composer

The composer supports:

- Multiline textarea input.
- Enter to send.
- Shift+Enter to insert a line break.
- A send button.
- Disabled sending while loading.
- Disabled sending for blank or whitespace-only text.
- A visual attachment button, currently marked as coming soon.

The form shows:

```text
Wave can make mistakes. Check important information.
```

## Streaming Chat Requests

The frontend sends messages to:

```text
POST http://127.0.0.1:8000/chat
```

Request body:

```json
{
  "thread_id": "learning-1",
  "chat_id": 1,
  "message": "Hello"
}
```

The frontend then:

- Adds the user message to local React state.
- Clears the composer.
- Sets `loading` to true.
- Creates an empty assistant message.
- Reads `response.body` with `getReader()`.
- Decodes bytes with `TextDecoder`.
- Appends each decoded chunk to the assistant message.
- Reloads the sidebar chat list after completion.
- Sets `loading` to false.

## State Management

The application uses React `useState` and `useRef`.

Main state values:

| State | Purpose |
|---|---|
| `threadId` | Active thread |
| `threadInput` | Thread setup input |
| `chats` | Sidebar chat list |
| `activeChatId` | Selected chat |
| `message` | Composer draft |
| `messages` | Visible conversation |
| `loading` | Request or chat-loading state |
| `starting` | Thread setup state |
| `startError` | Thread setup error |

The main chat state is stored in the browser for the current page session.

The backend SQLite database provides persistence across browser refreshes and server restarts.

## API Base URL

The frontend uses:

```javascript
const API_BASE = 'http://127.0.0.1:8000'
```

Change this value when deploying the backend to another address.

## Setup

### Prerequisites

- Node.js
- npm
- The Wave backend running on port `8000`

### Install and Run

Open PowerShell in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Make sure `http://127.0.0.1:8000` is running in another terminal.

## npm Scripts

Start the development server:

```powershell
npm run dev
```

Create a production build:

```powershell
npm run build
```

Preview the production build locally:

```powershell
npm run preview
```

## Styling

The interface uses Tailwind utility classes and custom CSS.

Key visual features:

- Mint and deep-green chat palette.
- Rounded message bubbles.
- Responsive desktop sidebar.
- Full-height application layout.
- Soft translucent gradients.
- Animated SVG wave artwork.
- Thin conversation scrollbars.
- Pulsing typing dots.
- Reduced-motion behavior for accessibility.

## Error Handling

The frontend displays errors inside the conversation or setup form.

API errors:

- Uses `I couldn't connect to the server...` for stream failures.
- Uses `I couldn't load that chat...` for message-loading failures.
- Uses `I couldn't start a new chat...` for chat creation failures.
- Uses `I couldn't start the chat...` for thread setup failures.

HTTP failures currently use the response status in `API error: <status>` messages.

## Current Limitations

- Thread and chat state is reset in React if the page is refreshed during setup.
- The attachment button is not implemented.
- The search button is not implemented.
- The menu button is not implemented.
- There is no authentication or account system.
- The personal-workspace footer is a static interface element.
- No chat rename or delete interface is implemented.
- The API URL is hardcoded for local development.
- Mobile sidebar chat selection is not exposed in a separate mobile drawer.

## Production Considerations

Before deployment:

- Replace the hardcoded API base URL with environment-based configuration.
- Configure the production backend origin in CORS.
- Add authentication and authorization.
- Provide secure key and environment management.
- Build and host the frontend with `npm run build`.
- Serve the `frontend/dist` output through a static host or reverse proxy.

## Troubleshooting

### Frontend Will Not Start

Reinstall dependencies:

```powershell
cd frontend
npm install
npm run dev
```

### API Connection Fails

Confirm that the backend is running:

```text
http://127.0.0.1:8000
```

Then confirm port `5173` is allowed in backend CORS settings.

### Chats Do Not Load

- Confirm the thread ID exactly matches the intended thread.
- Confirm the backend database has chat records.
- Confirm the backend URL is `http://127.0.0.1:8000`.

### Production Build Fails

Run:

```powershell
npm run build
```

Review the exact Vite or JavaScript error and fix the affected source file.

## Related Documentation

- [Project overview](../README.md)
- [Backend README](../backend/BACKEND_README.md)
