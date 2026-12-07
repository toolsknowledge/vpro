from fastapi import FastAPI, HTTPException

from pydantic import BaseModel

from app.rag_service import ask_question


app = FastAPI(
    title="RAG Security Guardrails",
    version="1.0.0"
)


class QuestionRequest(BaseModel):

    question: str


@app.get("/")
def home():

    return {
        "message": "RAG Security Guardrails API is running"
    }


@app.post("/ask")
def ask(request: QuestionRequest):

    try:

        result = ask_question(request.question)

        return result

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Unable to process the request."
        )