export default function Slide11ForEmployers() {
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
          <div>FOR EMPLOYERS</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>For Employers</div>
        <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: "0 0 3vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Verify in Under a Second</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Paste a credential ID or Monad transaction hash into the verification portal</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Receive an instant VALID / REVOKED / EXPIRED / NOT FOUND result</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>See full credential details: issuing org, recipient wallet, skills, issue date, expiry</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Every verification is logged — full audit trail for compliance teams</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>No account required to verify — open and public by design</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "1.5vh", marginBottom: "2vh" }}>Verification Results</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh", flex: 1, justifyContent: "center" }}>
            <div style={{ padding: "2vh 1.8vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#0D9488" }}>VALID</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>AWS Solutions Architect — Alex Chen</div>
              </div>
              <div style={{ width: "1.5vw", height: "1.5vw", background: "#0D9488", borderRadius: "50%" }} />
            </div>
            <div style={{ padding: "2vh 1.8vw", background: "#FFF8F0", borderRadius: "0.8vw", border: "1px solid #FED7AA", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#C2410C" }}>REVOKED</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>Cybersecurity Training — Sarah Kim</div>
              </div>
              <div style={{ width: "1.5vw", height: "1.5vw", background: "#EF4444", borderRadius: "50%" }} />
            </div>
            <div style={{ padding: "2vh 1.8vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#0D9488" }}>VALID</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>Monad Smart Contract Auditing — David Okafor</div>
              </div>
              <div style={{ width: "1.5vw", height: "1.5vw", background: "#0D9488", borderRadius: "50%" }} />
            </div>
            <div style={{ padding: "1.2vh 1.8vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: "0.9vw", color: "#64748B" }}>8 verifications logged — full audit trail available</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 11</span>
        </div>
      </div>
    </div>
  );
}
