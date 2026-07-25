export default function Slide04ExistingSolutions() {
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
          <div>MARKET GAPS</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Existing Solutions</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>None Fill the Gap</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw", flex: 1 }}>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>LinkedIn Badges</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#EF4444", textTransform: "uppercase", marginBottom: "1.5vh", letterSpacing: "0.03em" }}>Self-Reported</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.6 }}>No cryptographic proof of completion. Anyone can add a badge — there is no verification mechanism for the employer to trust.</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Email Verification</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#EF4444", textTransform: "uppercase", marginBottom: "1.5vh", letterSpacing: "0.03em" }}>Slow & Manual</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.6 }}>Institution-dependent. Requires days of back-and-forth. Small providers often never respond. No audit trail is produced.</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Blockchain Pilots</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#EF4444", textTransform: "uppercase", marginBottom: "1.5vh", letterSpacing: "0.03em" }}>Poor UX</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.6 }}>Complex wallet setups, high gas costs, and developer-only interfaces. No employer-friendly verification portal. Adoption stalls at pilot stage.</div>
          </div>
        </div>

        <div style={{ marginTop: "2.5vh", background: "#F0FDF9", border: "1px solid #99F6E4", borderRadius: "0.8vw", padding: "2vh 2.5vw", display: "flex", alignItems: "center", gap: "1.5vw" }}>
          <div style={{ width: "0.4vw", height: "4vh", backgroundColor: "#0D9488", borderRadius: "2px", flexShrink: 0 }} />
          <div style={{ fontSize: "1.1vw", color: "#0D9488", fontWeight: 600 }}>None provide instant, employer-friendly verification in one place — ProofPath does.</div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 4</span>
        </div>
      </div>
    </div>
  );
}
