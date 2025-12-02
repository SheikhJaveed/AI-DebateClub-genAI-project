import os
import pandas as pd
from langchain_community.document_loaders import DataFrameLoader
# 👇 CHANGED: Using Local Embeddings instead of Google API
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from dotenv import load_dotenv

load_dotenv()

DB_DIR = "./vector_store"
DATASET_PATH = "./data/debate_data.csv" 

def get_embeddings():
    # 👇 CHANGED: This runs locally on your CPU. No API Key needed. No Rate Limits.
    print("Loading local embedding model (all-MiniLM-L6-v2)...")
    return HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

def ingest_data():
    if not os.path.exists(DATASET_PATH):
        print(f"⚠️ File {DATASET_PATH} not found!")
        return

    print(f"Loading {DATASET_PATH}...")
    try:
        df = pd.read_csv(DATASET_PATH)
    except Exception as e:
        print(f"Error reading CSV: {e}")
        return

    # Column Detection
    topic_col = next((c for c in df.columns if c.lower() in ['topic', 'concept', 'query', 'motion']), df.columns[0])
    claim_col = next((c for c in df.columns if c.lower() in ['sentence', 'claim', 'text', 'candidate']), df.columns[1])
    
    print(f"Using Topic: '{topic_col}' | Claim: '{claim_col}'")
    df = df.dropna(subset=[topic_col, claim_col])

    documents = []
    
    # 👇 NOTE: We are still limiting to 2000 for speed, but you can increase this now!
    print("Processing documents...")
    for _, row in df.head(2000).iterrows():
        content = f"Topic: {row[topic_col]}\nArgument: {row[claim_col]}"
        metadata = {"topic": row[topic_col]}
        documents.append(Document(page_content=content, metadata=metadata))

    print(f"Splitting {len(documents)} documents...")
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    splits = text_splitter.split_documents(documents)

    print("Embedding into Vector Store (ChromaDB)...")
    
    # Generate embeddings
    vectorstore = Chroma.from_documents(
        documents=splits, 
        embedding=get_embeddings(), 
        persist_directory=DB_DIR
    )
    print("✅ Data Ingested Successfully! Database is ready.")

def get_retriever():
    vectorstore = Chroma(persist_directory=DB_DIR, embedding_function=get_embeddings())
    return vectorstore.as_retriever(search_kwargs={"k": 3})

if __name__ == "__main__":
    ingest_data()