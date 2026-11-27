# Wave Backend

The Wave backend is a FastAPI service that sends chat messages to Google Gemini through LangChain and LangGraph.

## Features

- Responses are streamed to the frontend as plain text.
- The user enters a thread ID before chatting.
- Each thread can have multiple chats; old chats stay saved and appear in the sidebar.
- All chats under the same thread share conversation history with the model.
- Human and AI messages are stored in SQLite (`backend/chatbot.db`).

## Backend Structure

```text
backend/
├── main.py
├── requirements.txt
├── .env
└── src/
    ├── db.py
    ├── graph.py
    ├── model.py
    └── state.py
```

### `main.py`

Creates the FastAPI application, enables frontend CORS, and provides the API routes.

- `GET /`: returns a basic API health message.
- `POST /chats`: receives `{ "thread_id": "abc" }` and creates a new chat under that thread.
- `GET /threads/{thread_id}/chats`: lists saved chats for the sidebar.
- `GET /threads/{thread_id}/chats/{chat_id}/messages`: loads saved messages for a chat.
- `POST /chat`: receives `{ "thread_id": "abc", "chat_id": 1, "message": "Hello" }`, saves the user message, sends the full thread history through LangGraph, streams the response, and saves the assistant reply.

### `src/db.py`

Owns the SQLite database using Python's built-in `sqlite3` module.

- Creates `threads`, `chats`, and `messages` tables on startup.
- Opens a fresh connection for each operation.
- Stores every user and assistant message with its chat ID and timestamp.
- Loads messages across all chats in a thread so the model sees shared history.
- Uses the first user message as the chat title shown in the sidebar.

### `src/state.py`

Defines `ChatState`, which contains the conversation messages.

- Uses `BaseMessage` for LangChain-compatible human and AI messages.
- Uses `add_messages` to merge new messages into the existing state.

### `src/model.py`

Creates the Gemini chat model.

- Loads `GOOGLE_API_KEY` from `.env`.
- Configures the `gemini-3.5-flash-lite` model.
- Supports streamed model responses.

### `src/graph.py`

Builds and compiles the LangGraph workflow.

- `chat_node` reads messages from the state.
- The Gemini model streams an AI response.
- Stream chunks are combined into one AI message.
- The AI message is returned to the state through `messages`.

### `requirements.txt`

Lists backend dependencies: LangGraph, LangChain, Gemini integration, environment loading, FastAPI, and Uvicorn. SQLite is included in the Python standard library.

### `.env`

Stores the private `GOOGLE_API_KEY`. This file should never be committed to Git.

## Setup

From the backend folder:

```powershell
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Open:

- API: `http://127.0.0.1:8000`
- Swagger: `http://127.0.0.1:8000/docs`
