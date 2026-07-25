export default function Slide05Introducing() {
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
          <div>THE SOLUTION</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Introducing ProofPath</div>
        <h2 style={{ fontSize: "3.8vw", fontWeight: 800, margin: "0 0 2vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Issue Once. Verify Anywhere. Trust Immediately.</h2>
        <p style={{ fontSize: "1.3vw", fontWeight: 400, color: "#475569", margin: "0 0 3.5vh 0", lineHeight: 1.6, maxWidth: "38vw" }}>
          ProofPath lets any organization issue tamper-resistant credentials on Monad and lets any employer verify them in seconds — no emails, no calls, no trust required.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "center", background: "#FFFFFF", padding: "1.5vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#0D9488", borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>Issue credentials in seconds with a Monad wallet</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "center", background: "#FFFFFF", padding: "1.5vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#0D9488", borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>Every credential anchored by an on-chain transaction hash</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "center", background: "#FFFFFF", padding: "1.5vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ width: "0.8vw", height: "0.8vw", backgroundColor: "#0D9488", borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569" }}>Employers verify by pasting a credential ID or tx hash</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#1E3A5F", padding: "4vh 3vw", borderRadius: "1vw", height: "100%", boxSizing: "border-box", boxShadow: "0 1vw 3vw rgba(30,58,95,0.2)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Core Promises</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5vh" }}>
            <div>
              <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1 }}>Instant</div>
              <div style={{ fontSize: "1vw", color: "rgba(255,255,255,0.7)", marginTop: "0.5vh" }}>Verification in under a second</div>
            </div>
            <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.1)" }} />
            <div>
              <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1 }}>Immutable</div>
              <div style={{ fontSize: "1vw", color: "rgba(255,255,255,0.7)", marginTop: "0.5vh" }}>Anchored to the Monad blockchain</div>
            </div>
            <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.1)" }} />
            <div>
              <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#0D9488", lineHeight: 1 }}>Open</div>
              <div style={{ fontSize: "1vw", color: "rgba(255,255,255,0.7)", marginTop: "0.5vh" }}>No account required to verify</div>
            </div>
          </div>
          <div style={{ fontSize: "0.9vw", color: "rgba(255,255,255,0.4)" }}>Powered by Monad EVM</div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 5</span>
        </div>
      </div>
    </div>
  );
}
