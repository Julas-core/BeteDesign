"use client";

import { ROOM_STYLES, RoomStyleId } from "@bete/shared";
import Image from "next/image";
import { ChangeEvent, useEffect, useState, useTransition } from "react";

import { publicEnv } from "../lib/env";
import { MockRedesignResult, buildMockRedesignResult } from "../lib/mock-redesign";

type LocalUpload = {
  id: string;
  file: File;
  previewUrl: string;
};

const exportFormats = [
  {
    id: "png",
    label: "PNG",
    note: "Primary MVP export"
  },
  {
    id: "pdf",
    label: "PDF",
    note: "Planned enhancement"
  }
] as const;

export default function HomePage() {
  const [uploads, setUploads] = useState<LocalUpload[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<RoomStyleId>("minimal");
  const [customPrompt, setCustomPrompt] = useState("");
  const [exportFormat, setExportFormat] = useState<"png" | "pdf">("png");
  const [result, setResult] = useState<MockRedesignResult | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [, startTransition] = useTransition();
  const selectedStyleMeta = ROOM_STYLES.find((style) => style.id === selectedStyle);

  useEffect(() => {
    return () => {
      uploads.forEach((upload) => URL.revokeObjectURL(upload.previewUrl));
    };
  }, [uploads]);

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(event.target.files ?? []);

    if (incoming.length === 0) {
      return;
    }

    const invalid = incoming.find(
      (file) => file.type !== "image/jpeg" && file.type !== "image/png"
    );

    if (invalid) {
      setErrorMessage("Only JPG and PNG room images are supported in this starter.");
      return;
    }

    setErrorMessage("");
    setResult(null);

    const limited = incoming.slice(0, 4).map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file)
    }));

    setUploads((current) => {
      current.forEach((upload) => URL.revokeObjectURL(upload.previewUrl));
      return limited;
    });
  }

  function handleGenerate() {
    if (uploads.length === 0) {
      setErrorMessage("Upload at least one room image before generating a redesign.");
      return;
    }

    setErrorMessage("");
    setIsGenerating(true);

    window.setTimeout(() => {
      const nextResult = buildMockRedesignResult({
        style: selectedStyle,
        fileCount: uploads.length,
        customPrompt
      });

      startTransition(() => {
        setResult(nextResult);
        setIsGenerating(false);
      });
    }, 1200);
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">AI Room Redesign MVP</p>
          <h1>Start the project with the PDF plan, but aim it at real-room redesign.</h1>
          <p className="hero-text">
            This starter keeps the uploaded proposal&apos;s architecture and delivery rhythm,
            then pivots the product into a focused room redesign workflow with upload,
            analysis, generation, comparison, and export.
          </p>
        </div>
        <div className="hero-metrics">
          <div className="metric-card">
            <span className="metric-value">7</span>
            <span className="metric-label">Functional requirements tracked</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">7</span>
            <span className="metric-label">Non-functional guardrails tracked</span>
          </div>
          <div className="metric-card accent">
            <span className="metric-value">10-15s</span>
            <span className="metric-label">Target generation window</span>
          </div>
        </div>
      </section>

      <section className="studio-grid">
        <div className="panel">
          <div className="panel-header">
            <p className="eyebrow">Studio Flow</p>
            <h2>Upload, direct, generate</h2>
          </div>

          <label className="upload-zone">
            <input
              accept="image/jpeg,image/png"
              className="sr-only"
              multiple
              type="file"
              onChange={handleUpload}
            />
            <span className="upload-title">Drop room photos or click to upload</span>
            <span className="upload-note">
              JPG and PNG are enabled now. Multi-angle support is accepted at the UI layer
              so the MVP can grow into it without reworking the flow.
            </span>
          </label>

          {uploads.length > 0 ? (
            <div className="upload-list">
              {uploads.map((upload) => (
                <article className="upload-item" key={upload.id}>
                  <Image
                    alt={upload.file.name}
                    height={84}
                    src={upload.previewUrl}
                    unoptimized
                    width={84}
                  />
                  <div>
                    <h3>{upload.file.name}</h3>
                    <p>{Math.round(upload.file.size / 1024)} KB</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          <div className="panel-header compact">
            <p className="eyebrow">Style Selection</p>
            <h2>Choose the target atmosphere</h2>
          </div>

          <div className="style-grid">
            {ROOM_STYLES.map((style) => (
              <button
                className={`style-card ${selectedStyle === style.id ? "selected" : ""}`}
                key={style.id}
                type="button"
                onClick={() => setSelectedStyle(style.id)}
              >
                <span>{style.label}</span>
                <p>{style.description}</p>
              </button>
            ))}
          </div>

          <label className="text-field">
            <span>Custom prompt</span>
            <textarea
              placeholder="Optional details like color palette, lighting mood, or storage preference"
              rows={4}
              value={customPrompt}
              onChange={(event) => setCustomPrompt(event.target.value)}
            />
          </label>

          <div className="format-row">
            {exportFormats.map((format) => (
              <button
                className={`format-pill ${exportFormat === format.id ? "selected" : ""}`}
                key={format.id}
                type="button"
                onClick={() => setExportFormat(format.id)}
              >
                <strong>{format.label}</strong>
                <span>{format.note}</span>
              </button>
            ))}
          </div>

          {errorMessage ? <p className="error-banner">{errorMessage}</p> : null}

          <div className="action-row">
            <button className="primary-button" type="button" onClick={handleGenerate}>
              {isGenerating ? "Planning redesign..." : "Generate redesign plan"}
            </button>
            <p className="action-note">
              The current web scaffold runs a local mock plan so the UI can evolve before
              we wire in the real AI service. Expected API base: {publicEnv.apiBaseUrl}
            </p>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <p className="eyebrow">Live Output</p>
            <h2>Before and after framing</h2>
          </div>

          <div className="comparison-grid">
            <article className="compare-card">
              <div className="compare-heading">
                <span>Before</span>
                <p>Uploaded room reference</p>
              </div>
              {uploads[0] ? (
                <Image
                  alt="Room before redesign"
                  className="compare-image"
                  height={900}
                  src={uploads[0].previewUrl}
                  unoptimized
                  width={720}
                />
              ) : (
                <div className="empty-state">
                  Upload a room image to start the redesign story.
                </div>
              )}
            </article>

            <article className="compare-card after">
              <div className="compare-heading">
                <span>After</span>
                <p>AI redesign target</p>
              </div>
              {result ? (
                <div className="result-card">
                  <div className="result-visual" />
                  <h3>{result.headline}</h3>
                  <p>{result.narrative}</p>
                </div>
              ) : (
                <div className="empty-state">
                  Choose a style and generate a redesign plan to see the target state.
                </div>
              )}
            </article>
          </div>

          <div className="insight-strip">
            <article>
              <span className="insight-label">Selected style</span>
              <h3>{selectedStyleMeta?.label}</h3>
              <p>{selectedStyleMeta?.description}</p>
            </article>
            <article>
              <span className="insight-label">Export path</span>
              <h3>{exportFormat.toUpperCase()}</h3>
              <p>{exportFormat === "png" ? "MVP-ready export" : "Planned second-phase export"}</p>
            </article>
          </div>

          <div className="requirement-grid">
            <article className="requirement-card">
              <p className="eyebrow">Functional Coverage</p>
              <ul>
                <li>Upload room images with JPG and PNG validation</li>
                <li>Select style and optional prompt direction</li>
                <li>Model scene understanding and redesign planning</li>
                <li>Show before and after comparison framing</li>
              </ul>
            </article>

            <article className="requirement-card">
              <p className="eyebrow">Non-Functional Focus</p>
              <ul>
                <li>Simple one-path UX with no calibration step</li>
                <li>Target responsive layout across desktop and mobile</li>
                <li>Retry-friendly and cost-aware API design</li>
                <li>Scope stays 2D and avoids fake 3D promises</li>
              </ul>
            </article>
          </div>

          {result ? (
            <div className="result-details">
              <article className="detail-card">
                <p className="eyebrow">Analysis Notes</p>
                <ul>
                  {result.analysisNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-card">
                <p className="eyebrow">Object Suggestions</p>
                <ul>
                  {result.suggestions.map((suggestion) => (
                    <li key={suggestion}>{suggestion}</li>
                  ))}
                </ul>
              </article>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
