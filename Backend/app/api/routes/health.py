
from fastapi import APIRouter

router = APIRouter(
    tags=["Health"]
)


@router.get("/health")
async def health_check():
    """
    Check whether the Resumate backend is running.
    """

    return {
        "status": "success",
        "message": "Resumate backend is running!",
        "application": "Resumate AI Backend",
        "version": "1.0.0"
    }
