export default function Slide17GetStarted() {
  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#1E3A5F",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gridTemplateRows: "auto 1fr auto",
      gap: "3vh 4vw",
      color: "#FFFFFF"
    }}>
      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>
          <div>JUDGE Q&amp;A PREP</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Common Questions</div>
        <h2 style={{ fontSize: "3vw", fontWeight: 800, margin: "0 0 2.5vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Ready for Every Question</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div style={{ padding: "1.8vh 1.8vw", background: "rgba(255,255,255,0.05)", borderRadius: "0.8vw", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.5vh" }}>Why blockchain?</div>
            <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>Verification needs to work across organizations without trusting a single central database.</div>
          </div>
          <div style={{ padding: "1.8vh 1.8vw", background: "rgba(255,255,255,0.05)", borderRadius: "0.8vw", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.5vh" }}>Why Monad?</div>
            <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>EVM-compatible with high throughput and fast finality — built for scalable decentralized apps.</div>
          </div>
          <div style={{ padding: "1.8vh 1.8vw", background: "rgba(255,255,255,0.05)", borderRadius: "0.8vw", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.5vh" }}>Why not a SQL database?</div>
            <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>A SQL database requires one organization to control records. Our ledger lets any independent issuer publish credentials anyone can validate.</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "rgba(255,255,255,0.04)", padding: "3.5vh 2.5vw", borderRadius: "1vw", border: "1px solid rgba(255,255,255,0.1)", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "rgba(255,255,255,0.5)", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1.5vh", marginBottom: "2vh", textTransform: "uppercase" }}>More Questions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2vh", flex: 1, justifyContent: "center" }}>
            <div style={{ padding: "1.8vh 1.8vw", background: "rgba(255,255,255,0.04)", borderRadius: "0.8vw", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.5vh" }}>Who pays transaction fees?</div>
              <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>Issuers pay network fees on credential creation — similar to how organizations already absorb certificate printing costs.</div>
            </div>
            <div style={{ padding: "1.8vh 1.8vw", background: "rgba(255,255,255,0.04)", borderRadius: "0.8vw", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.5vh" }}>How do you make money?</div>
              <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>Enterprise subscriptions, verification API access, white-label portals, and issuer analytics dashboards.</div>
            </div>
            <div style={{ padding: "2vh 1.8vw", background: "rgba(13,148,136,0.15)", borderRadius: "0.8vw", border: "1px solid rgba(13,148,136,0.4)" }}>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.5vh" }}>The Bottom Line</div>
              <div style={{ fontSize: "0.95vw", color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>The biggest improvement isn't adding features — it's making the demo feel effortless. Connect MetaMask, issue, verify, show the hash. That's the story.</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2vh", fontSize: "0.9vw", color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>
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
