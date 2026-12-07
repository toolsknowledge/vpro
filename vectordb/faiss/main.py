
import faiss
import numpy as np
import json
import os

from sentence_transformers import SentenceTransformer


# ==================================================
# 1. LOAD EMBEDDING MODEL
# ==================================================

model = SentenceTransformer("all-MiniLM-L6-v2")

dimension = 384


# ==================================================
# 2. CREATE FAISS INDEX
# ==================================================

# IndexFlatIP performs inner-product similarity search.
# Since we normalize vectors, this is cosine similarity.

index = faiss.IndexIDMap2(
    faiss.IndexFlatIP(dimension)
)

# Separate storage for documents and metadata.

document_store = {}


# ==================================================
# HELPER: GENERATE EMBEDDINGS
# ==================================================

def generate_embedding(text):

    embedding = model.encode(
        [text],
        normalize_embeddings=True
    )

    return np.array(
        embedding,
        dtype="float32"
    )


# ==================================================
# CREATE: INSERT DOCUMENTS
# ==================================================

def create_document(doc_id, text, metadata):

    if doc_id in document_store:
        print("Document ID already exists!")
        return

    embedding = generate_embedding(text)

    index.add_with_ids(
        embedding,
        np.array([doc_id], dtype="int64")
    )

    document_store[doc_id] = {
        "document": text,
        "metadata": metadata
    }

    print("Document inserted successfully!")


# ==================================================
# READ: GET ALL DOCUMENTS
# ==================================================

def read_all_documents():

    print("\n========== ALL DOCUMENTS ==========")

    for doc_id, data in document_store.items():

        print("\nID:", doc_id)

        print("Document:", data["document"])

        print("Metadata:", data["metadata"])

        print("Embedding:",
              generate_embedding(data["document"])[0][:5])


# ==================================================
# READ: GET DOCUMENT BY ID
# ==================================================

def read_document(doc_id):

    print("\n========== READ BY ID ==========")

    if doc_id in document_store:

        print("ID:", doc_id)

        print("Document:",
              document_store[doc_id]["document"])

        print("Metadata:",
              document_store[doc_id]["metadata"])

    else:

        print("Document not found!")


# ==================================================
# READ: FILTER USING METADATA
# ==================================================

def filter_by_metadata(key, value):

    print("\n========== METADATA FILTER ==========")

    for doc_id, data in document_store.items():

        if data["metadata"].get(key) == value:

            print("\nID:", doc_id)

            print("Document:", data["document"])

            print("Metadata:", data["metadata"])


# ==================================================
# SEMANTIC SEARCH
# ==================================================

def search_documents(query, top_k=2):

    print("\n========== SEMANTIC SEARCH ==========")

    if index.ntotal == 0:
        print("No documents available!")
        return

    query_embedding = generate_embedding(query)

    scores, ids = index.search(
        query_embedding,
        min(top_k, index.ntotal)
    )

    for score, doc_id in zip(scores[0], ids[0]):

        if doc_id == -1:
            continue

        data = document_store[int(doc_id)]

        print("\nID:", doc_id)

        print("Document:", data["document"])

        print("Metadata:", data["metadata"])

        print("Similarity Score:", round(float(score), 4))


# ==================================================
# UPDATE: MODIFY DOCUMENT
# ==================================================

def update_document(doc_id, new_text):

    print("\n========== UPDATE DOCUMENT ==========")

    if doc_id not in document_store:
        print("Document not found!")
        return

    # Remove old embedding.

    index.remove_ids(
        np.array([doc_id], dtype="int64")
    )

    # Generate new embedding.

    new_embedding = generate_embedding(new_text)

    # Insert updated embedding.

    index.add_with_ids(
        new_embedding,
        np.array([doc_id], dtype="int64")
    )

    # Update document.

    document_store[doc_id]["document"] = new_text

    print("Document updated successfully!")


# ==================================================
# UPDATE: MODIFY METADATA
# ==================================================

def update_metadata(doc_id, new_metadata):

    print("\n========== UPDATE METADATA ==========")

    if doc_id not in document_store:
        print("Document not found!")
        return

    document_store[doc_id]["metadata"].update(
        new_metadata
    )

    print("Metadata updated successfully!")


# ==================================================
# DELETE: REMOVE DOCUMENT BY ID
# ==================================================

def delete_document(doc_id):

    print("\n========== DELETE DOCUMENT ==========")

    if doc_id not in document_store:
        print("Document not found!")
        return

    index.remove_ids(
        np.array([doc_id], dtype="int64")
    )

    del document_store[doc_id]

    print("Document deleted successfully!")


# ==================================================
# DELETE: REMOVE DOCUMENTS BY METADATA
# ==================================================

def delete_by_metadata(key, value):

    print("\n========== DELETE BY METADATA ==========")

    ids_to_delete = [

        doc_id

        for doc_id, data in document_store.items()

        if data["metadata"].get(key) == value
    ]

    for doc_id in ids_to_delete:

        delete_document(doc_id)

    print("Matching documents deleted!")


# ==================================================
# SAVE FAISS INDEX AND DOCUMENT STORE
# ==================================================

def save_database():

    faiss.write_index(
        index,
        "student_index.faiss"
    )

    with open("documents.json", "w") as file:

        json.dump(
            document_store,
            file,
            indent=4
        )

    print("\nDatabase saved successfully!")


# ==================================================
# LOAD FAISS INDEX AND DOCUMENT STORE
# ==================================================

def load_database():

    global index, document_store

    if os.path.exists("student_index.faiss"):

        index = faiss.read_index(
            "student_index.faiss"
        )

    if os.path.exists("documents.json"):

        with open("documents.json", "r") as file:

            document_store = json.load(file)

    print("\nDatabase loaded successfully!")


# ==================================================
# MAIN PROGRAM
# ==================================================

if __name__ == "__main__":

    # CREATE

    create_document(
        1,
        "Python is a programming language. It supports OOP.",
        {
            "topic": "Python",
            "category": "Programming",
            "trainer": "Samba"
        }
    )

    create_document(
        2,
        "Java is used for enterprise application development.",
        {
            "topic": "Java",
            "category": "Programming",
            "trainer": "Samba"
        }
    )

    create_document(
        3,
        "ReactJS is a JavaScript library for building user interfaces.",
        {
            "topic": "ReactJS",
            "category": "Frontend",
            "trainer": "Samba"
        }
    )

    # READ

    read_all_documents()

    read_document(1)

    filter_by_metadata("topic", "Python")

    # SEMANTIC SEARCH

    search_documents(
        "Which language is used for enterprise applications?"
    )

    # UPDATE DOCUMENT

    update_document(
        1,
        "Python supports OOP, AI, ML and automation."
    )

    # UPDATE METADATA

    update_metadata(
        1,
        {
            "course": "Python with AI",
            "level": "Advanced"
        }
    )

    # UPSERT EXAMPLE

    # FAISS has no built-in upsert method.
    # We can implement upsert using delete + insert.

    delete_document(4)

    create_document(
        4,
        "MongoDB is a NoSQL database.",
        {
            "topic": "MongoDB",
            "category": "Database"
        }
    )

    # DELETE

    delete_document(2)

    delete_by_metadata(
        "topic",
        "ReactJS"
    )

    # SAVE

    save_database()

    print("\nTotal vectors:", index.ntotal)

    print("\nFAISS CRUD DEMONSTRATION COMPLETED!")
