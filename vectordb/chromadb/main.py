
import chromadb
from chromadb.utils import embedding_functions
# ==================================================
# 1. CONNECT TO CHROMADB
# ==================================================

# PersistentClient saves database information on disk.
# Database files will be created in the chroma_db folder.
client = chromadb.PersistentClient(path="./chroma_db")


# ==================================================
# 2. CONFIGURE EMBEDDING MODEL
# ==================================================
# SentenceTransformer converts text into numerical vectors.
# The model downloads automatically during first execution.
embedding_function = (
    embedding_functions.SentenceTransformerEmbeddingFunction(
        model_name="all-MiniLM-L6-v2"
    )
)


# ==================================================
# 3. CREATE COLLECTION
# ==================================================
# A collection is similar to a table in SQL.
collection = client.get_or_create_collection(
    name="student_knowledge",
    embedding_function=embedding_function
)
print("\nCollection created successfully!")


# ==================================================
# CREATE: INSERT DOCUMENTS
# ==================================================
print("\n========== CREATE ==========")
# We provide documents and metadata.
# ChromaDB automatically generates embeddings.
collection.add(
    ids=[
        "doc1",
        "doc2",
        "doc3"
    ],
    documents=[
        "Python is a programming language. It supports OOP.",
        "Java is used for enterprise application development.",
        "ReactJS is a JavaScript library for building UI."
    ],
    metadatas=[
        {
            "topic": "Python",
            "category": "Programming",
            "trainer": "Samba",
            "course": "Python Full Stack"
        },
        {
            "topic": "Java",
            "category": "Programming",
            "trainer": "Samba",
            "course": "Java Full Stack"
        },
        {
            "topic": "ReactJS",
            "category": "Frontend",
            "trainer": "Samba",
            "course": "MERN Stack"
        }
    ]
)
print("Documents inserted successfully!")

# ==================================================
# READ: RETRIEVE ALL RECORDS
# ==================================================
print("\n========== READ ALL RECORDS ==========")
all_records = collection.get(
    include=[
        "documents",
        "metadatas",
        "embeddings"
    ]
)

for i in range(len(all_records["ids"])):
    print("\nID:", all_records["ids"][i])
    print("Document:", all_records["documents"][i])
    print("Metadata:", all_records["metadatas"][i])
    # Display only the first five vector values.
    print(
        "Embedding:",
        all_records["embeddings"][i][:100]
    )


# ==================================================
# READ: GET DOCUMENT USING ID
# ==================================================
print("\n========== READ BY ID ==========")
single_record = collection.get(
    ids=["doc1"],
    include=[
        "documents",
        "metadatas"
    ]
)
print(single_record)


# ==================================================
# READ: FILTER USING METADATA
# ==================================================

print("\n========== METADATA FILTER ==========")
python_records = collection.get(
    where={
        "topic": "Python"
    },
    include=[
        "documents",
        "metadatas"
    ]
)

print(python_records)


# ==================================================
# SEMANTIC SEARCH
# ==================================================
print("\n========== SEMANTIC SEARCH ==========")

# We provide a natural language question.
# ChromaDB generates its embedding and searches
# for the most relevant stored documents.

search_result = collection.query(

    query_texts=[
        "Which language is used for enterprise applications?"
    ],

    n_results=3 # vectordbs fever tab dolo # 48% (dummy)
    # openai-embedding-model-3 (684 numbers) 30%
    # claude-embeddings-model-sonet (964 number) -- 29%
)

print("Matching IDs:", search_result["ids"])

print("Matching Documents:", search_result["documents"])

print("Similarity Distances:", search_result["distances"])


# ==================================================
# UPDATE: MODIFY EXISTING DOCUMENT
# ==================================================

print("\n========== UPDATE ==========")

collection.update(

    ids=["doc1"],

    documents=[
        "Python is a powerful programming language. "
        "It supports OOP, AI, ML and automation."
    ],

    metadatas=[
        {
            "topic": "Python",
            "category": "Programming",
            "trainer": "Samba",
            "course": "Python with AI"
        }
    ]
)

print("Document updated successfully!")


# Verify the updated record.

updated_record = collection.get(

    ids=["doc1"],

    include=[
        "documents",
        "metadatas"
    ]
)

print(updated_record)


# ==================================================
# UPSERT: INSERT OR UPDATE
# ==================================================

print("\n========== UPSERT ==========")

# UPSERT has two possibilities:
#
# ID does not exist  -> INSERT a new record.
# ID already exists -> UPDATE the existing record.

collection.upsert(

    ids=["doc4"],

    documents=[
        "MongoDB is a NoSQL database used in MERN stack."
    ],

    metadatas=[
        {
            "topic": "MongoDB",
            "category": "Database",
            "trainer": "Samba"
        }
    ]
)

print("Upsert completed successfully!")


# ==================================================
# DELETE: REMOVE USING ID
# ==================================================

print("\n========== DELETE BY ID ==========")

collection.delete(
    ids=["doc2"]
)

print("Document deleted successfully!")


# ==================================================
# DELETE: REMOVE USING METADATA
# ==================================================

print("\n========== DELETE BY METADATA ==========")

collection.delete(

    where={
        "topic": "ReactJS"
    }
)

print("ReactJS documents deleted!")


# ==================================================
# DELETE: REMOVE USING DOCUMENT CONTENT
# ==================================================

# We can also delete documents based on their text.

# Uncomment this example to execute.

# collection.delete(
#     where_document={
#         "$contains": "MongoDB"
#     }
# )


# ==================================================
# DISPLAY FINAL DATABASE INFORMATION
# ==================================================

print("\n========== FINAL DATABASE DETAILS ==========")

print("Total Records:", collection.count())

print("\nRemaining Documents:")

print(
    collection.get(
        include=[
            "documents",
            "metadatas"
        ]
    )
)

print("\nCRUD DEMONSTRATION COMPLETED!")
