export default function Slide13PlatformGlance() {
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
          <div>PRODUCT FEATURES</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Platform at a Glance</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Everything You Need to Verify Trust</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vw", flex: 1 }}>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", gap: "1.8vw", alignItems: "flex-start" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(13,148,136,0.08)", borderRadius: "0.8vw", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: "1.5vw", height: "1.5vw", backgroundColor: "#0D9488", borderRadius: "0.3vw" }} />
            </div>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.8vh" }}>Dashboard</div>
              <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Live stats — credentials issued, verifications today, active vs. revoked at a glance</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", gap: "1.8vw", alignItems: "flex-start" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(13,148,136,0.08)", borderRadius: "0.8vw", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: "1.5vw", height: "0.2vw", backgroundColor: "#0D9488", borderRadius: "1px" }} />
            </div>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.8vh" }}>Activity Feed</div>
              <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Real-time log of issuances and verifications across the entire platform</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", gap: "1.8vw", alignItems: "flex-start" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(13,148,136,0.08)", borderRadius: "0.8vw", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: "1.5vw", height: "1.5vw", backgroundColor: "#0D9488", borderRadius: "50%" }} />
            </div>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.8vh" }}>Organization Profiles</div>
              <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Credential counts, wallet addresses, and full verification history per org</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", gap: "1.8vw", alignItems: "flex-start" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(239,68,68,0.08)", borderRadius: "0.8vw", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: "1.5vw", height: "1.5vw", backgroundColor: "#EF4444", borderRadius: "0.3vw", opacity: 0.7 }} />
            </div>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.8vh" }}>On-Chain Revocation</div>
              <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Issuers revoke credentials on-chain with a recorded reason — instantly reflected in verification results</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 13</span>
        </div>
      </div>
    </div>
  );
}
