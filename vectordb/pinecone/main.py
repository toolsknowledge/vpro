
import os
import time

from dotenv import load_dotenv
from pinecone import Pinecone, ServerlessSpec
from sentence_transformers import SentenceTransformer


# ==================================================
# 1. CONFIGURATION
# ==================================================

load_dotenv()

API_KEY = os.getenv("PINECONE_API_KEY")

INDEX_NAME = "student-knowledge-vectors"
NAMESPACE = "students"

MODEL_NAME = "all-MiniLM-L6-v2"
DIMENSION = 384

CLOUD = "aws"
REGION = "us-east-1"

if not API_KEY:
    raise ValueError(
        "PINECONE_API_KEY is missing. Check your .env file."
    )


# ==================================================
# 2. CONNECT TO PINECONE
# ==================================================

print("\nConnecting to Pinecone...")

pc = Pinecone(api_key=API_KEY)

print("Pinecone connected successfully!")


# ==================================================
# 3. LOAD EMBEDDING MODEL
# ==================================================

print("\nLoading embedding model...")

model = SentenceTransformer(MODEL_NAME)

# Validate embedding dimension
test_embedding = model.encode("Hello Pinecone")

if len(test_embedding) != DIMENSION:
    raise ValueError(
        f"Expected {DIMENSION} dimensions, "
        f"but model generated {len(test_embedding)}"
    )

print("Embedding model loaded successfully!")


# ==================================================
# 4. CREATE VECTOR INDEX IF NOT EXISTS
# ==================================================

def initialize_index():

    try:

        existing_indexes = pc.list_indexes().names()

        if INDEX_NAME not in existing_indexes:

            print("\nCreating dense vector index...")

            pc.create_index(
                name=INDEX_NAME,
                vector_type="dense",
                dimension=DIMENSION,
                metric="cosine",
                spec=ServerlessSpec(
                    cloud=CLOUD,
                    region=REGION
                )
            )

            print("Index creation requested.")

        else:

            print("\nIndex already exists. Reusing it.")

        # Wait until index becomes ready
        while True:

            description = pc.describe_index(
                name=INDEX_NAME
            )

            if description.status["ready"]:
                break

            print("Waiting for index to become ready...")
            time.sleep(2)

        # Validate index configuration
        description = pc.describe_index(
            name=INDEX_NAME
        )

        if description.dimension != DIMENSION:
            raise ValueError(
                f"Index dimension mismatch. "
                f"Expected {DIMENSION}, "
                f"found {description.dimension}"
            )

        if description.metric != "cosine":
            raise ValueError(
                "Index metric must be cosine."
            )

        # Connect to vector index
        current_index = pc.Index(INDEX_NAME)

        print("Vector index ready!")
        print("Index:", INDEX_NAME)
        print("Dimension:", DIMENSION)
        print("Metric: cosine")

        return current_index

    except Exception as e:

        raise RuntimeError(
            f"Index initialization failed: {e}"
        ) from e


index = initialize_index()


# ==================================================
# 5. SAMPLE DOCUMENTS
# ==================================================

documents = [

    {
        "id": "python-1",
        "text": "Python is a programming language",
        "subject": "Python",
        "topic": "Introduction",
        "level": "Beginner",
        "trainer": "Samba"
    },

    {
        "id": "java-1",
        "text": "Java supports object oriented programming",
        "subject": "Java",
        "topic": "OOPS",
        "level": "Intermediate",
        "trainer": "Ravi"
    },

    {
        "id": "react-1",
        "text": "React is a JavaScript library",
        "subject": "React",
        "topic": "Introduction",
        "level": "Beginner",
        "trainer": "Samba"
    }

]


# ==================================================
# 6. INSERT DOCUMENTS
# ==================================================

def insert_documents():

    try:

        vectors = []

        for doc in documents:

            # Generate embedding
            embedding = model.encode(
                doc["text"]
            ).tolist()

            # Prepare vector
            vectors.append({

                "id": doc["id"],

                "values": embedding,

                "metadata": {
                    "text": doc["text"],
                    "subject": doc["subject"],
                    "topic": doc["topic"],
                    "level": doc["level"],
                    "trainer": doc["trainer"]
                }

            })

        # Insert or replace existing IDs
        response = index.upsert(
            vectors=vectors,
            namespace=NAMESPACE
        )

        print(
            "\nUpsert successful!",
            response.upserted_count,
            "records processed."
        )

    except Exception as e:

        print("\nInsert Error:", e)


# ==================================================
# 7. SEARCH DOCUMENTS
# ==================================================

def search_documents():

    try:

        question = input(
            "\nEnter your search question: "
        ).strip()

        if not question:
            print("Question cannot be empty.")
            return

        # Generate query embedding
        query_embedding = model.encode(
            question
        ).tolist()

        # Similarity search
        results = index.query(

            vector=query_embedding,

            top_k=3,

            namespace=NAMESPACE,

            include_metadata=True

        )

        if not results.matches:

            print("No matching documents found.")
            return

        print("\nSearch Results")

        for match in results.matches:

            print("\nID:", match.id)
            print("Score:", round(match.score, 4))

            metadata = match.metadata or {}

            print("Text:", metadata.get("text"))
            print("Subject:", metadata.get("subject"))
            print("Topic:", metadata.get("topic"))
            print("Level:", metadata.get("level"))
            print("Trainer:", metadata.get("trainer"))

            print("--------------------------")

    except Exception as e:

        print("\nSearch Error:", e)


# ==================================================
# 8. SEARCH WITH METADATA FILTER
# ==================================================

def search_by_subject():

    try:

        subject = input(
            "\nEnter subject name: "
        ).strip()

        if not subject:
            print("Subject cannot be empty.")
            return

        question = input(
            "Enter search question: "
        ).strip()

        if not question:
            print("Question cannot be empty.")
            return

        query_embedding = model.encode(
            question
        ).tolist()

        results = index.query(

            vector=query_embedding,

            top_k=5,

            namespace=NAMESPACE,

            filter={
                "subject": {"$eq": subject}
            },

            include_metadata=True

        )

        print("\nFiltered Search Results")

        if not results.matches:
            print("No matching records found.")
            return

        for match in results.matches:

            print("\nID:", match.id)
            print("Score:", round(match.score, 4))
            print("Metadata:", match.metadata)

    except Exception as e:

        print("\nFilter Search Error:", e)


# ==================================================
# 9. UPDATE METADATA
# ==================================================

def update_metadata():

    try:

        record_id = input(
            "\nEnter record ID: "
        ).strip()

        if not record_id:
            print("Record ID is required.")
            return

        existing = index.fetch(
            ids=[record_id],
            namespace=NAMESPACE
        )

        if record_id not in existing.vectors:
            print("Record not found.")
            return

        new_level = input(
            "Enter new level: "
        ).strip()

        if not new_level:
            print("Level cannot be empty.")
            return

        index.update(

            id=record_id,

            namespace=NAMESPACE,

            set_metadata={
                "level": new_level
            }

        )

        print("Metadata update accepted!")

    except Exception as e:

        print("\nMetadata Update Error:", e)


# ==================================================
# 10. UPDATE DOCUMENT TEXT AND EMBEDDING
# ==================================================

def update_document():

    try:

        record_id = input(
            "\nEnter record ID: "
        ).strip()

        if not record_id:
            print("Record ID is required.")
            return

        existing = index.fetch(
            ids=[record_id],
            namespace=NAMESPACE
        )

        if record_id not in existing.vectors:
            print("Record not found.")
            return

        new_text = input(
            "Enter new document text: "
        ).strip()

        if not new_text:
            print("Document text cannot be empty.")
            return

        # Get existing metadata
        old_metadata = (
            existing.vectors[record_id].metadata or {}
        )

        # Preserve existing metadata
        updated_metadata = dict(old_metadata)

        updated_metadata["text"] = new_text

        # Generate new embedding
        new_embedding = model.encode(
            new_text
        ).tolist()

        # Replace existing vector
        index.upsert(

            vectors=[{

                "id": record_id,

                "values": new_embedding,

                "metadata": updated_metadata

            }],

            namespace=NAMESPACE

        )

        print("Document update accepted!")

    except Exception as e:

        print("\nDocument Update Error:", e)


# ==================================================
# 11. DELETE DOCUMENT
# ==================================================

def delete_document():

    try:

        record_id = input(
            "\nEnter record ID to delete: "
        ).strip()

        if not record_id:
            print("Record ID is required.")
            return

        # Check record exists
        existing = index.fetch(
            ids=[record_id],
            namespace=NAMESPACE
        )

        if record_id not in existing.vectors:
            print("Record not found.")
            return

        confirmation = input(
            "Type YES to confirm deletion: "
        ).strip()

        if confirmation != "YES":

            print("Deletion cancelled.")
            return

        index.delete(

            ids=[record_id],

            namespace=NAMESPACE

        )

        print("Delete request accepted!")

    except Exception as e:

        print("\nDelete Error:", e)


# ==================================================
# 12. DELETE BY METADATA
# ==================================================

def delete_by_subject():

    try:

        subject = input(
            "\nEnter subject to delete: "
        ).strip()

        if not subject:
            print("Subject cannot be empty.")
            return

        confirmation = input(
            f"Delete all {subject} records? Type YES: "
        ).strip()

        if confirmation != "YES":
            print("Deletion cancelled.")
            return

        index.delete(

            namespace=NAMESPACE,

            filter={
                "subject": {"$eq": subject}
            }

        )

        print("Delete request accepted!")

    except Exception as e:

        print("\nDelete Error:", e)


# ==================================================
# 13. FETCH DOCUMENT
# ==================================================

def fetch_document():

    try:

        record_id = input(
            "\nEnter record ID: "
        ).strip()

        if not record_id:
            print("Record ID is required.")
            return

        result = index.fetch(
            ids=[record_id],
            namespace=NAMESPACE
        )

        if record_id not in result.vectors:
            print("Record not found.")
            return

        vector = result.vectors[record_id]

        print("\nID:", vector.id)
        print("Metadata:", vector.metadata)
        print("Embedding dimension:", len(vector.values))

    except Exception as e:

        print("\nFetch Error:", e)


# ==================================================
# 14. INDEX STATISTICS
# ==================================================

def show_statistics():

    try:

        stats = index.describe_index_stats()

        print("\nIndex Statistics")

        print("Total vectors:", stats.total_vector_count)

        print("Dimension:", stats.dimension)

        print("Namespaces:", stats.namespaces)

    except Exception as e:

        print("\nStatistics Error:", e)


# ==================================================
# 15. MAIN MENU
# ==================================================

def main():

    while True:

        print("\n===================================")
        print("       PINECONE CRUD APPLICATION")
        print("===================================")

        print("1. Insert Documents")
        print("2. Search Documents")
        print("3. Search with Metadata Filter")
        print("4. Update Metadata")
        print("5. Update Document")
        print("6. Delete Document")
        print("7. Delete by Subject")
        print("8. Fetch Document")
        print("9. Index Statistics")
        print("0. Exit")

        choice = input(
            "\nEnter your choice: "
        ).strip()

        if choice == "1":
            insert_documents()

        elif choice == "2":
            search_documents()

        elif choice == "3":
            search_by_subject()

        elif choice == "4":
            update_metadata()

        elif choice == "5":
            update_document()

        elif choice == "6":
            delete_document()

        elif choice == "7":
            delete_by_subject()

        elif choice == "8":
            fetch_document()

        elif choice == "9":
            show_statistics()

        elif choice == "0":
            print("\nApplication closed.")
            break

        else:
            print("\nInvalid choice. Please try again.")


# ==================================================
# 16. APPLICATION ENTRY POINT
# ==================================================

if __name__ == "__main__":

    try:

        main()

    except KeyboardInterrupt:

        print("\nApplication stopped by user.")

    except Exception as e:

        print("\nApplication startup failed:", e)
