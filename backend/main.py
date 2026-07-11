from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware
app= FastAPI()
from pydantic import BaseModel

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Username(BaseModel):
    username: str
class MessageBody(BaseModel):
    message: str

@app.get("/messages/{username}")
def get_messages(username:str):
    from crud import fetch_messages
    messages = fetch_messages(username)
    return {"messages": messages}

@app.post("/messages/{username}")
def post_message(username:str, body: MessageBody):
    from crud import create_message
    success = create_message(username, body.message)
    return {"success": success}