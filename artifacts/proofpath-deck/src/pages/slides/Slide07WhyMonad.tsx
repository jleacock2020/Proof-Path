export default function Slide07WhyMonad() {
  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#FAFBFC",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gridTemplateRows: "auto 1fr auto",
      gap: "3vh 4vw",
      color: "#1E3A5F"
    }}>
      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "#64748B" }}>
          <div>INFRASTRUCTURE</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Why Monad</div>
        <h2 style={{ fontSize: "3.8vw", fontWeight: 800, margin: "0 0 3vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>The Right Chain for Credentials</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: "1.15vw", fontWeight: 600, color: "#1E3A5F" }}>EVM-Compatible</div>
              <div style={{ fontSize: "1vw", color: "#64748B", marginTop: "0.3vh" }}>Familiar Solidity tooling, no new learning curve for developers</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: "1.15vw", fontWeight: 600, color: "#1E3A5F" }}>High Throughput</div>
              <div style={{ fontSize: "1vw", color: "#64748B", marginTop: "0.3vh" }}>Thousands of transactions per second at low cost</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: "1.15vw", fontWeight: 600, color: "#1E3A5F" }}>Fast Finality</div>
              <div style={{ fontSize: "1vw", color: "#64748B", marginTop: "0.3vh" }}>Credentials confirmed near-instantly, not in minutes</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: "1.15vw", fontWeight: 600, color: "#1E3A5F" }}>Growing Ecosystem</div>
              <div style={{ fontSize: "1vw", color: "#64748B", marginTop: "0.3vh" }}>Developer-friendly infrastructure for next-generation dApps</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: "1.15vw", fontWeight: 600, color: "#1E3A5F" }}>Immutable Records</div>
              <div style={{ fontSize: "1vw", color: "#64748B", marginTop: "0.3vh" }}>Every ProofPath credential anchored to an immutable Monad transaction</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "4vh 3vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh", marginBottom: "2vh" }}>Monad Advantages</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5vh", flex: 1, justifyContent: "center" }}>
            <div style={{ textAlign: "center", padding: "2vh 1.5vw", background: "rgba(13,148,136,0.05)", borderRadius: "0.8vw" }}>
              <div style={{ fontSize: "3.5vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>10k+</div>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#64748B", marginTop: "0.5vh", textTransform: "uppercase" }}>TPS Throughput</div>
            </div>
            <div style={{ textAlign: "center", padding: "2vh 1.5vw", background: "rgba(13,148,136,0.05)", borderRadius: "0.8vw" }}>
              <div style={{ fontSize: "3.5vw", fontWeight: 800, color: "#1E3A5F", lineHeight: 1 }}>1s</div>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#64748B", marginTop: "0.5vh", textTransform: "uppercase" }}>Block Finality</div>
            </div>
            <div style={{ textAlign: "center", padding: "2vh 1.5vw", background: "rgba(13,148,136,0.05)", borderRadius: "0.8vw" }}>
              <div style={{ fontSize: "3.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1 }}>EVM</div>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#64748B", marginTop: "0.5vh", textTransform: "uppercase" }}>Compatible</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 7</span>
        </div>
      </div>
    </div>
  );
}
