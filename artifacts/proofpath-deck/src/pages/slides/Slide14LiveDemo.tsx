export default function Slide14LiveDemo() {
  const typeBreakdown = [
    { label: "Certifications",        count: 15, pct: 100 },
    { label: "Certificates",          count: 11, pct: 73  },
    { label: "Professional Training", count: 9,  pct: 60  },
    { label: "Course Completions",    count: 5,  pct: 33  },
    { label: "Degrees",               count: 5,  pct: 33  },
    { label: "Accreditations",        count: 4,  pct: 27  },
    { label: "Badges",                count: 4,  pct: 27  },
    { label: "Diplomas",              count: 3,  pct: 20  },
    { label: "Licenses",              count: 1,  pct: 7   },
  ];

  const sampleOrgs = [
    "MIT OpenCourseWare",
    "Google Career Certificates",
    "CompTIA",
    "Cisco Networking Academy",
    "Microsoft Learn",
    "AWS Training & Certification",
    "Salesforce Trailhead",
    "HubSpot Academy",
    "Harvard Extension School",
    "Monad Developer Academy",
    "+ 4 more",
  ];

  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#FAFBFC",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr",
      gridTemplateRows: "auto auto 1fr auto",
      gap: "2.5vh",
      color: "#1E3A5F"
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "#64748B" }}>
          <div>LIVE DEMO DATA</div>
          <div>2026</div>
        </div>
      </div>

      {/* Title */}
      <div>
        <div style={{ fontSize: "1vw", fontWeight: 600, color: "#0D9488", marginBottom: "0.8vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Live Platform Demo</div>
        <h2 style={{ fontSize: "3vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Real Data, Real Credentials</h2>
      </div>

      {/* Body */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vw" }}>

        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>

          {/* Big stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2vw" }}>
            <div style={{ background: "#1E3A5F", padding: "2.5vh 1.5vw", borderRadius: "1vw", textAlign: "center" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: "0.6vh", textTransform: "uppercase" }}>Credentials</div>
              <div style={{ fontSize: "4vw", fontWeight: 800, color: "#0D9488", lineHeight: 1 }}>57</div>
              <div style={{ fontSize: "0.8vw", fontWeight: 600, color: "rgba(255,255,255,0.5)", marginTop: "0.5vh" }}>On-Chain</div>
            </div>
            <div style={{ background: "#FFFFFF", padding: "2.5vh 1.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", textAlign: "center", boxShadow: "0 0.3vw 1vw rgba(30,58,95,0.05)" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.6vh", textTransform: "uppercase" }}>Types</div>
              <div style={{ fontSize: "4vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>9</div>
              <div style={{ fontSize: "0.8vw", fontWeight: 600, color: "#0D9488", marginTop: "0.5vh" }}>Supported</div>
            </div>
            <div style={{ background: "#FFFFFF", padding: "2.5vh 1.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", textAlign: "center", boxShadow: "0 0.3vw 1vw rgba(30,58,95,0.05)" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.6vh", textTransform: "uppercase" }}>Organizations</div>
              <div style={{ fontSize: "4vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>14</div>
              <div style={{ fontSize: "0.8vw", fontWeight: 600, color: "#0D9488", marginTop: "0.5vh" }}>Onboarded</div>
            </div>
            <div style={{ background: "#FFFFFF", padding: "2.5vh 1.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", textAlign: "center", boxShadow: "0 0.3vw 1vw rgba(30,58,95,0.05)" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.6vh", textTransform: "uppercase" }}>Recipients</div>
              <div style={{ fontSize: "4vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>20</div>
              <div style={{ fontSize: "0.8vw", fontWeight: 600, color: "#0D9488", marginTop: "0.5vh" }}>Active Wallets</div>
            </div>
          </div>

          {/* Issuing orgs list */}
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.3vw 1vw rgba(30,58,95,0.05)", flex: 1 }}>
            <div style={{ fontSize: "1vw", fontWeight: 600, color: "#1E3A5F", marginBottom: "1.2vh" }}>Issuing Organizations</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5vh 0.6vw" }}>
              {sampleOrgs.map((org) => (
                <div key={org} style={{ fontSize: "0.75vw", padding: "0.3vh 0.7vw", background: org.startsWith("+") ? "rgba(13,148,136,0.08)" : "#F8FAFC", border: `1px solid ${org.startsWith("+") ? "rgba(13,148,136,0.3)" : "#E2E8F0"}`, borderRadius: "2vw", color: org.startsWith("+") ? "#0D9488" : "#475569", fontWeight: org.startsWith("+") ? 600 : 400 }}>
                  {org}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — horizontal bar chart */}
        <div style={{ background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.3vw 1vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1vw", fontWeight: 600, color: "#1E3A5F", marginBottom: "1.5vh" }}>Credential Types Issued</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1vh", flex: 1, justifyContent: "center" }}>
            {typeBreakdown.map((t) => (
              <div key={t.label} style={{ display: "flex", alignItems: "center", gap: "0.8vw" }}>
                <div style={{ fontSize: "0.8vw", color: "#64748B", fontWeight: 500, width: "10vw", flexShrink: 0 }}>{t.label}</div>
                <div style={{ flex: 1, height: "1.8vh", background: "#F1F5F9", borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{ width: `${t.pct}%`, height: "100%", background: `rgba(13,148,136,${0.4 + t.pct / 200})`, borderRadius: "2px" }} />
                </div>
                <div style={{ fontSize: "0.85vw", fontWeight: 700, color: "#1E3A5F", width: "1.5vw", textAlign: "right" }}>{t.count}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "1.5vh", paddingTop: "1.5vh", borderTop: "1px solid #E2E8F0" }}>
            <div style={{ padding: "1vh 1.2vw", background: "#F8FAFC", borderRadius: "0.5vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "0.75vw", color: "#64748B", marginBottom: "0.3vh", fontWeight: 500 }}>Sample blockchain tx hash</div>
              <div style={{ fontSize: "0.8vw", color: "#0D9488", fontFamily: "monospace" }}>0xaa11bb22cc33dd44ee55ff66aa77bb88...</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "1.5vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 14</span>
        </div>
      </div>
    </div>
  );
}
