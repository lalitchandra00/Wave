# Wave

Wave is a full-stack AI chat application built with a React frontend and a FastAPI/LangGraph backend.

The application provides a calm, responsive chat interface and sends each user message to Google Gemini for a streamed AI response.

## Completed Features

### Application

- Creates a complete React and FastAPI AI chat application.
- Separates the frontend and backend into dedicated `frontend` and `backend` folders.
- Runs the React interface on Vite at `http://localhost:5173`.
- Runs the FastAPI API on Uvicorn at `http://127.0.0.1:8000`.
- Connects the frontend to the backend through a browser HTTP request.
- Supports streaming responses so Gemini text appears progressively in the chat.

### Frontend Interface

- Builds the application with React 19 and JSX.
- Uses Vite 7 as the development server and production build tool.
- Uses Tailwind CSS 4 for utility-based styling.
- Uses custom CSS for the page background, scrollbars, wave animation, typing animation, and reduced-motion support.
- Creates a custom Wave logo from inline SVG.
- Displays a desktop sidebar with a brand area, new-chat action, conversation title, and workspace details.
- Hides the desktop sidebar at mobile widths and shows the Wave brand in the mobile header.
- Displays a desktop header titled `Wave Assistant` with an online status.
- Provides search and menu icon buttons in the header.
- Provides an empty-state welcome screen with the heading `Where should we begin?`.
- Provides three starter prompts: Brainstorm, Summarize, and Plan.
- Allows users to start a chat by clicking a starter prompt.
- Provides a multiline message composer.
- Sends a message when Enter is pressed.
- Adds Shift+Enter support for inserting a new line.
- Disables sending while the backend request is loading.
- Disables sending when the message contains only whitespace.
- Displays user messages in mint-colored bubbles aligned to the right.
- Displays assistant messages in white bubbles with the Wave logo.
- Displays an animated typing indicator while waiting for the backend stream.
- Automatically scrolls the conversation to the newest message.
- Adds a status note below the composer: `Wave can make mistakes. Check important information.`
- Shows a connection error inside the chat when the backend cannot be reached.
- Adds translucent gradients and animated SVG wave artwork to the main background.
- Adds responsive spacing and layouts for mobile and desktop screens.
- Uses accessible labels for the sidebar actions, header icons, composer, and conversation log.
- Uses semantic React components for the sidebar, logo, messages, composer, and conversation.
- Stores the active chat only in React state for the current browser session.
- Clears the active chat with the New chat action.

### Frontend Chat Behavior

- Stores chat items as `{ role, text }` objects in React state.
- Adds each submitted text immediately to the conversation as a user message.
- Clears the composer after submission.
- Sends `POST` requests to `http://127.0.0.1:8000/chat`.
- Sends the message body as JSON:

  ```json
  {
    "message": "Hello"
  }
  ```

- Reads the response using `ReadableStream` and `TextDecoder`.
- Appends decoded text chunks to the latest assistant message as they arrive.
- Stops loading after the stream finishes.
- Converts backend and network failures into visible assistant messages.

### Backend API

- Implements a FastAPI application named `Wave API`.
- Creates a root health route at `GET /`.
- Returns `{"message": "API is running"}` from the root route.
- Creates a chat route at `POST /chat`.
- Validates chat requests with a Pydantic `ChatRequest` model.
- Requires a JSON `message` string in chat requests.
- Streams generated text with FastAPI `StreamingResponse`.
- Uses `text/plain` as the chat response media type.
- Enables CORS for the Vite development origin `http://localhost:5173`.
- Uses wildcard CORS methods and headers.
- Exposes interactive API documentation through `/docs`.

### Gemini Integration

- Loads environment variables with `python-dotenv`.
- Reads the Gemini credential from `GOOGLE_API_KEY`.
- Creates a LangChain `ChatGoogleGenerativeAI` model.
- Configures the model name as `gemini-3.5-flash-lite`.
- Configures a model temperature of `1.5`.
- Streams Gemini output instead of waiting for one complete response.

### LangGraph Workflow

- Defines the chat state as a typed dictionary.
- Stores chat messages as LangChain `BaseMessage` values.
- Uses LangGraph's `add_messages` reducer to merge message updates.
- Creates a LangGraph `StateGraph` for the chat workflow.
- Adds a `chat_node` to the graph.
- Starts every workflow execution from the `START` node.
- Sends state from `START` to `chat_node`.
- Sends state from `chat_node` to `END`.
- Compiles the graph into the `workflow` object used by the API.
- Converts each frontend message into a LangChain `HumanMessage`.
- Streams graph output using `stream_mode="messages"`.
- Reads text from each streamed message chunk.
- Combines streamed Gemini chunks into one AI message inside the graph.
- Returns the AI message in the graph's `messages` state.

### Backend State and Persistence Configuration

- Creates a SQLite checkpointer setup with `sqlite3` and `SqliteSaver`.
- Opens a SQLite connection at `chatbot.db`.
- Keeps the SQLite connection usable across asynchronous threads with `check_same_thread=False`.
- Creates a `SqliteSaver` instance for checkpoint support.

> Current runtime note: the compiled workflow in `backend/src/graph.py` is not passed a checkpointer, so chat history is not currently persisted between API calls or server restarts.

## Project Structure

```text
Wave/
├── README.md
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── package-lock.json
│   ├── FRONTEND_README.md
│   └── .gitignore
└── backend/
    ├── src/
    │   ├── state.py
    │   ├── model.py
    │   └── graph.py
    ├── main.py
    ├── requirements.txt
    ├── BACKEND_README.md
    ├── .env
    └── .gitignore
```

## Key Files

- `frontend/src/main.jsx` mounts the React application into the `#root` element.
- `frontend/src/App.jsx` contains the complete interface and browser-to-backend chat flow.
- `frontend/src/index.css` defines Tailwind imports, CSS variables, animations, scrollbars, and reduced-motion behavior.
- `frontend/vite.config.js` enables the React and Tailwind Vite plugins.
- `frontend/index.html` provides the HTML entry page, metadata, favicon, title, and React mount element.
- `backend/main.py` creates the FastAPI app and defines the root and chat endpoints.
- `backend/src/state.py` defines the LangGraph message state.
- `backend/src/model.py` creates the Gemini chat model.
- `backend/src/graph.py` builds and compiles the LangGraph chat workflow.
- `backend/requirements.txt` declares the Python backend dependencies.

## Technology Stack

### Frontend

- React 19
- React DOM 19
- Vite 7
- Tailwind CSS 4
- `@tailwindcss/vite`
- `@vitejs/plugin-react`
- JavaScript ES modules
- CSS and inline SVG
- Browser Fetch and Streams APIs

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic
- LangChain Core
- LangChain Google Generative AI
- LangGraph
- Python `dotenv`
- SQLite

## Prerequisites

- Node.js and npm for the frontend.
- Python 3 for the backend.
- A Google Gemini API key.
- Both frontend and backend running at the same time for the complete chat experience.

## Environment Setup

Create `backend/.env` if it does not already exist:

```dotenv
GOOGLE_API_KEY=your_google_api_key
```

Do not place real API keys in source code or commit `.env` files.

The exposed key should be revoked and replaced because environment files can contain secrets and may have been shared or committed previously.

## Backend Setup

Open PowerShell in the project root.

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

The backend will run at:

- API root: `http://127.0.0.1:8000`
- Swagger UI: `http://127.0.0.1:8000/docs`
- Chat endpoint: `http://127.0.0.1:8000/chat`

## Frontend Setup

Open another PowerShell window in the project root.

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in a browser.

## Frontend Commands

Start the Vite development server:

```powershell
npm run dev
```

Build the frontend for production:

```powershell
npm run build
```

Preview the production build locally:

```powershell
npm run preview
```

## API Reference

### `GET /`

Checks whether the API is running.

Example response:

```json
{
  "message": "API is running"
}
```

### `POST /chat`

Sends a message to Gemini and returns a plain-text streamed response.

Request body:

```json
{
  "message": "Explain React hooks"
}
```

Response type:

```text
text/plain
```

The response is streamed one or more text chunks at a time.

## Current Limitations

- Conversations exist only in frontend React state until the page is refreshed or New chat is clicked.
- The LangGraph workflow does not currently pass `checkpointer=checkpointer` during compilation.
- The SQLite connection and `SqliteSaver` are prepared but not attached to the compiled workflow.
- There is no authentication or user account system.
- The attachment button is currently visual and does not upload files.
- The search button is currently visual and does not perform search.
- The menu button is currently visual and does not open a menu.
- Sidebar conversation entries are not independently selectable or persisted.
- The UI is designed for local development and does not contain a production deployment configuration.
- API responses can be affected by Gemini availability, API quotas, and network connectivity.