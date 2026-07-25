export default function Slide17GetStarted() {
  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#1E3A5F",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr",
      gridTemplateRows: "auto 1fr auto",
      gap: "3vh",
      color: "#FFFFFF"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em", color: "#FFFFFF" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>
          <div>GET STARTED</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ width: "6vw", height: "6vw", backgroundColor: "rgba(13,148,136,0.15)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "4vh" }}>
          <div style={{ width: "3vw", height: "3vw", backgroundColor: "#0D9488", borderRadius: "0.6vw" }} />
        </div>

        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "2vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Get Started with ProofPath</div>
        <h2 style={{ fontSize: "5vw", fontWeight: 800, margin: "0 0 2.5vh 0", lineHeight: 1.1, letterSpacing: "-0.02em", color: "#FFFFFF" }}>
          Issue your first tamper-resistant credential on Monad today.
        </h2>

        <div style={{ display: "flex", gap: "2.5vw", marginTop: "4vh" }}>
          <div style={{ background: "rgba(255,255,255,0.05)", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid rgba(255,255,255,0.1)", width: "18vw", textAlign: "left" }}>
            <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#0D9488", marginBottom: "1vh" }}>01</div>
            <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#FFFFFF", marginBottom: "0.8vh" }}>Register Your Org</div>
            <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>Connect a Monad wallet and register your organization</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.05)", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid rgba(255,255,255,0.1)", width: "18vw", textAlign: "left" }}>
            <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#0D9488", marginBottom: "1vh" }}>02</div>
            <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#FFFFFF", marginBottom: "0.8vh" }}>Issue Credentials</div>
            <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>Issue credentials to your learners in seconds</div>
          </div>
          <div style={{ background: "rgba(13,148,136,0.15)", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #0D9488", width: "18vw", textAlign: "left" }}>
            <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#0D9488", marginBottom: "1vh" }}>03</div>
            <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#FFFFFF", marginBottom: "0.8vh" }}>Zero-Friction Verify</div>
            <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>Employers verify instantly — no account, no delays</div>
          </div>
        </div>

        <div style={{ marginTop: "4vh", padding: "2vh 4vw", background: "rgba(13,148,136,0.1)", borderRadius: "0.8vw", border: "1px solid rgba(13,148,136,0.3)" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488" }}>Built on Monad — fast, cheap, and permanent</div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2vh", fontSize: "0.9vw", color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>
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
