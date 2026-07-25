export default function Slide16Vision() {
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
          <div>VISION & BUSINESS MODEL</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Vision</div>
        <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: "0 0 2.5vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>A Shared Trust Layer for Credentials</h2>
        <p style={{ fontSize: "1.2vw", color: "#475569", lineHeight: 1.6, marginBottom: "3vh" }}>
          Universities, certification providers, hackathons, and employers all using ProofPath as the shared infrastructure for digital credential trust.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>AI-assisted resume verification across all credentials</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>API integrations with HR platforms and applicant tracking systems</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>Privacy-preserving credentials with zero-knowledge proof support</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>W3C Verifiable Credentials standard for cross-chain portability</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "3.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "1.5vh", marginBottom: "2vh" }}>Business Model</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh", flex: 1, justifyContent: "center" }}>
            <div style={{ padding: "1.8vh 1.8vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4" }}>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#0D9488", marginBottom: "0.4vh" }}>Enterprise Subscriptions</div>
              <div style={{ fontSize: "0.95vw", color: "#475569" }}>Credential management for universities and training providers</div>
            </div>
            <div style={{ padding: "1.8vh 1.8vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.4vh" }}>Verification API</div>
              <div style={{ fontSize: "0.95vw", color: "#475569" }}>Pay-per-use API for employers and HR platforms</div>
            </div>
            <div style={{ padding: "1.8vh 1.8vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.4vh" }}>White-Label Solutions</div>
              <div style={{ fontSize: "0.95vw", color: "#475569" }}>Branded credential portals for large certification bodies</div>
            </div>
            <div style={{ padding: "1.8vh 1.8vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.4vh" }}>Analytics Dashboards</div>
              <div style={{ fontSize: "0.95vw", color: "#475569" }}>Verification insights and credential performance reporting</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 16</span>
        </div>
      </div>
    </div>
  );
}
