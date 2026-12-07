import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

API_KEY = os.getenv("OPENAI_API_KEY")

if not API_KEY:
    raise ValueError("OPENAI_API_KEY is missing in .env")

client = OpenAI(api_key=API_KEY)

LLM_MODEL = os.getenv(
    "LLM_MODEL",
    "gpt-4.1-mini"
)

EMBEDDING_MODEL = os.getenv(
    "EMBEDDING_MODEL",
    "text-embedding-3-small"
)

MODERATION_MODEL = os.getenv(
    "MODERATION_MODEL",
    "omni-moderation-latest"
)


def generate_embedding(text):

    response = client.embeddings.create(
        model=EMBEDDING_MODEL,
        input=text
    )

    return response.data[0].embedding


def generate_answer(system_prompt, user_prompt):

    response = client.responses.create(
        model=LLM_MODEL,
        instructions=system_prompt,
        input=user_prompt
    )

    return response.output_text


def moderate_text(text):

    response = client.moderations.create(
        model=MODERATION_MODEL,
        input=text
    )

    return response.results[0].flagged