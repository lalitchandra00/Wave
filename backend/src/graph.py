from langgraph.graph import StateGraph, START, END
from src.state import ChatState
from src.model import chat_model

def chat_node(state: ChatState) -> ChatState:
    messages = state['messages']
    response = None

    for chunk in chat_model.stream(messages):
        response = chunk if response is None else response + chunk

    return {'messages': [response]}

graph = StateGraph(ChatState)

graph.add_node('chat_node', chat_node)

graph.add_edge(START, "chat_node")
graph.add_edge("chat_node", END)

workflow = graph.compile()