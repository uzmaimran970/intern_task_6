"use client";

import { useCallback, useState } from "react";
import { Header } from "@/components/Header";
import { ResultsPanel } from "@/components/ResultsPanel";
import { UploadZone } from "@/components/UploadZone";
import type { AnalysisResult } from "@/lib/types";

const SAMPLE_RESUME = `FAIZA FAISAL
AI Engineer | Agentic AI & Multi-Agent Systems Specialist | Full Stack Developer
Karachi, Pakistan | +92 335 2276668 | faizafaysalgenda@gmail.com
LinkedIn Profile | GitHub Portfolio
Innovative AI Engineer specializing in Agentic AI and Multi-Agent Systems. Expert in building autonomous
workflows, intelligent task routing, and scalable web applications using Next.js and FastAPI. Focused on high
impact AI automation and production-ready systems. 

TECHNICAL SKILLS
Agentic AI: Multi-Agent Systems, RAG, Prompt Engineering, OpenAI/Claude SDKs, MCP Servers, Tool Calling
Frontend: React.js, Next.js, TypeScript, Tailwind CSS, ShadCN UI, Responsive Web Design
Backend: FastAPI (Python), REST APIs, Microservices, JWT/OAuth, Kafka, SQL/NoSQL Databases
DevOps & Tools: Docker, Kubernetes, Firebase, Git/GitHub, CI/CD, API Documentation (Docusaurus)

FEATURED PROJECTS
Agentic AI Multi-Agent System (MAS)
- Designed autonomous architecture with "AI Employees" for complex business automation.
- Implemented intelligent task routing that dynamically assigns agents based on user intent.
- Developed real-time interaction modules using streaming and tool-calling capabilities.

RAG-Powered Chatbot Platform
- Built a full-stack conversational platform using Retrieval-Augmented Generation for context awareness.
- Optimized data retrieval pipelines with FastAPI and integrated advanced LLM orchestration.

PROFESSIONAL EXPERIENCE
AI & Web Developer (Independent / Freelance)
- Architected and deployed high-performance AI web apps and autonomous workflow agents.
- Consulted on business automation using Agentic AI to replace repetitive manual tasks.
- Developed custom MCP servers to bridge LLMs with proprietary data and external APIs.

EDUCATION
Governor Sindh Initiative for AI & Computing (GIAIC)
Specialization in AI Engineering, Agentic AI, and Full Stack Development (2024 – Present)

CORE COMPETENCIES
- AI Architecture: Designing robust multi-agent systems and scalable cloud-native apps.
- Problem Solving: Expertise in system design and microservices orchestration.
- Agile: Fast-paced development with clean, documented code.
- Languages: English (Professional), Urdu (Native).`;

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [showJD, setShowJD] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyze = useCallback(async () => {
    if (!file && !isSample) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const formData = new FormData();
      if (isSample) {
        formData.append("text", SAMPLE_RESUME);
      } else if (file) {
        formData.append("file", file);
      }
      if (jobDescription.trim()) {
        formData.append("jobDescription", jobDescription.trim());
      }
      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Analysis failed");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [file, isSample, jobDescription]);

  const downloadReport = useCallback(() => {
    if (!result) return;
    const report = {
      fileName: isSample ? "sample-resume.pdf" : (file?.name ?? "resume.pdf"),
      analyzedAt: new Date().toISOString(),
      ...result,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume-analysis-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [result, file, isSample]);

  const reset = useCallback(() => {
    setFile(null);
    setIsSample(false);
    setJobDescription("");
    setResult(null);
    setError(null);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.5s ease-out both; }
        .feature-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
        .analyze-btn:hover:not(:disabled) { background: #1d4ed8 !important; box-shadow: 0 4px 16px rgba(37,99,235,0.35); }
        .analyze-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>

      {/* Top Nav */}
      <nav style={{
        background: "#fff", borderBottom: "1px solid #e2e8f0",
        padding: "0 2rem", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "8px",
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: "700", color: "#0f172a", fontSize: "0.95rem", lineHeight: 1 }}>ResumeAI</div>
            <div style={{ fontSize: "0.68rem", color: "#94a3b8", lineHeight: 1, marginTop: "2px" }}>AI Resume Analyzer</div>
          </div>
        </div>
        <span style={{
          fontSize: "0.75rem", fontWeight: "600", color: "#2563eb",
          background: "#eff6ff", border: "1px solid #bfdbfe",
          padding: "0.3rem 0.85rem", borderRadius: "999px"
        }}>
          Internship Project
        </span>
      </nav>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(180deg, #fff 0%, #f8fafc 100%)",
        borderBottom: "1px solid #e2e8f0",
        padding: "4rem 1.5rem 3.5rem",
        textAlign: "center"
      }}>
        <div className="fade-up" style={{ animationDelay: "0s" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            padding: "0.35rem 1rem", borderRadius: "999px",
            background: "#eff6ff", border: "1px solid #bfdbfe",
            fontSize: "0.72rem", fontWeight: "600", color: "#2563eb",
            letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "1.25rem"
          }}>
            <span style={{ width: "6px", height: "6px", background: "#2563eb", borderRadius: "50%", display: "inline-block" }} />
            AI-Powered Analysis
          </span>
        </div>

        <h1 className="fade-up" style={{
          animationDelay: "0.1s",
          fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: "800",
          color: "#0f172a", lineHeight: "1.15", marginBottom: "1rem",
          letterSpacing: "-0.03em"
        }}>
          Get instant feedback<br />
          <span style={{ color: "#2563eb" }}>on your resume</span>
        </h1>

        <p className="fade-up" style={{
          animationDelay: "0.2s",
          maxWidth: "480px", margin: "0 auto 2rem",
          color: "#64748b", fontSize: "1rem", lineHeight: "1.7"
        }}>
          Upload your PDF resume and receive an AI-generated score, detailed analysis,
          and actionable suggestions — in seconds.
        </p>

        {/* Stats */}
        <div className="fade-up" style={{
          animationDelay: "0.3s",
          display: "flex", justifyContent: "center", gap: "3rem",
          flexWrap: "wrap"
        }}>
          {[["Gemini 1.5", "AI Engine"], ["PDF Parsing", "Built-in"], ["< 10s", "Results"]].map(([val, lbl]) => (
            <div key={lbl}>
              <div style={{ fontWeight: "700", color: "#0f172a", fontSize: "1rem" }}>{val}</div>
              <div style={{ color: "#94a3b8", fontSize: "0.75rem", marginTop: "2px" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main style={{ maxWidth: "600px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>
        {!result ? (
          <>
            <div className="fade-up" style={{ animationDelay: "0.4s" }}>

              {/* Upload Card */}
              <div style={{
                background: "#fff", borderRadius: "16px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                padding: "1.75rem", marginBottom: "1rem"
              }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: "700", color: "#0f172a", marginBottom: "1.25rem" }}>
                  Upload Resume
                </h2>

                {isSample ? (
                  <div style={{
                    borderRadius: "10px", padding: "1rem",
                    border: "1px solid #bbf7d0", background: "#f0fdf4"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span style={{ color: "#16a34a", fontSize: "0.82rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "5px" }}>
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Sample Resume Loaded
                      </span>
                      <button onClick={() => setIsSample(false)} style={{
                        background: "none", border: "none", color: "#6b7280",
                        fontSize: "0.75rem", cursor: "pointer", textDecoration: "underline"
                      }}>Remove</button>
                    </div>
                    <p style={{ fontSize: "0.75rem", color: "#4b5563", lineHeight: "1.5" }}>
                      Faiza Faisal — AI Engineer resume loaded and ready to analyze.
                    </p>
                  </div>
                ) : (
                  <>
                    <UploadZone
                      onFileSelect={(f) => { setFile(f); setIsSample(false); }}
                      disabled={loading}
                      fileName={file?.name ?? null}
                    />
                    <div style={{ textAlign: "center", marginTop: "0.85rem" }}>
                      <button type="button" onClick={() => { setIsSample(true); setFile(null); }} style={{
                        background: "none", border: "none", cursor: "pointer",
                        color: "#2563eb", fontSize: "0.82rem", fontWeight: "500"
                      }}>
                        Use a sample resume instead →
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Job Description Card */}
              <div style={{
                background: "#fff", borderRadius: "16px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                marginBottom: "1rem", overflow: "hidden"
              }}>
                <button type="button" onClick={() => setShowJD(!showJD)} style={{
                  width: "100%", display: "flex", alignItems: "center",
                  justifyContent: "space-between", padding: "1.1rem 1.75rem",
                  background: "none", border: "none", cursor: "pointer"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="#64748b" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span style={{ fontSize: "0.88rem", fontWeight: "600", color: "#334155" }}>
                      Job Description Matching
                    </span>
                    <span style={{
                      fontSize: "0.65rem", fontWeight: "600", color: "#0369a1",
                      background: "#e0f2fe", padding: "2px 7px", borderRadius: "999px"
                    }}>Optional</span>
                  </div>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="2"
                    style={{ transform: showJD ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showJD && (
                  <div style={{ padding: "0 1.75rem 1.25rem" }}>
                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Paste the job description here to calculate your compatibility score..."
                      style={{
                        width: "100%", height: "130px", borderRadius: "10px",
                        border: "1px solid #cbd5e1", background: "#f8fafc",
                        padding: "0.85rem", color: "#0f172a", fontSize: "0.85rem",
                        resize: "vertical", outline: "none", fontFamily: "inherit",
                        boxSizing: "border-box", lineHeight: "1.6"
                      }}
                      onFocus={e => (e.target.style.borderColor = "#93c5fd")}
                      onBlur={e => (e.target.style.borderColor = "#cbd5e1")}
                    />
                  </div>
                )}
              </div>

              {/* Error */}
              {error && (
                <div style={{
                  borderRadius: "10px", padding: "0.85rem 1rem", marginBottom: "1rem",
                  border: "1px solid #fecaca", background: "#fef2f2",
                  color: "#dc2626", fontSize: "0.84rem", display: "flex", alignItems: "center", gap: "8px"
                }}>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}

              {/* Analyze Button */}
              <button
                type="button"
                onClick={analyze}
                disabled={(!file && !isSample) || loading}
                className="analyze-btn"
                style={{
                  width: "100%", padding: "1rem 1.5rem",
                  borderRadius: "12px", border: "none",
                  background: "#2563eb", color: "#fff",
                  fontWeight: "700", fontSize: "0.95rem",
                  cursor: "pointer", transition: "all 0.2s ease",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"
                }}
              >
                {loading ? (
                  <>
                    <svg style={{ width: "18px", height: "18px", animation: "spin 0.8s linear infinite" }} viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.2 }} />
                      <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Analyzing your resume…
                  </>
                ) : (
                  <>
                    <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Analyze Resume
                  </>
                )}
              </button>
            </div>

            {/* Features */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0.75rem", marginTop: "2rem"
            }}>
              {[
                { icon: "📄", title: "PDF Upload", desc: "Drag & drop" },
                { icon: "⚡", title: "Fast Parse", desc: "Text extraction" },
                { icon: "🤖", title: "AI Score", desc: "Gemini-powered" },
              ].map((item) => (
                <div key={item.title} className="feature-card" style={{
                  background: "#fff", borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  padding: "1.1rem 0.75rem", textAlign: "center",
                  transition: "all 0.2s ease",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
                }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.4rem" }}>{item.icon}</div>
                  <p style={{ fontWeight: "700", color: "#0f172a", fontSize: "0.8rem", marginBottom: "2px" }}>{item.title}</p>
                  <p style={{ fontSize: "0.7rem", color: "#94a3b8" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <ResultsPanel
            result={result}
            fileName={isSample ? "sample-resume.pdf" : (file?.name ?? "resume.pdf")}
            onDownload={downloadReport}
            onReset={reset}
          />
        )}
      </main>

      <footer style={{
        borderTop: "1px solid #e2e8f0", padding: "1.5rem",
        textAlign: "center", fontSize: "0.75rem", color: "#94a3b8"
      }}>
        ResumeAI · AI Resume Analyzer · Internship Project · {new Date().getFullYear()}
      </footer>
    </div>
  );
}