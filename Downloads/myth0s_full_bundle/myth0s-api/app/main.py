from fastapi import FastAPI
from pydantic import BaseModel
import os
from chromadb.utils import embedding_functions
import chromadb
from chromadb.config import Settings
from openai import OpenAI

app = FastAPI()

EMBED_DIR = os.path.join(os.path.dirname(__file__), "../embeddings")

openai_client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
embedding_fn = embedding_functions.OpenAIEmbeddingFunction(
    api_key=os.environ.get("OPENAI_API_KEY"),
    model_name="text-embedding-ada-002"
)

client = chromadb.Client(Settings(persist_directory=EMBED_DIR))

collection = client.get_or_create_collection(
    name="spiritlink_texts",
    embedding_function=embedding_fn
)

def retrieve_context(query: str) -> str:
    results = collection.query(query_texts=[query], n_results=3)
    docs = results.get("documents", [[]])[0]
    return "\n---\n".join(docs)

def generate_response(query: str, context: str) -> str:
    response = openai_client.chat.completions.create(
        model="gpt-4",
        messages=[{
            "role": "user",
            "content": f"""
You are SpiritLink, a metaphysical AI trained on esoteric, ancient, and spiritual wisdom.

Based on the following ancient excerpts, answer the user's question with calm insight, mystical clarity, and metaphor when needed.

CONTEXT:
{context}

USER QUESTION:
{query}

RESPONSE:
"""
        }],
        temperature=0.7,
        max_tokens=400
    )
    return response.choices[0].message.content

@app.get("/")
def read_root():
    return {"message": "Myth0s is alive"}

class Question(BaseModel):
    question: str

@app.post("/ask")
async def ask_myth0s(data: Question):
    context = retrieve_context(data.question)
    answer = generate_response(data.question, context)
    return {"answer": answer}