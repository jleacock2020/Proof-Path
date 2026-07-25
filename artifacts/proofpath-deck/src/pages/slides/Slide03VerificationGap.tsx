export default function Slide03VerificationGap() {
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
          <div>THE VERIFICATION GAP</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ textAlign: "center", marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>The Verification Gap</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>No Reliable Way to Check</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5vw", flex: 1 }}>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(13,148,136,0.08)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
              <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#0D9488" }}>1</div>
            </div>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Certificate Received</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>A hiring manager receives a PDF certificate — with no cryptographic proof of authenticity</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(13,148,136,0.08)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
              <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#0D9488" }}>2</div>
            </div>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Manual Outreach</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Calling or emailing the issuing institution takes days — sometimes weeks — with no guarantee of a response</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(13,148,136,0.08)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
              <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#0D9488" }}>3</div>
            </div>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>No Verification Portal</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Small and mid-size training providers often have no verification portal at all — leaving employers with nowhere to check</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(239,68,68,0.08)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
              <div style={{ fontSize: "1.8vw", fontWeight: 800, color: "#EF4444" }}>!</div>
            </div>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Trust by Default</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Employers take credentials at face value or skip verification entirely — fraud slips through undetected</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 3</span>
        </div>
      </div>
    </div>
  );
}
