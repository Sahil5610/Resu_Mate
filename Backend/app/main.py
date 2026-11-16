
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import health


# Create FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=(
        "AI-powered resume builder backend "
        "using RAG, LlamaIndex, LangChain and Gemini."
    ),
    debug=settings.DEBUG
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register health router
app.include_router(
    health.router
)


# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Welcome to Resumate AI Backend",
        "status": "running",
        "documentation": "/docs"
    }
