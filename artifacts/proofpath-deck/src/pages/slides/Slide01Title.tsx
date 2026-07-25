export default function Slide01Title() {
  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#FAFBFC",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "3fr 2fr",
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
          <div>BLOCKCHAIN CREDENTIALS</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Monad Blockchain
        </div>
        <h1 style={{ fontSize: "4.5vw", fontWeight: 800, margin: "0 0 2vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          Tamper-Resistant Credential Verification
        </h1>
        <p style={{ fontSize: "1.5vw", fontWeight: 400, color: "#475569", margin: "0 0 3.5vh 0", lineHeight: 1.5, maxWidth: "36vw" }}>
          Organizations issue on-chain certificates. Employers verify in seconds. No emails, no calls, no trust required.
        </p>
        <div style={{ display: "flex", gap: "1.5vw" }}>
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", flex: 1, boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.8vh", textTransform: "uppercase" }}>Credentials Issued</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.7vw" }}>
              <div style={{ fontSize: "3.2vw", fontWeight: 700, color: "#1E3A5F" }}>7</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", padding: "0.3vh 0.6vw", borderRadius: "2vw" }}>On-Chain</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", flex: 1, boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.8vh", textTransform: "uppercase" }}>Verifications</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.7vw" }}>
              <div style={{ fontSize: "3.2vw", fontWeight: 700, color: "#1E3A5F" }}>8</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", padding: "0.3vh 0.6vw", borderRadius: "2vw" }}>Logged</div>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "2vh 1.8vw", borderRadius: "1vw", border: "1px solid #E2E8F0", flex: 1, boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", marginBottom: "0.8vh", textTransform: "uppercase" }}>Organizations</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.7vw" }}>
              <div style={{ fontSize: "3.2vw", fontWeight: 700, color: "#1E3A5F" }}>4</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", backgroundColor: "rgba(13,148,136,0.1)", padding: "0.3vh 0.6vw", borderRadius: "2vw" }}>Onboarded</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "3.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", display: "flex", flexDirection: "column", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", marginBottom: "2vh" }}>Credentials by Type</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "1vw", height: "16vh", borderBottom: "2px solid #E2E8F0", paddingBottom: "1vh", flex: 1 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "1vh", height: "100%", justifyContent: "flex-end" }}>
              <div style={{ width: "100%", height: "80%", backgroundColor: "#0D9488", borderRadius: "0.4vw 0.4vw 0 0" }} />
              <div style={{ fontSize: "0.8vw", color: "#64748B", fontWeight: 500 }}>Certificate</div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "1vh", height: "100%", justifyContent: "flex-end" }}>
              <div style={{ width: "100%", height: "50%", backgroundColor: "rgba(13,148,136,0.6)", borderRadius: "0.4vw 0.4vw 0 0" }} />
              <div style={{ fontSize: "0.8vw", color: "#64748B", fontWeight: 500 }}>Course</div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "1vh", height: "100%", justifyContent: "flex-end" }}>
              <div style={{ width: "100%", height: "35%", backgroundColor: "rgba(13,148,136,0.4)", borderRadius: "0.4vw 0.4vw 0 0" }} />
              <div style={{ fontSize: "0.8vw", color: "#64748B", fontWeight: 500 }}>Training</div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "1vh", height: "100%", justifyContent: "flex-end" }}>
              <div style={{ width: "100%", height: "20%", backgroundColor: "rgba(13,148,136,0.25)", borderRadius: "0.4vw 0.4vw 0 0" }} />
              <div style={{ fontSize: "0.8vw", color: "#64748B", fontWeight: 500 }}>Badge</div>
            </div>
          </div>
          <div style={{ marginTop: "2vh", display: "flex", flexDirection: "column", gap: "1.2vh" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.8vw" }}>
                <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#0D9488", borderRadius: "2px" }} />
                <div style={{ fontSize: "1vw", color: "#64748B" }}>Active credentials</div>
              </div>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#1E3A5F" }}>6</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.8vw" }}>
                <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#EF4444", borderRadius: "2px" }} />
                <div style={{ fontSize: "1vw", color: "#64748B" }}>Revoked credentials</div>
              </div>
              <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#1E3A5F" }}>1</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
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
