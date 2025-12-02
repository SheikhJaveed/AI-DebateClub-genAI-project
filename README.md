# 🧠 AI Debate Club: Multi-Agent RAG Platform

> **A fully generative AI platform where autonomous agents debate topics using Retrieval Augmented Generation (RAG), supervised by an AI Judge.**

![Project Status](https://img.shields.io/badge/Status-Active-green)
![Tech Stack](https://img.shields.io/badge/Stack-FastAPI%20|%20React%20|%20LangChain-blue)
![AI Model](https://img.shields.io/badge/AI-Gemini%20Pro%20+%20HuggingFace-orange)

## 📖 Overview

**AI Debate Club** is a next-generation GenAI application that simulates a structured debate between two AI agents ("Pro" and "Con"). Unlike standard chatbots, this system uses **Multi-Agent Orchestration** to maintain distinct personalities and **RAG (Retrieval Augmented Generation)** to ground arguments in real-world facts from the IBM Debater dataset.

A third agent acts as a **Judge**, scoring the round based on logic and evidence, while a **Moderator** manages the state of the debate.

---

## ✨ Key Features

*   **🤖 Multi-Agent System:** Four distinct agents (Pro, Con, Moderator, Judge) interacting autonomously.
*   **📚 RAG (Retrieval Augmented Generation):** Arguments are backed by a vector database of ~1.5 million real claims (IBM Dataset).
*   **⚖️ AI Judge & Scoring:** Real-time evaluation of logic, persuasiveness, and factual accuracy with a visual scoreboard.
*   **🗣️ Text-to-Speech (TTS):** Dynamic voice synthesis for each debater using the Web Speech API.
*   **⚡ Local Embeddings:** Uses HuggingFace `all-MiniLM-L6-v2` locally to avoid API rate limits and ensure speed.
*   **🎨 Interactive UI:** Modern React + Vite frontend with animated chat bubbles and live state management.

---

## 🛠️ Tech Stack

### Backend
*   **Language:** Python 3.10+
*   **Framework:** FastAPI
*   **Orchestration:** LangChain (Agents & Chains)
*   **LLM:** Google Gemini Pro (`gemini-pro`)
*   **Vector Database:** ChromaDB
*   **Embeddings:** HuggingFace (`sentence-transformers`)

### Frontend
*   **Framework:** React (Vite)
*   **Styling:** Tailwind CSS
*   **HTTP Client:** Axios
*   **Icons:** Lucide React

---

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ai-debate-club.git
cd ai-debate-club
```

## 2. Backend Setup

### 📦 Step 1: Environment Setup
Navigate to the backend folder and set up the virtual environment.

```bash
cd backend
python -m venv venv

# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
🔑 Step 2: Configure Environment Variables
Create a .env file inside the backend/ folder:
```

GOOGLE_API_KEY=your_google_gemini_api_key_here
📂 Step 3: Dataset Setup (Crucial)
Download the IBM Debater® – Claim Sentences Search dataset from Kaggle.

Locate the file q_mc_train.csv (or similar main dataset).

Rename it to:

Copy code
debate_data.csv
Place it at:

bash
Copy code
backend/data/debate_data.csv
🧠 Step 4: Ingest Data (Build the Brain)
Run this script once to process the dataset and create the Vector DB.

bash
Copy code
python rag_engine.py
You should see:

powershell
Copy code
✅ Data Ingested Successfully!
▶️ Step 5: Start Backend Server
Start the FastAPI backend:

bash
Copy code
python main.py
Backend runs at:

arduino
Copy code
http://localhost:8000
3. Frontend Setup
Open a new terminal window:

bash
Copy code
cd frontend
npm install
npm run dev
Frontend runs at:

arduino
Copy code
http://localhost:5173
🎮 How to Use the System
Open: http://localhost:5173

Enter a topic. Example:
“Should violent video games be banned?”

Click Start Debate.

Moderator introduces the round.

Click Next Turn to progress:

Debater A (Pro) — Male, serious tone

Debater B (Con) — Female, energetic tone

Judge evaluates and updates scoreboard

After 3 rounds → Final Verdict is shown.

🏗️ System Architecture
mermaid
Copy code
graph TD
    User[User Input] --> Frontend[React UI]
    Frontend -->|API Call| FastAPI[Backend Server]
    FastAPI --> Manager[Debate Manager (State Machine)]
    
    Manager -->|Topic| Retriever[RAG Retriever]
    Retriever -->|Query| VectorDB[(ChromaDB)]
    VectorDB -->|Facts/Claims| Retriever
    
    Manager -->|Context + History| Agent[LangChain Agent]
    Agent -->|Prompt| LLM[Gemini Pro]
    LLM -->|Response| Agent
    
    Agent --> Manager
    Manager --> Frontend
🌟 Why This Project Is Unique (Add to Report/Resume)
✔ Beyond Basic Chatbots
Implements Agentic Workflows — multiple personas (Pro, Con, Moderator, Judge).

✔ Self-Evaluation (Judge Agent)
The system critiques itself → introduces AI feedback & scoring.

✔ Hybrid RAG
Uses:

Gemini Pro for reasoning

IBM Debater dataset for factual grounding

→ Greatly reduces hallucination.

✔ State Machine Controlled Debate
Deterministic flow + non-deterministic LLM → stable debate structure.

🔮 Future Roadmap
Human-in-the-Loop Debate: User replaces one AI debater

PDF Upload: AI debates based on uploaded documents

AI Video Avatars: Realistic debater avatars using text-to-video models

