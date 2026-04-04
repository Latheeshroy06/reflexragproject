import os
from langchain_community.document_loaders import PyPDFLoader, TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage

# Global vectorstore
vectorstore = None

def build_vectorstore():
    global vectorstore
    print("📂 Loading documents...")

    docs = []
    folder_path = "./documents"

    if not os.path.exists(folder_path):
        raise Exception("❌ documents folder not found")

    for file in os.listdir(folder_path):
        file_path = os.path.join(folder_path, file)
        print(f"➡️ Found file: {file}")

        try:
            if file.endswith(".pdf"):
                loader = PyPDFLoader(file_path)
                docs.extend(loader.load())
                print(f"✅ Loaded PDF")
            elif file.endswith(".txt"):
                loader = TextLoader(file_path)
                docs.extend(loader.load())
                print(f"✅ Loaded TXT")
            else:
                print(f"⚠️ Skipping: {file}")
        except Exception as e:
            print(f"❌ ERROR loading {file}: {e}")

    if not docs:
        raise Exception("❌ No documents loaded")

    print(f"📄 Total pages: {len(docs)}")

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100
    )
    chunks = splitter.split_documents(docs)
    print(f"✂️ Created {len(chunks)} chunks")

    print("🧠 Creating embeddings...")
    embeddings = HuggingFaceEmbeddings()

    # Session-based vectorstore (no persist)
    vectorstore = Chroma.from_documents(chunks, embedding=embeddings)
    print("✅ Vectorstore built successfully!")


def get_rag_answer(query: str, history: list = []):
    global vectorstore

    if vectorstore is None:
        return "⚠️ Please upload and process documents first."

    # Get relevant chunks
    retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
    docs = retriever.get_relevant_documents(query)

    if not docs:
        return "❌ No relevant documents found."

    # Build context
    context = "\n\n".join([doc.page_content for doc in docs])

    # Build conversation history
    history_text = ""
    for q, a in history[-4:]:
        history_text += f"User: {q}\nAssistant: {a}\n"

    # Final prompt
    prompt = f"""You are a helpful assistant. Answer using the context below.

Conversation History:
{history_text}

Context from Documents:
{context}

Question: {query}

Answer:"""

    # Groq LLM
    llm = ChatGroq(
        model="llama3-8b-8192",
        api_key=os.getenv("GROQ_API_KEY"),
        temperature=0.3,
    )

    response = llm.invoke([HumanMessage(content=prompt)])
    return response.content