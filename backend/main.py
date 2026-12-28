import os

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from langchain_core.messages import AIMessage, HumanMessage
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from src.db import (
    add_message,
    create_chat,
    delete_chat,
    delete_thread,
    get_chat,
    init_db,
    list_chats,
    list_messages,
    list_thread_messages,
)
from src.graph import workflow

init_db()

app = FastAPI(title="Wave API")

allowed_origins = [
    origin.strip().rstrip("/")
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,https://wave-frontend-eta.vercel.app",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ThreadRequest(BaseModel):
    thread_id: str


class ChatRequest(BaseModel):
    thread_id: str
    chat_id: int
    message: str


@app.get("/")
def read_root():
    return {"message": "API is running"}


@app.post("/chats")
def create_new_chat(request: ThreadRequest):
    thread_id = request.thread_id.strip()
    if not thread_id:
        raise HTTPException(status_code=400, detail="thread_id is required")
    return create_chat(thread_id)


@app.get("/threads/{thread_id}/chats")
def get_chats(thread_id: str):
    return list_chats(thread_id.strip())


@app.get("/threads/{thread_id}/chats/{chat_id}/messages")
def get_messages(thread_id: str, chat_id: int):
    thread_id = thread_id.strip()
    if get_chat(thread_id, chat_id) is None:
        raise HTTPException(status_code=404, detail="Chat not found")
    return list_messages(thread_id, chat_id)


@app.delete("/threads/{thread_id}/chats/{chat_id}")
def remove_chat(thread_id: str, chat_id: int):
    if not delete_chat(thread_id.strip(), chat_id):
        raise HTTPException(status_code=404, detail="Chat not found")
    return {"deleted": True}


@app.delete("/threads/{thread_id}")
def remove_thread(thread_id: str):
    if not delete_thread(thread_id.strip()):
        raise HTTPException(status_code=404, detail="Thread not found")
    return {"deleted": True}


@app.post("/chat")
def chat(request: ChatRequest):
    thread_id = request.thread_id.strip()
    text = request.message.strip()
    if not thread_id:
        raise HTTPException(status_code=400, detail="thread_id is required")
    if not text:
        raise HTTPException(status_code=400, detail="message is required")
    if get_chat(thread_id, request.chat_id) is None:
        raise HTTPException(status_code=404, detail="Chat not found")

    add_message(request.chat_id, "user", text)
    history = [
        (HumanMessage if item["role"] == "user" else AIMessage)(content=item["content"])
        for item in list_thread_messages(thread_id)
    ]

    def generate():
        reply_parts = []
        try:
            result = workflow.stream(
                {"messages": history},
                stream_mode="messages",
            )

            for message_chunk, _metadata in result:
                part = getattr(message_chunk, "text", "")
                if part:
                    reply_parts.append(part)
                    yield part
        finally:
            reply = "".join(reply_parts).strip()
            if reply:
                add_message(request.chat_id, "assistant", reply)

    return StreamingResponse(generate(), media_type="text/plain")
