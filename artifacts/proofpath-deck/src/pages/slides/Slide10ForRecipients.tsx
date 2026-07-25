export default function Slide10ForRecipients() {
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
          <div>FOR RECIPIENTS</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>For Recipients</div>
        <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: "0 0 3vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Own Your Credentials Forever</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Each credential is tied to your Monad wallet address — you own it</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Share a credential by sending the ID or Monad tx hash to any employer</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>No app download, no login required for the verifier</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Credentials are permanent — even if the issuer shuts down, the blockchain record remains</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Active credentials, revocation history, and skills all visible in one profile</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "1.5vh", marginBottom: "2vh" }}>Sample Credential Record</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh", flex: 1, justifyContent: "center" }}>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", textTransform: "uppercase", marginBottom: "0.5vh" }}>Wallet Address</div>
              <div style={{ fontSize: "0.95vw", color: "#1E3A5F", fontFamily: "monospace" }}>0xaaaa1111...eeee5555</div>
            </div>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>Active — AWS Solutions Architect</div>
              <div style={{ fontSize: "0.9vw", color: "#64748B" }}>Issued by AWS Training — Expires 2029</div>
            </div>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>Active — Full-Stack Bootcamp</div>
              <div style={{ fontSize: "0.9vw", color: "#64748B" }}>Issued by Coursera — No expiry</div>
            </div>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#64748B", textTransform: "uppercase", marginBottom: "0.5vh" }}>Tx Hash</div>
              <div style={{ fontSize: "0.9vw", color: "#64748B", fontFamily: "monospace" }}>0xa1b2c3d4...e5f6a7b8</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 10</span>
        </div>
      </div>
    </div>
  );
}
