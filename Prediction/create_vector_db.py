import os
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings
import google.generativeai as genai
from langchain_community.vectorstores import FAISS
from dotenv import load_dotenv

load_dotenv()
API_KEY = os.environ.get("GOOGLE_API_KEY")
genai.configure(api_key = API_KEY)

def get_text_from_file():
    file_path = os.path.join(os.path.dirname(__file__), "datasets", "docs", "Job_Roles.txt")
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def get_text_chunks(text):
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=10000, chunk_overlap=1000)
    chunks = text_splitter.split_text(text)
    return chunks

def get_vector_store(text_chunks):
    embeddings = GoogleGenerativeAIEmbeddings(model="models/text-embedding-004")
    vector_store = FAISS.from_texts(text_chunks, embedding=embeddings)
    vector_store.save_local("vector_db")

text = get_text_from_file()
chunks = get_text_chunks(text)
get_vector_store(chunks)
print("Vector database updated successfully!")
