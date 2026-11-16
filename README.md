
# Resumate — AI Resume Builder Backend

## 1. Project Overview

Resumate is an AI-powered resume-building platform
designed to help users create, improve and analyze
professional resumes.

The backend is developed using Python and FastAPI.

It integrates Retrieval-Augmented Generation (RAG)
to provide context-aware resume suggestions using
a knowledge base of resume-writing guidelines.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | REST API development |
| PostgreSQL | Relational database |
| SQLAlchemy | Database ORM |
| ChromaDB | Vector database |
| LlamaIndex | Document indexing and retrieval |
| LangChain | LLM orchestration |
| Google Gemini | AI text generation |
| Hugging Face | Local embedding models |

## 3. AI Architecture

Resumate uses a RAG-based architecture.

1. Documents are loaded from the knowledge base.
2. LlamaIndex processes and chunks documents.
3. Embeddings are generated.
4. ChromaDB stores the vector representations.
5. Relevant document chunks are retrieved.
6. LangChain constructs the generation prompt.
7. Google Gemini generates the response.
8. FastAPI returns the result to the frontend.

## 4. Project Structure

```text
resumate-backend/
├── app/
│   ├── api/
│   ├── core/
│   ├── database/
│   ├── models/
│   ├── schemas/
│   ├── services/
│   └── utils/
├── knowledge_base/
├── tests/
├── docs/
├── requirements.txt
└── README.md
```

## 5. Installation

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd resumate-backend
```

### Create virtual environment

```bash
python -m venv venv
```

### Activate environment (Windows)

```powershell
venv\Scripts\Activate.ps1
```

### Install dependencies

```bash
pip install -r requirements.txt
```

## 6. Environment Variables

The application uses a `.env` file for
configuration and API credentials.

Never commit secrets or API keys to GitHub.

## 7. Development Status

- [x] Initial project structure
- [x] Dependency planning
- [x] Initial documentation
- [ ] FastAPI application
- [ ] PostgreSQL integration
- [ ] ChromaDB integration
- [ ] LlamaIndex document retrieval
- [ ] LangChain integration
- [ ] Gemini integration
- [ ] RAG pipeline
- [ ] Resume AI APIs
- [ ] Authentication
- [ ] Testing
- [ ] Frontend integration

## 8. API Documentation

Interactive API documentation will be available
through FastAPI Swagger UI at:

http://127.0.0.1:8000/docs
