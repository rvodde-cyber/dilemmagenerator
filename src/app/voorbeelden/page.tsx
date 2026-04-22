"use client";

import Link from "next/link";
import { useState } from "react";

type UploadResponse = {
  ok?: boolean;
  count?: number;
  message?: string;
  error?: string;
};

const SAMPLE_JSON = `[
  {
    "input": "Drie zinnen met het dilemma...",
    "story": "Een voorbeeldverhaal van ongeveer 150 woorden..."
  },
  {
    "input": "Nog een dilemma in drie zinnen...",
    "story": "Nog een voorbeeldverhaal..."
  }
]`;

export default function VoorbeeldenPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [error, setError] = useState<string>("");

  async function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return;

    setError("");
    setResult("");
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.set("file", file);

      const response = await fetch("/api/examples", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as UploadResponse;
      if (!response.ok) {
        throw new Error(data.error ?? "Upload mislukt.");
      }

      setResult(data.message ?? `Upload geslaagd: ${data.count} kaarten.`);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Upload mislukt. Probeer opnieuw.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900">
          Upload voorbeeldkaarten
        </h1>
        <Link
          href="/"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
        >
          Terug naar generator
        </Link>
      </div>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm leading-7 text-slate-600">
          Upload 1 JSON-bestand met meerdere kaarten. De eerste kaart wordt
          automatisch de cover op de landingspagina.
        </p>
        <form onSubmit={handleUpload} className="space-y-4">
          <input
            type="file"
            accept=".json,application/json"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            className="block w-full rounded-xl border border-slate-200 p-3 text-sm"
            required
          />
          <button
            type="submit"
            disabled={isUploading || !file}
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isUploading ? "Uploaden..." : "Upload kaarten"}
          </button>
        </form>
        {result ? <p className="text-sm text-emerald-700">{result}</p> : null}
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </section>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
          JSON formaat
        </h2>
        <pre className="overflow-x-auto rounded-xl bg-slate-50 p-4 text-xs text-slate-700">
          {SAMPLE_JSON}
        </pre>
      </section>
    </main>
  );
}
