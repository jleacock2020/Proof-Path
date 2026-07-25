export default function Slide12CredentialTypes() {
  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#FAFBFC",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr",
      gridTemplateRows: "auto 1fr auto",
      gap: "3vh",
      color: "#1E3A5F"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "#64748B" }}>
          <div>CREDENTIAL TYPES</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Supported Types</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>One Platform, Every Credential</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.8vw", flex: 1 }}>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", borderTop: "3px solid #0D9488" }}>
            <div style={{ fontSize: "1.25vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Certificate</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Formal qualification from an accredited issuing organization</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", borderTop: "3px solid #0D9488" }}>
            <div style={{ fontSize: "1.25vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Course Completion</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Structured learning program with defined outcomes and performance criteria</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", borderTop: "3px solid #0D9488" }}>
            <div style={{ fontSize: "1.25vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Professional Training</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Skills-based workplace training with a recorded competency outcome</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", borderTop: "3px solid rgba(13,148,136,0.4)" }}>
            <div style={{ fontSize: "1.25vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Badge</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Micro-credential for a specific competency or discrete achievement</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", borderTop: "3px solid rgba(13,148,136,0.4)" }}>
            <div style={{ fontSize: "1.25vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>License</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Time-bound authorization to practice a skill, role, or regulated activity</div>
          </div>
          <div style={{ background: "#1E3A5F", padding: "2.5vh 2vw", borderRadius: "1vw", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.15)", borderTop: "3px solid #0D9488" }}>
            <div style={{ fontSize: "1.25vw", fontWeight: 700, color: "#0D9488", marginBottom: "1vh" }}>One Verification Model</div>
            <div style={{ fontSize: "1vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>All types share the same on-chain verification model — one portal, zero friction</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 12</span>
        </div>
      </div>
    </div>
  );
}
