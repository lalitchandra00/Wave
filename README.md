# Wave

Wave is a full-stack AI chat application with a React frontend and a FastAPI, LangChain, LangGraph, and SQLite backend.

## Main Features

- Gemini-powered streaming chat responses.
- User-defined thread IDs that group related chats.
- Multiple saved chats under each thread.
- Persistent SQLite storage for threads, chats, and messages.
- Shared conversation history across chats in the same thread.
- Sidebar chat selection and first-message chat titles.
- Responsive React interface with starter prompts and typing indicators.

## Project Structure

```text
Wave/
├── frontend/         # React and Vite user interface
├── backend/          # FastAPI, Gemini, LangGraph, and SQLite API
└── README.md         # Project overview
```

## Documentation

- [Frontend README](frontend/FRONTEND_README.md)
- [Backend README](backend/BACKEND_README.md)

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 7, Tailwind CSS 4 |
| Backend | Python, FastAPI, Uvicorn, Pydantic |
| AI | LangChain, LangGraph, Google Gemini |
| Storage | SQLite |

## Run Locally

Start the backend first:

```powershell
cd backend
.venv\Scripts\Activate.ps1
python -m uvicorn main:app --reload
```

Start the frontend in a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

For complete setup, environment, API, database, and troubleshooting details, use the component READMEs linked above.

## Local URLs

| Purpose | URL |
|---|---|
| Web interface | `http://localhost:5173` |
| API root | `http://127.0.0.1:8000` |
| Swagger documentation | `http://127.0.0.1:8000/docs` |
| Chat endpoint | `http://127.0.0.1:8000/chat` |

## Security

Keep `GOOGLE_API_KEY` inside `backend/.env` and never commit a real API key.

If an API key was previously exposed in source, configuration, or documentation, revoke it and create a replacement key.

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