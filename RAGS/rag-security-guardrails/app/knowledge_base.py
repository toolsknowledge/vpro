import numpy as np

from app.openai_service import generate_embedding


DOCUMENTS = [

    {
        "id": 1,
        "content": """
        Python is a high-level programming language.

        Python supports object-oriented programming,
        functional programming and procedural programming.

        Python has simple syntax and dynamic typing.
        """,
        "source": "python_notes.txt"
    },

    {
        "id": 2,
        "content": """
        Python supports lists, tuples, dictionaries and sets.

        Lists are mutable collections.
        Tuples are immutable collections.
        Dictionaries store key-value pairs.
        """,
        "source": "python_collections.txt"
    },

    {
        "id": 3,
        "content": """
        React is a JavaScript library used for building
        user interfaces.

        React uses components, props, state and hooks.
        """,
        "source": "react_notes.txt"
    }

]


# Cache document embeddings in memory.
_document_vectors = None


def get_document_vectors():

    global _document_vectors

    if _document_vectors is None:

        contents = [
            doc["content"]
            for doc in DOCUMENTS
        ]

        from app.openai_service import client, EMBEDDING_MODEL

        response = client.embeddings.create(
            model=EMBEDDING_MODEL,
            input=contents
        )

        _document_vectors = np.array([
            item.embedding
            for item in response.data
        ])

    return _document_vectors


def retrieve_documents(question, top_k=3):

    question_vector = np.array(
        generate_embedding(question)
    )

    document_vectors = get_document_vectors()

    scores = np.dot(
        document_vectors,
        question_vector
    )

    ranked_indices = np.argsort(scores)[::-1]

    results = []

    for index in ranked_indices[:top_k]:

        results.append({
            **DOCUMENTS[index],
            "score": float(scores[index])
        })

    return results