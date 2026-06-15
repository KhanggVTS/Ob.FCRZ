import { useState, useRef } from "react";

const PRESETS = ["Minify", "Low", "Medium", "High", "Maximum"];
const LUA_VERSIONS = ["Lua 5.1", "Lua 5.2", "Lua 5.3", "Lua 5.4", "LuaJIT"];

function randomSeed() {
  return Math.floor(Math.random() * 9999) + 1;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<"source" | "console">("source");
  const [sourceCode, setSourceCode] = useState("");
  const [output, setOutput] = useState("");
  const [consoleLog, setConsoleLog] = useState("");
  const [preset, setPreset] = useState("Medium");
  const [seed, setSeed] = useState("1337");
  const [luaVersion, setLuaVersion] = useState("Lua 5.1");
  const [prettyPrint, setPrettyPrint] = useState(false);
  const [isObfuscating, setIsObfuscating] = useState(false);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const lineCount = sourceCode ? sourceCode.split("\n").length : 0;
  const charCount = sourceCode.length;

  function handleObfuscate() {
    if (!sourceCode.trim()) return;
    setIsObfuscating(true);
    setConsoleLog("");
    setTimeout(() => {
      const obfuscated = `-- Obfuscated with AxverOBReavel v1.2\n-- Preset: ${preset} | Seed: ${seed} | ${luaVersion}\nlocal _0x${seed}={}; ${sourceCode.replace(/\n/g, " ")}`;
      setOutput(obfuscated);
      setConsoleLog(`[AxverOBReavel] Starting obfuscation...\n[AxverOBReavel] Preset: ${preset}\n[AxverOBReavel] Seed: ${seed}\n[AxverOBReavel] Version: ${luaVersion}\n[AxverOBReavel] Done! Output: ${obfuscated.length} characters.`);
      setIsObfuscating(false);
    }, 800);
  }

  function handleRunSource() {
    setConsoleLog(`[Source] Running source code...\n> ${sourceCode.slice(0, 100)}${sourceCode.length > 100 ? "..." : ""}`);
    setActiveTab("console");
  }

  function handleRunObf() {
    if (!output) return;
    setConsoleLog(`[Obf] Running obfuscated code...\n> ${output.slice(0, 100)}...`);
    setActiveTab("console");
  }

  function handleCopy() {
    if (output) navigator.clipboard.writeText(output);
  }

  function handleDownload() {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "obfuscated.lua";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen" style={{ background: "#0d0d10", color: "#e2e2e2", fontFamily: "'Inter', sans-serif" }}>
      {/* Navbar */}
      <nav style={{ background: "#111115", borderBottom: "1px solid #222228", padding: "0 16px", height: "44px", display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginRight: "6px" }}>
          <div style={{ width: "22px", height: "22px", background: "#3b82f6", borderRadius: "5px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="1" width="5" height="5" rx="1" fill="white" />
              <rect x="7" y="1" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
              <rect x="1" y="7" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
              <rect x="7" y="7" width="5" height="5" rx="1" fill="white" />
            </svg>
          </div>
          <span style={{ fontWeight: 600, fontSize: "13px", color: "#f0f0f0" }}>AxverOBReavel</span>
          <span style={{ fontSize: "10px", color: "#888", background: "#1e1e24", border: "1px solid #333", borderRadius: "4px", padding: "1px 5px" }}>v1.2</span>
        </div>

        {/* Compare button */}
        <button style={{ fontSize: "11px", color: "#aaa", background: "transparent", border: "1px solid #333", borderRadius: "5px", padding: "3px 9px", cursor: "pointer" }}>
          Compare
        </button>

        <div style={{ flex: 1 }} />

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ fontSize: "11px", color: "#aaa", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
            <span style={{ width: "6px", height: "6px", background: "#22c55e", borderRadius: "50%", display: "inline-block" }} />
            Prometheus
          </span>
          <span style={{ fontSize: "11px", color: "#aaa", cursor: "pointer" }}>Discord</span>
        </div>
      </nav>

      {/* Main content */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "16px" }}>

        {/* Editor card */}
        <div style={{ background: "#111115", border: "1px solid #222228", borderRadius: "8px", overflow: "hidden", marginBottom: "12px" }}>
          {/* Tabs row */}
          <div style={{ display: "flex", alignItems: "center", borderBottom: "1px solid #1e1e24", padding: "0 12px", height: "38px" }}>
            <div style={{ display: "flex", gap: "2px", flex: 1 }}>
              <button
                onClick={() => setActiveTab("source")}
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  padding: "4px 12px",
                  borderRadius: "5px",
                  border: "none",
                  cursor: "pointer",
                  background: activeTab === "source" ? "#1e1e28" : "transparent",
                  color: activeTab === "source" ? "#e2e2e2" : "#888",
                  display: "flex", alignItems: "center", gap: "5px"
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 4L5 7L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 10H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Source
              </button>
              <button
                onClick={() => setActiveTab("console")}
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  padding: "4px 12px",
                  borderRadius: "5px",
                  border: "none",
                  cursor: "pointer",
                  background: activeTab === "console" ? "#1e1e28" : "transparent",
                  color: activeTab === "console" ? "#e2e2e2" : "#888",
                  display: "flex", alignItems: "center", gap: "5px"
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1" y="1" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M3 4.5L5 6L3 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M6.5 7.5H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                Console
              </button>
            </div>

            {/* Stats + upload */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "11px", color: "#555" }}>{charCount} {lineCount} | {lineCount}L</span>
              <label style={{
                fontSize: "11px",
                color: "#aaa",
                background: "#1a1a20",
                border: "1px solid #2a2a32",
                borderRadius: "5px",
                padding: "3px 8px",
                cursor: "pointer",
                display: "flex", alignItems: "center", gap: "4px"
              }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M5.5 1v6M3 4l2.5-3L8 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M1 8v1.5a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                Upload Lua
                <input type="file" accept=".lua" style={{ display: "none" }} onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => setSourceCode(ev.target?.result as string ?? "");
                    reader.readAsText(file);
                  }
                }} />
              </label>
            </div>
          </div>

          {/* Editor area */}
          {activeTab === "source" ? (
            <textarea
              value={sourceCode}
              onChange={(e) => setSourceCode(e.target.value)}
              placeholder="Paste your Lua code here..."
              style={{
                width: "100%",
                minHeight: "180px",
                background: "transparent",
                border: "none",
                outline: "none",
                resize: "vertical",
                padding: "14px",
                fontSize: "13px",
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                color: "#c9d1d9",
                boxSizing: "border-box",
                lineHeight: "1.6"
              }}
            />
          ) : (
            <pre style={{
              minHeight: "180px",
              padding: "14px",
              fontSize: "12px",
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              color: "#7ec8a4",
              margin: 0,
              overflowX: "auto",
              whiteSpace: "pre-wrap"
            }}>
              {consoleLog || "> Ready"}
            </pre>
          )}
        </div>

        {/* Settings card */}
        <div style={{ background: "#111115", border: "1px solid #222228", borderRadius: "8px", overflow: "hidden", marginBottom: "12px" }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #1e1e24", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="#f59e0b">
              <path d="M6.5 1L8 4.5H12L9 7L10 11L6.5 9L3 11L4 7L1 4.5H5L6.5 1Z" />
            </svg>
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#e2e2e2" }}>Settings</span>
          </div>

          <div style={{ padding: "14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {/* Preset */}
            <div>
              <label style={{ fontSize: "11px", color: "#777", display: "block", marginBottom: "5px" }}>Preset</label>
              <div style={{ position: "relative" }}>
                <select
                  value={preset}
                  onChange={(e) => setPreset(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#0d0d10",
                    border: "1px solid #2a2a32",
                    borderRadius: "6px",
                    color: "#e2e2e2",
                    padding: "7px 28px 7px 10px",
                    fontSize: "12px",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none"
                  }}
                >
                  {PRESETS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
                <svg style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="10" height="10" viewBox="0 0 10 10" fill="#888">
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="#888" strokeWidth="1.3" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>

            {/* Seed */}
            <div>
              <label style={{ fontSize: "11px", color: "#777", display: "block", marginBottom: "5px" }}>Seed</label>
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="number"
                  value={seed}
                  onChange={(e) => setSeed(e.target.value)}
                  style={{
                    flex: 1,
                    background: "#0d0d10",
                    border: "1px solid #2a2a32",
                    borderRadius: "6px",
                    color: "#e2e2e2",
                    padding: "7px 10px",
                    fontSize: "12px",
                    outline: "none"
                  }}
                />
                <button
                  onClick={() => setSeed(String(randomSeed()))}
                  title="Random seed"
                  style={{
                    background: "#0d0d10",
                    border: "1px solid #2a2a32",
                    borderRadius: "6px",
                    color: "#888",
                    width: "32px",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2 4.5A4.5 4.5 0 0 1 10.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    <path d="M11 8.5A4.5 4.5 0 0 1 2.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    <path d="M9 2.5L11 4.5L9 6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 10.5L2 8.5L4 6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Lua Version */}
            <div>
              <label style={{ fontSize: "11px", color: "#777", display: "block", marginBottom: "5px" }}>Lua Version</label>
              <div style={{ position: "relative" }}>
                <select
                  value={luaVersion}
                  onChange={(e) => setLuaVersion(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#0d0d10",
                    border: "1px solid #2a2a32",
                    borderRadius: "6px",
                    color: "#e2e2e2",
                    padding: "7px 28px 7px 10px",
                    fontSize: "12px",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none"
                  }}
                >
                  {LUA_VERSIONS.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
                <svg style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="10" height="10" viewBox="0 0 10 10" fill="#888">
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="#888" strokeWidth="1.3" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>

            {/* Pretty Print */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={{ fontSize: "12px", color: "#aaa" }}>Pretty Print</label>
              <button
                onClick={() => setPrettyPrint(!prettyPrint)}
                style={{
                  width: "38px", height: "21px",
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  background: prettyPrint ? "#3b82f6" : "#2a2a36",
                  position: "relative",
                  transition: "background 0.2s"
                }}
              >
                <span style={{
                  position: "absolute",
                  top: "3px",
                  left: prettyPrint ? "20px" : "3px",
                  width: "15px", height: "15px",
                  background: "white",
                  borderRadius: "50%",
                  transition: "left 0.2s"
                }} />
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ padding: "0 14px 14px", display: "flex", gap: "8px" }}>
            <button
              onClick={handleRunSource}
              style={{
                flex: 1,
                background: "#1a1a22",
                border: "1px solid #2a2a36",
                borderRadius: "6px",
                color: "#c0c0c8",
                padding: "8px",
                fontSize: "12px",
                fontWeight: 500,
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "5px"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <polygon points="3,2 10,6 3,10" fill="currentColor" />
              </svg>
              Run Source
            </button>
            <button
              onClick={handleRunObf}
              style={{
                flex: 1,
                background: "#1a1a22",
                border: "1px solid #2a2a36",
                borderRadius: "6px",
                color: "#c0c0c8",
                padding: "8px",
                fontSize: "12px",
                fontWeight: 500,
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "5px"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <polygon points="3,2 10,6 3,10" fill="currentColor" />
              </svg>
              Run Obf
            </button>
            <button
              onClick={handleObfuscate}
              disabled={isObfuscating || !sourceCode.trim()}
              style={{
                flex: 1.5,
                background: isObfuscating || !sourceCode.trim() ? "#1d3a6e" : "#2563eb",
                border: "none",
                borderRadius: "6px",
                color: "white",
                padding: "8px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: isObfuscating || !sourceCode.trim() ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "5px",
                opacity: isObfuscating || !sourceCode.trim() ? 0.7 : 1
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <rect x="2" y="5" width="8" height="6" rx="1.5" stroke="white" strokeWidth="1.2" />
                <path d="M4 5V3.5a2 2 0 1 1 4 0V5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="6" cy="8" r="1" fill="white" />
              </svg>
              {isObfuscating ? "OBFUSCATING..." : "OBFUSCATE"}
            </button>
          </div>
        </div>

        {/* Protected Output card */}
        <div style={{ background: "#111115", border: "1px solid #222228", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #1e1e24", display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1 }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <circle cx="6.5" cy="6.5" r="5.5" stroke="#888" strokeWidth="1.2" />
                <circle cx="6.5" cy="6.5" r="2" stroke="#888" strokeWidth="1.2" />
              </svg>
              <span style={{ fontSize: "12px", fontWeight: 600, color: "#e2e2e2" }}>Protected Output</span>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <button
                onClick={handleCopy}
                title="Copy"
                style={{ background: "none", border: "none", cursor: "pointer", color: "#666", padding: "2px" }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="4" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M2 10V2h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </button>
              <button
                onClick={handleDownload}
                title="Download"
                style={{ background: "none", border: "none", cursor: "pointer", color: "#666", padding: "2px" }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v8M4.5 6.5L7 9l2.5-2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 11h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <textarea
            ref={outputRef}
            readOnly
            value={output}
            placeholder="Obfuscated code will appear here..."
            style={{
              width: "100%",
              minHeight: "140px",
              background: "transparent",
              border: "none",
              outline: "none",
              resize: "vertical",
              padding: "14px",
              fontSize: "13px",
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              color: "#7ec8a4",
              boxSizing: "border-box",
              lineHeight: "1.6"
            }}
          />
        </div>

      </div>
    </div>
  );
}
