export default function Slide14LiveDemo() {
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
          <div>LIVE DEMO DATA</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Live Platform Demo</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Real Data, Real Credentials</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2vw", marginBottom: "2.5vh" }}>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", textAlign: "center" }}>
            <div style={{ fontSize: "1vw", fontWeight: 600, color: "#64748B", marginBottom: "1vh", textTransform: "uppercase" }}>Organizations</div>
            <div style={{ fontSize: "5vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>4</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#0D9488", marginTop: "0.8vh" }}>Onboarded</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", textAlign: "center" }}>
            <div style={{ fontSize: "1vw", fontWeight: 600, color: "#64748B", marginBottom: "1vh", textTransform: "uppercase" }}>Recipients</div>
            <div style={{ fontSize: "5vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>5</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#0D9488", marginTop: "0.8vh" }}>Active Wallets</div>
          </div>
          <div style={{ background: "#1E3A5F", padding: "3vh 2vw", borderRadius: "1vw", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.2)", textAlign: "center" }}>
            <div style={{ fontSize: "1vw", fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: "1vh", textTransform: "uppercase" }}>Credentials</div>
            <div style={{ fontSize: "5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1 }}>7</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "rgba(255,255,255,0.6)", marginTop: "0.8vh" }}>On-Chain</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", textAlign: "center" }}>
            <div style={{ fontSize: "1vw", fontWeight: 600, color: "#64748B", marginBottom: "1vh", textTransform: "uppercase" }}>Verifications</div>
            <div style={{ fontSize: "5vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>8</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#0D9488", marginTop: "0.8vh" }}>Logged</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vw" }}>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", marginBottom: "1.5vh" }}>Credential Types Issued</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "1vw", color: "#64748B" }}>Certificates</div>
                <div style={{ fontSize: "1vw", fontWeight: 600, color: "#1E3A5F" }}>3</div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "1vw", color: "#64748B" }}>Course Completions</div>
                <div style={{ fontSize: "1vw", fontWeight: 600, color: "#1E3A5F" }}>2</div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "1vw", color: "#64748B" }}>Professional Training</div>
                <div style={{ fontSize: "1vw", fontWeight: 600, color: "#1E3A5F" }}>2</div>
              </div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", marginBottom: "1.5vh" }}>Blockchain Anchoring</div>
            <div style={{ fontSize: "1vw", color: "#64748B", marginBottom: "0.8vh" }}>Every credential has a unique Monad tx hash</div>
            <div style={{ padding: "1vh 1.2vw", background: "#F8FAFC", borderRadius: "0.5vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "0.85vw", color: "#64748B", fontFamily: "monospace" }}>0xa1b2c3d4e5f6a7b8c9d0...</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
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
