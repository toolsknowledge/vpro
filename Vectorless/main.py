"""
Vectorless RAG Demo - Student Friendly Version
----------------------------------------------
This application demonstrates retrieval without:
  - Embedding models
  - Vector databases (FAISS, ChromaDB, Pinecone)
  - External API keys

How it works:
  1. Store a few sample documents.
  2. Split documents into small chunks.
  3. Convert the user's question into keywords.
  4. Find chunks containing matching keywords.
  5. Return the best matching chunks as context.

Run:
    uvicorn main:app --reload

Open Swagger UI:
    http://127.0.0.1:8000/docs
"""

import re
from typing import List, Dict, Any

from fastapi import FastAPI
from pydantic import BaseModel, Field


# ---------------------------------------------------------
# 1. Create the FastAPI application
# ---------------------------------------------------------

app = FastAPI(
    title="Vectorless RAG Demo",
    description="A simple RAG application using keyword search instead of vector embeddings.",
    version="1.0.0",
)


# ---------------------------------------------------------
# 2. Sample knowledge base
#    These are the documents our application can search.
# ---------------------------------------------------------

DOCUMENTS = [
    {
        "title": "Python Introduction",
        "text": (
            "Python is a high-level, interpreted programming language. "
            "It is popular because its syntax is simple and readable. "
            "Python is used in web development, automation, data science, "
            "machine learning, and artificial intelligence."
        ),
    },
    {
        "title": "Python Lists",
        "text": (
            "A list is a collection in Python that stores multiple items "
            "in a single variable. Lists are ordered and mutable. "
            "You can add items using append() and insert(). "
            "You can remove items using remove() and pop()."
        ),
    },
    {
        "title": "Python Dictionaries",
        "text": (
            "A dictionary stores information as key-value pairs. "
            "Dictionaries are useful when we want to access values using keys. "
            "For example, student = {'name': 'Ravi', 'course': 'Python'}."
        ),
    },
    {
        "title": "Machine Learning",
        "text": (
            "Machine learning is a branch of artificial intelligence. "
            "It allows computers to learn patterns from data and make predictions. "
            "Common types include supervised learning, unsupervised learning, "
            "and reinforcement learning."
        ),
    },
    {
        "title": "Retrieval Augmented Generation",
        "text": (
            "Retrieval Augmented Generation, also called RAG, retrieves relevant "
            "information from an external knowledge source and provides it to "
            "a language model as context. The language model uses that context "
            "to prepare an answer."
        ),
    },
]


# ---------------------------------------------------------
# 3. Split each document into smaller chunks
#    Small chunks help us retrieve only the relevant text.
# ---------------------------------------------------------

def split_into_chunks(text: str, words_per_chunk: int = 35) -> List[str]:
    """Split text into chunks containing a maximum number of words."""
    words = text.split()
    chunks = []

    for start in range(0, len(words), words_per_chunk):
        chunk_words = words[start:start + words_per_chunk]
        chunks.append(" ".join(chunk_words))

    return chunks


# Each chunk keeps the title of its original document.
KNOWLEDGE_BASE: List[Dict[str, str]] = []

for document in DOCUMENTS:
    for chunk in split_into_chunks(document["text"]):
        KNOWLEDGE_BASE.append({
            "title": document["title"],
            "text": chunk,
        })


# ---------------------------------------------------------
# 4. Convert text into searchable keywords
#    This is simple keyword processing, not embeddings.
# ---------------------------------------------------------

STOP_WORDS = {
    "a", "an", "the", "is", "are", "was", "were", "to", "of",
    "in", "on", "for", "and", "or", "it", "this", "that",
    "what", "which", "who", "how", "why", "when", "where",
    "i", "we", "you", "they", "he", "she", "can", "could",
    "do", "does", "did", "with", "from", "as", "at", "by",
    "be", "about", "me", "my", "your", "please",
}


def extract_keywords(text: str) -> List[str]:
    """Return lowercase words after removing punctuation and common stop words."""
    words = re.findall(r"[a-zA-Z0-9_]+", text.lower())
    return [word for word in words if word not in STOP_WORDS]


# ---------------------------------------------------------
# 5. Retrieve relevant chunks using keyword matching
#    No vector database or embedding model is used here.
# ---------------------------------------------------------

def search_knowledge_base(question: str, top_k: int = 3) -> List[Dict[str, Any]]:
    """Score chunks by the number of question keywords they contain."""
    question_keywords = set(extract_keywords(question))

    if not question_keywords:
        return []

    results = []

    for chunk in KNOWLEDGE_BASE:
        chunk_keywords = set(extract_keywords(chunk["text"]))

        # Count how many question keywords appear in this chunk.
        matching_keywords = question_keywords.intersection(chunk_keywords)
        score = len(matching_keywords)

        # Give a small bonus when the full question phrase appears.
        if question.strip().lower() in chunk["text"].lower():
            score += 2

        if score > 0:
            results.append({
                "title": chunk["title"],
                "text": chunk["text"],
                "score": score,
                "matched_keywords": sorted(matching_keywords),
            })

    # Highest-scoring chunks are returned first.
    results.sort(key=lambda item: item["score"], reverse=True)

    return results[:top_k]


# ---------------------------------------------------------
# 6. Define request models for the API
# ---------------------------------------------------------

class QuestionRequest(BaseModel):
    question: str = Field(..., min_length=2, description="Question about the sample knowledge base")
    top_k: int = Field(default=3, ge=1, le=10, description="Number of matching chunks to return")


class DocumentRequest(BaseModel):
    title: str = Field(..., min_length=1)
    text: str = Field(..., min_length=10)


# ---------------------------------------------------------
# 7. API endpoint: Home
# ---------------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to the Vectorless RAG Demo!",
        "how_it_works": [
            "Documents are split into chunks.",
            "The question is converted into keywords.",
            "Keyword matching retrieves relevant chunks.",
            "Retrieved chunks are returned as context.",
        ],
        "docs": "Open /docs to test the APIs.",
    }


# ---------------------------------------------------------
# 8. API endpoint: Ask a question
# ---------------------------------------------------------

@app.post("/ask")
def ask_question(request: QuestionRequest):
    # Step 1: Search the knowledge base.
    retrieved_chunks = search_knowledge_base(
        question=request.question,
        top_k=request.top_k,
    )

    # Step 2: If nothing matches, return a clear message.
    if not retrieved_chunks:
        return {
            "question": request.question,
            "message": "No matching information was found in the knowledge base.",
            "retrieved_chunks": [],
            "context": "",
        }

    # Step 3: Combine the retrieved chunks into context.
    # In a full RAG system, this context is sent to an LLM to generate an answer.
    context = "\n\n".join(
        f"Source: {item['title']}\n{item['text']}"
        for item in retrieved_chunks
    )

    return {
        "question": request.question,
        "retrieval_method": "Keyword matching (no embeddings / no vector database)",
        "number_of_chunks_found": len(retrieved_chunks),
        "retrieved_chunks": retrieved_chunks,
        "context_for_llm": context,
        "note": (
            "This teaching demo shows the retrieval part of RAG. "
            "The context_for_llm field is what you would pass to an LLM "
            "to generate a natural-language answer."
        ),
    }


# ---------------------------------------------------------
# 9. API endpoint: Add a new document
# ---------------------------------------------------------

@app.post("/documents")
def add_document(request: DocumentRequest):
    # Split the new document into chunks.
    new_chunks = split_into_chunks(request.text)

    # Add every chunk to the in-memory knowledge base.
    for chunk in new_chunks:
        KNOWLEDGE_BASE.append({
            "title": request.title,
            "text": chunk,
        })

    return {
        "message": "Document added successfully.",
        "title": request.title,
        "chunks_created": len(new_chunks),
        "total_chunks_in_knowledge_base": len(KNOWLEDGE_BASE),
    }


# ---------------------------------------------------------
# 10. API endpoint: View available documents
# ---------------------------------------------------------

@app.get("/documents")
def list_documents():
    titles = sorted({chunk["title"] for chunk in KNOWLEDGE_BASE})

    return {
        "total_documents": len(titles),
        "documents": titles,
        "total_chunks": len(KNOWLEDGE_BASE),
    }


# ---------------------------------------------------------
# 11. API endpoint: Health check
# ---------------------------------------------------------

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Vectorless RAG application is running.",
    }
