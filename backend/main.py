from fastapi import FastAPI
from pydantic import BaseModel
from langchain_core.messages import HumanMessage
from fastapi.middleware.cors import CORSMiddleware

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


class ChatResponse(BaseModel):
    reply: str



@app.get("/")
def read_root():
    return {"message": "API is running"}


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    result = workflow.invoke(
        {"messages": [HumanMessage(content=request.message)]}
    )
    reply = result["messages"][-1].text
    return ChatResponse(reply=reply)
    


