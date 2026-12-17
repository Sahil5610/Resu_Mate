import { useState } from "react";
import { UploadCloud, FileText, X } from "lucide-react";

function ResumeUpload() {

  // State variables
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
const [resumeData, setResumeData] = useState(null);
  // Handle file selection
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    setError("");
    setSuccess("");
    setFile(null);

    // Validate file type
    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    // Validate file size
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must not exceed 5 MB.");
      return;
    }

    setFile(selectedFile);
  };

  // Handle resume upload
  const handleUpload = async () => {

    if (!file) {
      setError("Please select a resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Step 1: Create a container
      const formData = new FormData();

      // Step 2: Add resume to container
      formData.append("file", file);

      // Step 3: Send resume to backend
      const response = await fetch(
        "http://127.0.0.1:8000/upload-resume",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

if (!response.ok) {
  throw new Error(
    typeof data.detail === "string"
      ? data.detail
      : "Resume upload failed."
  );
}

setSuccess(data.message);
setResumeData(data);

    } catch (error) {
  setError(error.message);
}   finally {
      setLoading(false);
    }
  };

  // Remove selected file
 const handleRemove = () => {
  setFile(null);
  setError("");
  setSuccess("");
  setResumeData(null);
};

  return (
    <div className="w-full">

      {/* Heading */}
      <h2 className="mb-4 text-lg font-semibold text-gray-800">
        Upload Resume
      </h2>

      {/* Upload Area */}
      {!file && (
        <label
          htmlFor="resume-upload"
          className="flex cursor-pointer flex-col items-center
          justify-center rounded-xl border-2 border-dashed
          border-indigo-300 bg-indigo-50 p-8
          transition hover:border-indigo-500 hover:bg-indigo-100"
        >

          <UploadCloud
            size={40}
            className="mb-3 text-indigo-600"
          />

          <p className="font-medium text-gray-700">
            Click to upload your resume
          </p>

          <p className="mt-2 text-sm text-gray-500">
            PDF only (Max 5 MB)
          </p>

          <input
            id="resume-upload"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="sr-only"
          />

        </label>
      )}

      {/* Selected File */}
      {file && (
        <div
          className="flex items-center justify-between
          rounded-xl border border-green-200
          bg-green-50 p-4"
        >

          <div className="flex min-w-0 items-center gap-3">

            <FileText
              size={32}
              className="shrink-0 text-green-600"
            />

            <div className="min-w-0">

              <p className="truncate font-medium text-gray-800">
                {file.name}
              </p>

              <p className="text-sm text-gray-500">
                {(file.size / 1024).toFixed(2)} KB
              </p>

            </div>

          </div>

          {/* Remove Button */}
          <button
            type="button"
            onClick={handleRemove}
            disabled={loading}
            aria-label="Remove resume"
            className="cursor-pointer text-gray-500
            transition hover:text-red-500"
          >
            <X size={20} />
          </button>

        </div>
      )}

      {/* Upload Button */}
      {file && (
        <button
          type="button"
          onClick={handleUpload}
          disabled={loading}
          className="mt-4 w-full cursor-pointer rounded-xl
          bg-indigo-600 py-3 font-semibold text-white
          transition hover:bg-indigo-700
          disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Resume"}
        </button>
      )}

      {/* Error Message */}
      {error && (
        <p className="mt-3 text-sm text-red-500">
          {error}
        </p>
      )}

      {/* Success Message */}
      {success && (
        <p className="mt-3 text-sm font-medium text-green-600">
          {success}
        </p>
      )}
        {/* Extracted Resume Information */}
{resumeData && (
  <div className="mt-6 border-t border-gray-200 pt-6">

    <h2 className="mb-4 text-lg font-semibold text-gray-800">
      Resume Overview
    </h2>

    {/* Resume Statistics */}
    <div className="mb-5 grid grid-cols-2 gap-4">

      {/* Word Count */}
      <div className="rounded-xl bg-indigo-50 p-4 text-center">
        <p className="text-2xl font-bold text-indigo-600">
          {resumeData.word_count}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Words
        </p>
      </div>

      {/* Character Count */}
      <div className="rounded-xl bg-purple-50 p-4 text-center">
        <p className="text-2xl font-bold text-purple-600">
          {resumeData.character_count}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Characters
        </p>
      </div>

    </div>

    {/* Extracted Text */}
    <h3 className="mb-3 font-semibold text-gray-800">
      Extracted Resume Text
    </h3>

    <div
      className="max-h-80 overflow-y-auto rounded-xl
      border border-gray-200 bg-gray-50 p-4"
    >
      <p
        className="whitespace-pre-wrap break-words
        text-sm leading-6 text-gray-700"
      >
        {resumeData.extracted_text}
      </p>
    </div>

  </div>
)}
    </div>
  );
}

export default ResumeUpload;