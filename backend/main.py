from fastapi import FastAPI
from pydantic import BaseModel
from langchain_core.messages import HumanMessage
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from src.graph import workflow

app = FastAPI(title="Wave API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def read_root():
    return {"message": "API is running"}


@app.post("/chat")
def chat(request: ChatRequest):
    def generate():
        result = workflow.stream(
            {"messages": [HumanMessage(content=request.message)]},
            stream_mode="messages",
        )

        for message_chunk, _metadata in result:
            text = getattr(message_chunk, "text", "")
            if text:
                yield text

    return StreamingResponse(generate(), media_type="text/plain")
    


