# Wave Backend Guide

Wave is a complete AI chat website. This guide is the main technical explanation of the project. It covers what the website does, how the backend is built, how the frontend connects to it, how data is saved, and how to run everything locally.

The frontend guide contains more interface detail. The root README gives a short non-technical overview.

## Key Features of the Website

- The user enters a thread ID before chatting.
- One thread can contain many separate chats.
- Chats are saved in SQLite and appear in the sidebar.
- A chat title is created from the first user message.
- All chats under the same thread share conversation context with the AI.
- AI replies are streamed, so text appears while the answer is being generated.
- A chat or an entire thread can be deleted safely.
- The interface shows loading, typing, and error states.

## How the Website Works, End to End

```text
User opens the website
  -> Enters a thread ID
  -> Frontend loads existing chats or creates the first chat
  -> User types a message
  -> Frontend sends thread ID, chat ID, and message to the backend
  -> Backend saves the user message in SQLite
  -> Backend loads all saved messages in that thread
  -> LangGraph sends the history to Gemini
  -> Gemini reply chunks stream back to the frontend
  -> Frontend displays the chunks as they arrive
  -> Backend saves the completed assistant reply
  -> Sidebar refreshes with updated chat titles and order
```

The important idea is that the browser only holds the current screen state. Long-term memory lives in the SQLite database on the backend.

## Backend Files and What Each One Does

```text
backend/
├── main.py
├── chatbot.db
├── requirements.txt
├── BACKEND_README.md
├── .env
├── .gitignore
└── src/
    ├── db.py
    ├── graph.py
    ├── model.py
    └── state.py
```

### `main.py`

This is the API entry point.

It:

- Creates the FastAPI app.
- Allows browser requests from the local Vite frontend.
- Initializes the database when the app starts.
- Defines request models with Pydantic.
- Defines all REST endpoints.
- Saves the user message before streaming.
- Builds LangChain `HumanMessage` and `AIMessage` objects from saved history.
- Streams the Gemini response as plain text.
- Saves the assistant reply after the stream finishes.

### `src/db.py`

This file owns all SQLite work.

It:

- Creates `threads`, `chats`, and `messages` tables if they do not exist.
- Creates triggers that clean up child rows when a chat or thread is deleted.
- Opens a fresh connection for each operation.
- Creates chats and threads.
- Lists chats for the sidebar.
- Loads messages for one chat.
- Loads messages across all chats in a thread.
- Saves new messages.
- Creates chat titles from the first user message.
- Updates chat timestamps.
- Deletes chats and threads with plain SQL `DELETE` queries.

The database file is:

```text
backend/chatbot.db
```

It is ignored by Git so local conversations are not committed.

### `src/state.py`

Defines the LangGraph state.

- `chat_state` holds a list of messages.
- `add_messages` merges new messages into the state.
- Messages are LangChain message objects, not plain strings.

### `src/model.py`

Creates the Gemini chat model.

- Loads `GOOGLE_API_KEY` from `backend/.env`.
- Uses the model `gemini-3.5-flash-lite`.
- Uses temperature `1.5`.
- Supports streaming with `chat_model.stream(messages)`.

### `src/graph.py`

Builds the LangGraph workflow.

```text
START -> chat_node -> END
```

`chat_node`:

- Reads the message list from the state.
- Streams chunks from Gemini.
- Combines chunks into one AI response.
- Returns that response to the graph state.

The compiled object is named `workflow`, and `main.py` imports it.

### `requirements.txt`

Contains the Python packages:

- `langgraph`
- `langchain-core`
- `langchain-google-genai`
- `python-dotenv`
- `fastapi`
- `uvicorn`

SQLite is included with Python, so it does not need a separate package.

### `.env`

Stores the private Gemini key:

```dotenv
GOOGLE_API_KEY=your_google_api_key
```

Never commit this file with a real key.

## Short Frontend Overview

The frontend is a React interface built with Vite and Tailwind CSS.

```text
frontend/
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

- `src/main.jsx` mounts the React app.
- `src/App.jsx` contains the interface, state, API calls, streaming logic, and delete actions.
- `src/index.css` adds Tailwind, the dark gold theme, scrollbar styles, and animations.
- `index.html` provides the page title, favicon, metadata, and React root element.
- `vite.config.js` enables React and Tailwind plugins.
- `package.json` provides `dev`, `build`, and `preview` scripts.

The frontend sends requests to the backend and displays the result. It does not write to SQLite directly. The frontend guide contains the full interface explanation.

## How the Backend Provides the Website Features

### Thread IDs

The user enters a thread ID at the start. The backend uses that ID to group chats. If the thread does not exist yet, creating the first chat also creates the thread row.

### Multiple Chats Under One Thread

`POST /chats` always creates a new chat under the supplied thread. Old chats are not overwritten. They stay in the database and can be selected from the sidebar.

### Saved History

`POST /chat` saves the user message immediately, then loads all messages in the thread. This means the AI sees the full conversation history even when the user is replying inside a newer chat.

### Streaming Replies

The response from `POST /chat` is a `text/plain` stream. Each Gemini text chunk is sent to the browser as soon as it arrives. After the stream ends, the full reply is saved as one assistant message.

### Chat Titles

When the first user message is saved in a chat, `src/db.py` uses the first 60 characters as the chat title. The sidebar then shows a useful name instead of a generic label.

### Safe Deletion

SQLite foreign keys are enabled. Triggers remove dependent rows:

- Deleting a chat removes its messages.
- Deleting a thread removes its chats and their messages.

The API endpoints return `{ "deleted": true }` on success and `404` if the target does not exist.

## SQLite Tables

### `threads`

| Column | Purpose |
|---|---|
| `thread_id` | User-defined thread identifier, primary key |
| `created_at` | Creation time |

### `chats`

| Column | Purpose |
|---|---|
| `chat_id` | SQLite-generated chat identifier |
| `thread_id` | Thread that owns the chat |
| `title` | First-message title or `New chat` |
| `created_at` | Creation time |
| `updated_at` | Last message time |

### `messages`

| Column | Purpose |
|---|---|
| `id` | SQLite-generated message identifier |
| `chat_id` | Chat that owns the message |
| `role` | `user` or `assistant` |
| `content` | Message text |
| `created_at` | Creation time |

Messages are loaded in ascending `id` order, which preserves the order in which they were saved.

## API Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/chats` | Create a chat under a thread |
| `GET` | `/threads/{thread_id}/chats` | List chats in a thread |
| `GET` | `/threads/{thread_id}/chats/{chat_id}/messages` | Load one chat's messages |
| `DELETE` | `/threads/{thread_id}/chats/{chat_id}` | Delete one chat |
| `DELETE` | `/threads/{thread_id}` | Delete a whole thread |
| `POST` | `/chat` | Send a message and stream the reply |

### `POST /chats`

Request:

```json
{
  "thread_id": "learning-1"
}
```

Returns the new chat record. The thread is created if needed.

### `POST /chat`

Request:

```json
{
  "thread_id": "learning-1",
  "chat_id": 1,
  "message": "Give me an example"
}
```

Behavior:

- Returns `400` if the thread ID or message is empty.
- Returns `404` if the chat is missing or belongs to another thread.
- Saves the user message before generating.
- Uses all messages in the thread as context.
- Streams the assistant reply as plain text.
- Saves the completed reply after streaming.

## Setup and Run

Prerequisites:

- Python 3
- A Google Gemini API key
- Node.js and npm if running the frontend

Backend setup:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create `backend/.env`:

```dotenv
GOOGLE_API_KEY=your_google_api_key
```

Start the backend:

```powershell
python -m uvicorn main:app --reload
```

Frontend setup, in a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Useful backend URLs:

| Purpose | URL |
|---|---|
| API health | `http://127.0.0.1:8000` |
| Swagger UI | `http://127.0.0.1:8000/docs` |
| OpenAPI JSON | `http://127.0.0.1:8000/openapi.json` |

## CORS

The backend allows browser requests from:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

All methods and headers are allowed for those origins. This is for local development.

## Resetting Data

The database is created automatically on startup.

To reset all conversations:

1. Stop the backend.
2. Delete `backend/chatbot.db`.
3. Start the backend again.

## Common Problems

### Module not found

Activate the virtual environment and install dependencies:

```powershell
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

### Gemini key errors

Check that `backend/.env` exists, contains a valid key, and that the backend was restarted after editing it.

### CORS errors

Run the frontend through Vite on port `5173`, or add the frontend origin in `main.py`.

### Database errors

Stop the backend and inspect or remove `backend/chatbot.db`. Removing it resets local data.

## Current Limitations

- There is no login or account system.
- Thread IDs are user-entered and are not tied to a user account.
- Threads and chats can be deleted but not renamed.
- SQLite is intended for local or small-scale use.
- Gemini availability and quota affect replies.
- There is no rate limiting or retry queue.
- An interrupted stream may leave the user message saved without an assistant reply.
- The project is a learning-level implementation, not a production deployment setup.

## Security Notes

- Keep `GOOGLE_API_KEY` only in `backend/.env`.
- Never place a real API key in frontend code or documentation.
- Do not commit `.env` or `chatbot.db`.
- Add authentication and restrict CORS before exposing the service publicly.

## Related Documentation

- [Project overview](../README.md)
- [Frontend guide](../frontend/FRONTEND_README.md)
