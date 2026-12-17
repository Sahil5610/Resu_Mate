import pymupdf


def extract_text_from_pdf(file_bytes: bytes) -> str:

    extracted_text = ""

    with pymupdf.open(
        stream=file_bytes,
        filetype="pdf"
    ) as document:

        for page in document:
            text = page.get_text()

            extracted_text += text + "\n"

    return extracted_text.strip()