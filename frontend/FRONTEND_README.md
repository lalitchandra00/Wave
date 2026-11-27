# Wave Frontend Guide

The Wave frontend is the browser side of the application. It is a React interface where a user enters a thread ID, opens or creates chats, sends messages, watches replies stream in, and manages saved conversations.

This guide explains the frontend files, the user flow, the state, and the requests sent to the backend.

## Main Features

- Thread ID setup screen before the chat workspace opens.
- Multiple saved chats under one thread ID.
- Sidebar with chat titles, active chat highlight, and delete buttons.
- Confirmation modal before deleting a whole thread.
- Streamed assistant replies with a typing indicator.
- Enter to send and Shift+Enter for a new line.
- Starter prompts for brainstorming, summarizing, and planning.
- Automatic scrolling to the newest message.
- Dark theme with gold accents, animated waves, and reduced-motion support.
- Error messages for setup, loading, sending, and deleting failures.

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

Starts the React application.

- Imports `StrictMode` and `createRoot`.
- Imports `App` and the global stylesheet.
- Mounts the app into the `#root` element from `index.html`.

### `src/App.jsx`

Contains the whole interface and all browser-to-backend communication.

It defines:

- `ThreadSetup` for entering the thread ID.
- `WaveBackground` for the animated visual background.
- `WaveLogo` and `Icon` for reusable interface graphics.
- `Sidebar` for chat list, new chat, delete chat, and delete thread actions.
- `UserMessage`, `AssistantMessage`, and `TypingIndicator` for conversation display.
- `Conversation` for the empty state and message list.
- `Composer` for the message input and send button.
- `DeleteThreadModal` for thread deletion confirmation.
- `App`, which owns the state and API functions.

### `src/index.css`

Provides global styles.

- Imports Tailwind CSS.
- Sets a dark color scheme and base font.
- Styles the conversation scrollbar with a thin gold thumb.
- Adds gold gradient text and logo glow animations.
- Animates background orbs and SVG wave paths.
- Animates prompt cards and typing dots.
- Disables motion for users who prefer reduced motion.

### `index.html`

Provides the browser entry document.

- Sets the page title.
- Sets theme and description metadata.
- Provides an inline Wave favicon.
- Creates the `#root` mount point.
- Loads `/src/main.jsx` as a Vite module.

### `vite.config.js`

Configures Vite with:

- `@vitejs/plugin-react` for React and JSX.
- `@tailwindcss/vite` for Tailwind CSS processing.

### `package.json`

Declares dependencies and scripts.

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run preview` previews the production build.

## User Flow

```text
Open website
  -> Enter a thread ID
  -> Load existing chats or create the first chat
  -> Open the latest chat
  -> Type a message
  -> Read the streamed assistant reply
  -> See the sidebar title update
  -> Switch, delete, or create chats as needed
```

## Thread Setup

The app starts on a full-screen setup form.

The form:

- Requires a non-empty thread ID.
- Autofocuses the input field.
- Calls `GET /threads/{thread_id}/chats`.
- Opens the newest existing chat if the thread already exists.
- Creates the first chat with `POST /chats` if the thread is new.
- Shows an error below the field if the backend cannot be reached.

The thread ID is kept in React state for the current page session. Saved chats and messages live in the backend SQLite database.

## Sidebar and Chat Management

The sidebar appears on medium and larger screens.

It contains:

- The Wave logo and name.
- A New chat button.
- The current thread ID.
- The saved chat list.
- The active chat highlight.
- A delete button for each chat.
- A Delete thread button.
- A static workspace footer.

Actions:

- Selecting a chat calls `GET /threads/{thread_id}/chats/{chat_id}/messages`.
- New chat calls `POST /chats`.
- Delete chat calls `DELETE /threads/{thread_id}/chats/{chat_id}`.
- Delete thread calls `DELETE /threads/{thread_id}`.
- After deleting the active chat, the app opens the next chat or creates a new empty one.
- After deleting the thread, the app clears local state and returns to the setup screen.

The mobile header also includes delete-current-chat and delete-thread buttons because the sidebar is hidden on small screens.

## Conversation Interface

When a chat has no messages, the app shows:

- The Wave logo.
- A short introduction.
- Three starter cards: Brainstorm, Summarize, and Plan.

When messages exist, the app shows:

- User messages aligned to the right.
- Assistant messages beside the Wave logo.
- A three-dot typing indicator while loading.
- Automatic scrolling to the newest message.
- A conversation region with `role="log"` for accessibility.

The interface displays messages only for the selected chat. The backend separately uses all chats under the thread as shared context when generating a reply.

## Composer

The composer supports:

- A multiline textarea.
- Enter to send.
- Shift+Enter for a line break.
- A send button that is disabled while loading or when the input is blank.
- A note that Wave can make mistakes.

The attachment button is currently visual only and is marked as coming soon.

## API Requests

The frontend uses a hardcoded base URL:

```javascript
const API_BASE = 'http://127.0.0.1:8000'
```

The small `apiRequest` helper checks `response.ok` and parses JSON responses.

Requests used by the app:

| Action | Request |
|---|---|
| Load chats | `GET /threads/{thread_id}/chats` |
| Load one chat | `GET /threads/{thread_id}/chats/{chat_id}/messages` |
| Create chat | `POST /chats` |
| Delete chat | `DELETE /threads/{thread_id}/chats/{chat_id}` |
| Delete thread | `DELETE /threads/{thread_id}` |
| Send message | `POST /chat` |

Send message body:

```json
{
  "thread_id": "learning-1",
  "chat_id": 1,
  "message": "Hello"
}
```

## Streaming Flow

When the user sends a message, the frontend:

1. Adds the user message to local React state.
2. Clears the composer.
3. Sets `loading` to true.
4. Sends `POST /chat`.
5. Creates an empty assistant message in state.
6. Reads `response.body` with `getReader()`.
7. Decodes chunks with `TextDecoder`.
8. Appends each chunk to the assistant message.
9. Reloads the chat list so titles and ordering stay correct.
10. Sets `loading` to false.

If the request fails, the app adds an assistant error message to the conversation.

## State Management

The app uses React `useState` and `useRef`.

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
| `confirmDeleteThread` | Delete confirmation modal state |
| `deletingThread` | Thread deletion state |

`useRef` is used by `Conversation` to scroll to the newest message.

## Error Handling

The frontend shows setup errors under the thread input and conversation errors in the chat area.

Messages include:

- `I couldn't start the chat...`
- `I couldn't load that chat...`
- `I couldn't start a new chat...`
- `I couldn't delete that chat...`
- `I couldn't delete the thread...`
- `I couldn't connect to the server...`

HTTP failures are reported as `API error: <status>`.

## Setup

Prerequisites:

- Node.js and npm.
- The Wave backend running on port `8000`.

Install and run:

```powershell
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Current Limitations

- The API URL is hardcoded for local development.
- There is no authentication or account system.
- Search and menu buttons are visual only.
- The attachment button is not implemented.
- Chats cannot be renamed.
- The mobile layout does not include a sidebar drawer for selecting older chats.
- The workspace footer is a static interface element.
- The app is designed for local learning use, not production deployment.

## Related Documentation

- [Project overview](../README.md)
- [Backend guide](../backend/BACKEND_README.md)
