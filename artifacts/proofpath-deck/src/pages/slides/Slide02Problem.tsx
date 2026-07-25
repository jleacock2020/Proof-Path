export default function Slide02Problem() {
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
          <div>THE PROBLEM</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          The Problem
        </div>
        <h2 style={{ fontSize: "3.8vw", fontWeight: 800, margin: "0 0 2.5vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          Credentials Are Broken
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start", background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", width: "2.8vw", height: "2.8vw", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", flexShrink: 0 }}>1</div>
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Training credentials are scattered across emails, PDFs, and portals</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start", background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", width: "2.8vw", height: "2.8vw", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", flexShrink: 0 }}>2</div>
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Employers spend days contacting institutions to verify credentials manually</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start", background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", width: "2.8vw", height: "2.8vw", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", flexShrink: 0 }}>3</div>
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Fraudulent or inflated certificates slip through undetected</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start", background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", width: "2.8vw", height: "2.8vw", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", flexShrink: 0 }}>4</div>
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>No single source of truth — every issuer uses a different format</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "4vh 3vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh", marginBottom: "2vh" }}>Today's Credential Landscape</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2vh", flex: 1, justifyContent: "center" }}>
            <div style={{ background: "#FFF8F0", border: "1px solid #FED7AA", borderRadius: "0.8vw", padding: "1.8vh 1.8vw" }}>
              <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#C2410C", textTransform: "uppercase", marginBottom: "0.5vh" }}>Issuers</div>
              <div style={{ fontSize: "1.1vw", color: "#475569" }}>PDF certificates, email attachments, LinkedIn badges — all separate, all siloed</div>
            </div>
            <div style={{ background: "#FFF8F0", border: "1px solid #FED7AA", borderRadius: "0.8vw", padding: "1.8vh 1.8vw" }}>
              <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#C2410C", textTransform: "uppercase", marginBottom: "0.5vh" }}>Verification</div>
              <div style={{ fontSize: "1.1vw", color: "#475569" }}>Phone calls, email chains, manual lookups — taking days, often weeks</div>
            </div>
            <div style={{ background: "#FFF8F0", border: "1px solid #FED7AA", borderRadius: "0.8vw", padding: "1.8vh 1.8vw" }}>
              <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#C2410C", textTransform: "uppercase", marginBottom: "0.5vh" }}>Trust</div>
              <div style={{ fontSize: "1.1vw", color: "#475569" }}>Employers take credentials at face value — fraud goes undetected</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 2</span>
        </div>
      </div>
    </div>
  );
}
