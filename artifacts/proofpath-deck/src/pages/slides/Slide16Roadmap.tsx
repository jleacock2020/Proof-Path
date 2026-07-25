export default function Slide16Roadmap() {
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
          <div>ROADMAP</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Roadmap</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Where We Are Heading</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2.5vw", flex: 1 }}>
          <div style={{ background: "#FFFFFF", padding: "3.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #0D9488", boxShadow: "0 0.5vw 1.5vw rgba(13,148,136,0.1)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#0D9488", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1.5vh" }}>Near Term</div>
            <div style={{ fontSize: "1.5vw", fontWeight: 800, color: "#1E3A5F", marginBottom: "2.5vh", lineHeight: 1.2 }}>On-Chain Native</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start" }}>
                <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.6vh", flexShrink: 0 }} />
                <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.4 }}>Native Monad smart contract deployment for fully on-chain credential storage</div>
              </div>
              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start" }}>
                <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.6vh", flexShrink: 0 }} />
                <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.4 }}>MetaMask wallet-connect integration so recipients sign their own credentials</div>
              </div>
            </div>
          </div>

          <div style={{ background: "#FFFFFF", padding: "3.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1.5vh" }}>Mid Term</div>
            <div style={{ fontSize: "1.5vw", fontWeight: 800, color: "#1E3A5F", marginBottom: "2.5vh", lineHeight: 1.2 }}>Trust Infrastructure</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start" }}>
                <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#64748B", borderRadius: "50%", marginTop: "0.6vh", flexShrink: 0 }} />
                <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.4 }}>Organization verification program — verified badge for trusted issuers</div>
              </div>
              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start" }}>
                <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#64748B", borderRadius: "50%", marginTop: "0.6vh", flexShrink: 0 }} />
                <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.4 }}>Bulk issuance API for large training providers managing thousands of credentials</div>
              </div>
            </div>
          </div>

          <div style={{ background: "#FFFFFF", padding: "3.5vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1.5vh" }}>Long Term</div>
            <div style={{ fontSize: "1.5vw", fontWeight: 800, color: "#1E3A5F", marginBottom: "2.5vh", lineHeight: 1.2 }}>Open Standards</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start" }}>
                <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#94A3B8", borderRadius: "50%", marginTop: "0.6vh", flexShrink: 0 }} />
                <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.4 }}>Cross-chain portability — bring ProofPath credentials to any EVM network</div>
              </div>
              <div style={{ display: "flex", gap: "1vw", alignItems: "flex-start" }}>
                <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#94A3B8", borderRadius: "50%", marginTop: "0.6vh", flexShrink: 0 }} />
                <div style={{ fontSize: "1vw", color: "#64748B", lineHeight: 1.4 }}>W3C Verifiable Credential standard compatibility for global interoperability</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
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
