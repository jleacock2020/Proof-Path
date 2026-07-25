export default function Slide01Title() {
  // Live counts from database
  const bars = [
    { label: "Certification", count: 15, pct: 100 },
    { label: "Certificate",   count: 11, pct: 73  },
    { label: "Training",      count: 9,  pct: 60  },
    { label: "Course",        count: 5,  pct: 33  },
    { label: "Degree",        count: 5,  pct: 33  },
    { label: "Accreditation", count: 4,  pct: 27  },
    { label: "Badge",         count: 4,  pct: 27  },
    { label: "Diploma",       count: 3,  pct: 20  },
    { label: "License",       count: 1,  pct: 7   },
  ];

  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#FAFBFC",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "3fr 2fr",
      gridTemplateRows: "auto 1fr auto",
      gap: "3vh 4vw",
      color: "#1E3A5F"
    }}>
      {/* Header */}
      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "#64748B" }}>
          <div>BLOCKCHAIN CREDENTIALS</div>
          <div>2026</div>
        </div>
      </div>

      {/* Left — hero copy + stat cards */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Monad Blockchain
        </div>
        <h1 style={{ fontSize: "4.5vw", fontWeight: 800, margin: "0 0 2vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          Tamper-Resistant Credential Verification
        </h1>
        <p style={{ fontSize: "1.5vw", fontWeight: 400, color: "#475569", margin: "0 0 3.5vh 0", lineHeight: 1.5, maxWidth: "36vw" }}>
          Organizations issue on-chain credentials. Employers verify in seconds. No emails, no calls, no trust required.
        </p>
        <div style={{ display: "flex", gap: "1.5vw" }}>
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", flex: 1, boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.8vh", textTransform: "uppercase" }}>Credentials Issued</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.7vw" }}>
              <div style={{ fontSize: "3.2vw", fontWeight: 700, color: "#1E3A5F" }}>57</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", padding: "0.3vh 0.6vw", borderRadius: "2vw" }}>On-Chain</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", flex: 1, boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.8vh", textTransform: "uppercase" }}>Organizations</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.7vw" }}>
              <div style={{ fontSize: "3.2vw", fontWeight: 700, color: "#1E3A5F" }}>14</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", padding: "0.3vh 0.6vw", borderRadius: "2vw" }}>Onboarded</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", flex: 1, boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.8vh", textTransform: "uppercase" }}>Credential Types</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.7vw" }}>
              <div style={{ fontSize: "3.2vw", fontWeight: 700, color: "#1E3A5F" }}>9</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", padding: "0.3vh 0.6vw", borderRadius: "2vw" }}>Supported</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right — bar chart */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", display: "flex", flexDirection: "column", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", marginBottom: "1.5vh" }}>Credentials by Type</div>

          {/* Horizontal bar chart */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.9vh", flex: 1, justifyContent: "center" }}>
            {bars.map((b) => (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: "0.8vw" }}>
                <div style={{ fontSize: "0.8vw", color: "#64748B", fontWeight: 500, width: "6.5vw", flexShrink: 0, textAlign: "right" }}>{b.label}</div>
                <div style={{ flex: 1, height: "1.6vh", background: "#F1F5F9", borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{ width: `${b.pct}%`, height: "100%", background: b.pct === 100 ? "#0D9488" : `rgba(13,148,136,${0.35 + b.pct / 200})`, borderRadius: "2px", transition: "width 0.3s" }} />
                </div>
                <div style={{ fontSize: "0.85vw", fontWeight: 700, color: "#1E3A5F", width: "1.5vw", textAlign: "right" }}>{b.count}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2vh", paddingTop: "1.5vh", borderTop: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6vw" }}>
              <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#0D9488", borderRadius: "2px" }} />
              <div style={{ fontSize: "0.9vw", color: "#64748B" }}>Active <span style={{ fontWeight: 700, color: "#1E3A5F" }}>55</span></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6vw" }}>
              <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#EF4444", borderRadius: "2px" }} />
              <div style={{ fontSize: "0.9vw", color: "#64748B" }}>Revoked <span style={{ fontWeight: 700, color: "#1E3A5F" }}>2</span></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6vw" }}>
              <div style={{ fontSize: "0.9vw", color: "#64748B" }}>Recipients <span style={{ fontWeight: 700, color: "#1E3A5F" }}>20</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Tamper-Resistant by Design</span>
        </div>
      </div>
    </div>
  );
}
