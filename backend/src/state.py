from typing import TypedDict, Annotated
from langchain_core.messages import BaseMessage, HumanMessage
from langgraph.graph.message import add_messages

# Schema 
# Base Message can contain all types of messages that is Ai message, human message, System message 
class chat_state(TypedDict):
    messages:Annotated[list[BaseMessage], add_messages]