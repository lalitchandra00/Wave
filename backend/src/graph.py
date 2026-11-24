from langgraph.graph import StateGraph, START, END
from src.state import chat_state
from src.model import chat_model
from langgraph.checkpoint.sqlite import SqliteSaver
import sqlite3

def chat_node(state: chat_state) -> chat_state:
    messages = state['messages']
    response = None

    for chunk in chat_model.stream(messages):
        response = chunk if response is None else response + chunk

    return {'messages': [response]}

connector = sqlite3.connect(database = "chatbot.db",check_same_thread=False )
checkpointer = SqliteSaver(conn=connector)


graph = StateGraph(chat_state)

graph.add_node('chat_node', chat_node)

graph.add_edge(START, "chat_node")
graph.add_edge("chat_node", END)

workflow = graph.compile()