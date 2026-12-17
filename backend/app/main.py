from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, UploadFile, File, HTTPException
from app.services.pdf_service import extract_text_from_pdf
from app.services.text_service import clean_text
app = FastAPI(
    title="ResuMate API",
    description="AI career assistant for internship and placement preparation",
    version="0.1.0",
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
MAX_FILE_SIZE = 5 * 1024 * 1024

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "message": "ResuMate backend is running",
    }
@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):

    # Validate file type
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=415,
            detail="Only PDF files are allowed."
        )

    # Read file contents
    contents = await file.read(MAX_FILE_SIZE + 1)

    # Validate empty file
    if not contents:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    # Validate file size
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 5 MB."
        )

    # Validate PDF signature
    if not contents.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file."
        )

    # Extract text from PDF
    try:
        extracted_text = extract_text_from_pdf(contents)

    except (ValueError, RuntimeError) as error:
        raise HTTPException(
            status_code=422,
            detail="Unable to extract text from this PDF."
        ) from error

    # Check for empty extracted text
    if not extracted_text:
        raise HTTPException(
            status_code=422,
            detail="No extractable text found. This PDF may be scanned."
        )
    # Clean extracted resume text
    cleaned_text = clean_text(extracted_text)
    if not cleaned_text:
        raise HTTPException(
            status_code=422,
            detail="No usable text found after cleaning."
    )

    # Return extracted information
    return {
        "status": "success",
        "message": "Resume text extracted successfully",
        "filename": file.filename,
        "content_type": file.content_type,
        "file_size": len(contents),
        "extracted_text": extracted_text,
        "word_count": len(extracted_text.split()),
        "character_count": len(extracted_text)
    }