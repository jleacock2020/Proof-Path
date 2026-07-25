export default function Slide06HowItWorks() {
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
          <div>HOW IT WORKS</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>The Process</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Five Steps to Verified Trust</h2>
        </div>

        <div style={{ display: "flex", gap: "1.5vw", flex: 1, alignItems: "stretch" }}>
          <div style={{ flex: 1, background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1, marginBottom: "1.5vh" }}>1</div>
            <div style={{ fontSize: "1.15vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Register</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Organization registers on ProofPath with a Monad wallet address</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", color: "#CBD5E1", fontSize: "2vw" }}>—</div>
          <div style={{ flex: 1, background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1, marginBottom: "1.5vh" }}>2</div>
            <div style={{ fontSize: "1.15vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Fill Details</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Issuer fills in credential details — title, type, recipient, skills, expiry</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", color: "#CBD5E1", fontSize: "2vw" }}>—</div>
          <div style={{ flex: 1, background: "#1E3A5F", padding: "2.5vh 2vw", borderRadius: "1vw", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.15)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1, marginBottom: "1.5vh" }}>3</div>
            <div style={{ fontSize: "1.15vw", fontWeight: 700, color: "#FFFFFF", marginBottom: "1vh" }}>On-Chain Write</div>
            <div style={{ fontSize: "1vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>ProofPath writes to the Monad blockchain and returns a transaction hash</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", color: "#CBD5E1", fontSize: "2vw" }}>—</div>
          <div style={{ flex: 1, background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1, marginBottom: "1.5vh" }}>4</div>
            <div style={{ fontSize: "1.15vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Recipient Gets Credential</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Recipient receives credential with a shareable verification link</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", color: "#CBD5E1", fontSize: "2vw" }}>—</div>
          <div style={{ flex: 1, background: "#FFFFFF", padding: "2.5vh 2vw", borderRadius: "1vw", border: "1px solid #0D9488", boxShadow: "0 0.5vw 1.5vw rgba(13,148,136,0.15)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1, marginBottom: "1.5vh" }}>5</div>
            <div style={{ fontSize: "1.15vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "1vh" }}>Instant Verify</div>
            <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.5 }}>Employer pastes the credential ID or tx hash — result in under a second</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 6</span>
        </div>
      </div>
    </div>
  );
}
