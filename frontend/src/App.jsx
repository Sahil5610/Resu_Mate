import { useEffect, useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import {
  BriefcaseBusiness,
  CheckCircle,
  XCircle,
  LoaderCircle,
} from "lucide-react";

const healthUrl = "http://127.0.0.1:8000/health";

export default function App() {
  const [status, setStatus] = useState("checking");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status !== "checking") return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    let active = true;

    async function checkHealth() {
      try {
        const response = await fetch(healthUrl, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Health check failed");
        }

        const data = await response.json();

        if (data.status !== "ok" || typeof data.message !== "string") {
          throw new Error("Unexpected health response");
        }

        if (active) {
          setMessage(data.message);
          setStatus("connected");
        }
      } catch {
        if (active) {
          setStatus("error");
        }
      } finally {
        clearTimeout(timeout);
      }
    }

    checkHealth();

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [status]);

  return (
    <main className="grid min-h-screen place-items-center bg-indigo-50 p-5">
      <section className="w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-8 shadow-lg shadow-indigo-100">

        {/* Application Header */}
        <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight">
          <BriefcaseBusiness
            className="text-indigo-600"
            size={32}
          />
          ResuMate
        </h1>

        <p className="mt-3 text-slate-600">
          Your career assistant for internships and placements.
        </p>

        {/* Backend Connection */}
        <h2 className="mt-8 text-sm font-semibold">
          Backend connection
        </h2>

        <div
          role="status"
          className="mt-3 flex items-center gap-2 text-sm"
        >
          {/* Loading State */}
          {status === "checking" && (
            <>
              <LoaderCircle className="animate-spin text-indigo-600" />
              Checking connection…
            </>
          )}

          {/* Success State */}
          {status === "connected" && (
            <>
              <CheckCircle className="text-emerald-600" />
              {message}
            </>
          )}

          {/* Error State */}
          {status === "error" && (
            <>
              <XCircle className="shrink-0 text-red-600" />
              Connection failed. Check that FastAPI is running
              on port 8000.
            </>
          )}
        </div>

        {/* Retry Button */}
        <button
          className="mt-6 w-full cursor-pointer rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
          disabled={status === "checking"}
          onClick={() => setStatus("checking")}
        >
          {status === "error" ? "Retry" : "Check again"}
        </button>
         <div className="mt-8 border-t border-gray-200 pt-6">
  <ResumeUpload />
</div>
      </section>
    </main>
  );
}