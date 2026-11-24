# Wave Backend

The Wave backend is a FastAPI service that sends chat messages to Google Gemini through LangChain and LangGraph.

## Features

- Responses are streamed to the frontend as plain text.
- Human and AI messages are stored in the LangGraph chat state.
- No persistent memory or checkpointer is enabled.

## Backend Structure

```text
backend/
├── main.py
├── requirements.txt
├── .env
└── src/
    ├── graph.py
    ├── model.py
    └── state.py
```

### `main.py`

Creates the FastAPI application, enables frontend CORS, and provides the API routes.

- `GET /`: returns a basic API health message.
- `POST /chat`: receives `{ "message": "Hello" }`, sends it through LangGraph, and streams the response.
- Uses `StreamingResponse` with `text/plain`.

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

Lists backend dependencies: LangGraph, LangChain, Gemini integration, environment loading, FastAPI, and Uvicorn.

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