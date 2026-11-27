# Wave Backend

The Wave backend is the server and AI processing layer for the Wave application.
It exposes REST endpoints with FastAPI, generates responses with Google Gemini through LangChain and LangGraph, and stores conversation data in SQLite.

## Main Features

- Streamed AI responses in plain-text HTTP responses.
- Thread IDs that organize multiple independent chats.
- Persistent SQLite storage for threads, chats, and messages.
- Shared conversation history across every chat in the same thread.
- Automatic chat titles based on the first user message.
- Chat loading and chat listing endpoints for the frontend sidebar.
- Input validation and clear HTTP 400/404 errors.
- CORS support for local Vite frontend origins.
- Interactive API documentation through Swagger.

## Technology Stack

| Component | Technology |
|---|---|
| API framework | FastAPI |
| HTTP server | Uvicorn |
| Request validation | Pydantic |
| AI framework | LangChain Core |
| Gemini integration | LangChain Google Generative AI |
| Agent workflow | LangGraph |
| Environment variables | Python `dotenv` |
| Database | SQLite |

SQLite is included with Python and does not require a separate package.

## Backend Structure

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

## File Responsibilities

### `main.py`

Creates and configures the FastAPI application.

It contains:

- `FastAPI(title="Wave API")`.
- CORS middleware for `http://localhost:5173` and `http://127.0.0.1:5173`.
- Database initialization at application startup.
- Pydantic request models.
- REST endpoint functions.
- Plain-text streaming responses.

### `src/db.py`

Owns the SQLite database and all database operations.

The database file is resolved to:

```text
backend/chatbot.db
```

The module:

- Enables SQLite foreign keys.
- Creates tables if they do not exist.
- Opens a new SQLite connection for each operation.
- Creates threads and chats.
- Lists chats for a thread.
- Loads messages for one chat.
- Loads messages across all chats in one thread.
- Deletes a chat and its messages with a single SQL `DELETE`.
- Deletes a thread, its chats, and its messages with a single SQL `DELETE`.
- Uses SQLite triggers to remove dependent rows automatically.
- Updates chat timestamps.
- Uses the first user message to create a chat title.
- Truncates chat titles to 60 characters.

### `src/state.py`

Defines the LangGraph chat state.

- `chat_state` is a `TypedDict`.
- `messages` contains LangChain `BaseMessage` objects.
- `add_messages` merges new messages into the conversation state.

### `src/model.py`

Creates the Gemini chat model.

Configuration:

- Model: `gemini-3.5-flash-lite`
- Temperature: `1.5`
- API key: `GOOGLE_API_KEY`
- Environment loading: `python-dotenv`

The model supports streaming through `chat_model.stream(messages)`.

### `src/graph.py`

Creates the LangGraph execution workflow.

Workflow:

```text
START -> chat_node -> END
```

The `chat_node` function:

- Reads the current message list from the state.
- Streams Gemini response chunks.
- Combines chunks into one AI response.
- Returns the AI response through the `messages` state key.

The graph is compiled into `workflow`, which is imported and used by `main.py`.

### `requirements.txt`

Contains the Python dependencies:

- `langgraph`
- `langchain-core`
- `langchain-google-genai`
- `python-dotenv`
- `fastapi`
- `uvicorn`

### `.env`

Contains the private Gemini credential:

```dotenv
GOOGLE_API_KEY=your_google_api_key
```

Do not commit real API keys.

## SQLite Schema

### `threads`

| Column | Type | Description |
|---|---|---|
| `thread_id` | TEXT PRIMARY KEY | User-defined thread identifier |
| `created_at` | TEXT | Thread creation timestamp |

### `chats`

| Column | Type | Description |
|---|---|---|
| `chat_id` | INTEGER PRIMARY KEY | SQLite-generated chat identifier |
| `thread_id` | TEXT | Associated thread |
| `title` | TEXT | First-message title or `New chat` |
| `created_at` | TEXT | Chat creation timestamp |
| `updated_at` | TEXT | Last message timestamp |

### `messages`

| Column | Type | Description |
|---|---|---|
| `id` | INTEGER PRIMARY KEY | SQLite-generated message identifier |
| `chat_id` | INTEGER | Associated chat |
| `role` | TEXT | `user` or `assistant` |
| `content` | TEXT | Saved message text |
| `created_at` | TEXT | Message creation timestamp |

Messages are sorted by message ID.

## API Endpoints

### `GET /`

Checks whether the API is running.

Example response:

```json
{
  "message": "API is running"
}
```

### `POST /chats`

Creates a chat under a thread.

Request:

```json
{
  "thread_id": "learning-1"
}
```

Behavior:

- Trims the thread ID.
- Returns 400 if the thread ID is empty.
- Creates the thread if it does not exist.
- Creates a chat with the title `New chat`.
- Returns the new chat record.

### `GET /threads/{thread_id}/chats`

Lists every chat in a thread.

Behavior:

- Trims the thread ID.
- Orders chats by `updated_at`, then `chat_id`.
- Returns an empty array if the thread has no chats.

Example response:

```json
[
  {
    "chat_id": 1,
    "title": "Explain React hooks",
    "created_at": "2026-11-28 12:00:00",
    "updated_at": "2026-11-28 12:05:00"
  }
]
```

### `GET /threads/{thread_id}/chats/{chat_id}/messages`

Loads the messages for one chat.

Behavior:

- Validates that the chat belongs to the supplied thread.
- Returns 404 if the chat is missing or belongs to another thread.
- Returns messages in ascending message-ID order.

Example response:

```json
[
  {
    "role": "user",
    "content": "Explain React hooks",
    "created_at": "2026-11-28 12:00:00"
  },
  {
    "role": "assistant",
    "content": "React hooks are functions...",
    "created_at": "2026-11-28 12:00:01"
  }
]
```

### `POST /chat`

Sends a message to Gemini and streams the response.

Request:

```json
{
  "thread_id": "learning-1",
  "chat_id": 1,
  "message": "Give me an example"
}
```

Behavior:

- Trims the thread ID and message.
- Returns 400 for an empty thread ID or message.
- Returns 404 if the chat is missing or belongs to another thread.
- Saves the user message before generating a reply.
- Loads every saved message in the thread.
- Converts database rows into LangChain `HumanMessage` and `AIMessage` objects.
- Streams the Gemini reply as `text/plain`.
- Saves the completed assistant reply after streaming finishes.

### `DELETE /threads/{thread_id}/chats/{chat_id}`

Deletes one chat and all of its messages.

Response:

```json
{ "deleted": true }
```

Behavior:

- Returns 404 if the chat is missing or belongs to another thread.
- The chat delete trigger removes all message rows for that chat.

### `DELETE /threads/{thread_id}`

Deletes a thread, all of its chats, and all of their messages.

Response:

```json
{ "deleted": true }
```

Behavior:

- Returns 404 if the thread does not exist.
- The thread delete trigger removes dependent chats and messages.

## Request and Streaming Flow

```text
Frontend
  -> POST /chat
  -> FastAPI validates thread, chat, and message
  -> User message saved to SQLite
  -> Shared thread history loaded from SQLite
  -> History converted to LangChain messages
  -> LangGraph workflow calls Gemini
  -> Gemini chunks stream through StreamingResponse
  -> Completed assistant reply saved to SQLite
  -> Frontend appends chunks to the visible chat
```

## Setup

### Prerequisites

- Python 3
- A Google Gemini API key
- Node.js only if the frontend is also being run

### Create the Environment

Open PowerShell in the project root:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

### Configure the API Key

Create `backend/.env`:

```dotenv
GOOGLE_API_KEY=your_google_api_key
```

Restart the backend after changing `.env`.

### Start the Server

```powershell
python -m uvicorn main:app --reload
```

Keep this terminal running while the frontend is in use.

## Local URLs

| Purpose | URL |
|---|---|
| API health | `http://127.0.0.1:8000` |
| Swagger UI | `http://127.0.0.1:8000/docs` |
| OpenAPI JSON | `http://127.0.0.1:8000/openapi.json` |
| Chat endpoint | `http://127.0.0.1:8000/chat` |

## Quick API Test

Create a thread and chat:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/chats" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"thread_id":"test-thread"}'
```

List chats:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/threads/test-thread/chats"
```

Send a chat message:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/chat" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"thread_id":"test-thread","chat_id":1,"message":"Hello"}'
```

## CORS

The backend allows browser requests from:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

All HTTP methods and headers are allowed for these origins.

## Persistence

The SQLite database is initialized automatically when `main.py` imports `init_db`.

To reset all conversation data, stop the backend and delete `backend/chatbot.db`.

The database file will be recreated the next time the backend starts.

## Security Notes

- Never commit `.env`.
- Never place a real Gemini key in JavaScript or source code.
- The current application has no authentication or authorization.
- Anyone who can reach the API can use the thread and chat endpoints.
- Deploy behind authentication and restrict CORS origins before exposing the service publicly.
- Revoke and replace any API key that may have been exposed previously.

## Current Limitations

- Thread IDs are user-entered and have no account or authentication binding.
- Threads and chats can be deleted, but they cannot be renamed.
- SQLite is suitable for local or small deployments, not highly concurrent production use.
- Gemini availability and API quota affect chat generation.
- The chat endpoint returns plain text rather than server-sent events or WebSocket frames.
- There is no request rate limiting.
- There is no background retry or queue for Gemini failures.
- Assistant replies are saved only after streaming completes; an interrupted stream may leave the user message saved without the assistant reply.

## Troubleshooting

### `ModuleNotFoundError`

Activate the virtual environment and install dependencies:

```powershell
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

### `GOOGLE_API_KEY` Errors

Verify that `backend/.env` exists and contains a valid key.

Restart Uvicorn after editing `.env`.

### CORS Errors

Run the frontend through Vite on port `5173` or add the frontend origin to `main.py`.

### Database Errors

Stop the server, inspect `backend/chatbot.db`, and restore or delete the file if a local reset is acceptable.

## Related Documentation

- [Project overview](../README.md)
- [Frontend README](../frontend/FRONTEND_README.md)
