export default function Slide08ThreeRoles() {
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
          <div>PLATFORM OVERVIEW</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "3vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Three Roles, One Platform</div>
          <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Every Stakeholder Served</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2.5vw", flex: 1 }}>
          <div style={{ background: "#FFFFFF", padding: "4vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "5vw", height: "5vw", background: "rgba(13,148,136,0.08)", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2.5vh" }}>
              <div style={{ width: "2.5vw", height: "2.5vw", backgroundColor: "#0D9488", borderRadius: "0.5vw" }} />
            </div>
            <div style={{ fontSize: "1.5vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.8vh" }}>Organizations</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "2vh" }}>Issuers</div>
            <div style={{ fontSize: "1.05vw", color: "#64748B", lineHeight: 1.6 }}>Training providers, universities, bootcamps, and certification bodies — they create and publish tamper-resistant credentials on the Monad blockchain.</div>
          </div>

          <div style={{ background: "#1E3A5F", padding: "4vh 2.5vw", borderRadius: "1vw", boxShadow: "0 1vw 3vw rgba(30,58,95,0.2)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "5vw", height: "5vw", background: "rgba(13,148,136,0.2)", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2.5vh" }}>
              <div style={{ width: "2.5vw", height: "2.5vw", backgroundColor: "#0D9488", borderRadius: "50%" }} />
            </div>
            <div style={{ fontSize: "1.5vw", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.8vh" }}>Recipients</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "2vh" }}>Credential Holders</div>
            <div style={{ fontSize: "1.05vw", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>Learners, employees, and professionals — they receive and own their credential record tied to their Monad wallet address.</div>
          </div>

          <div style={{ background: "#FFFFFF", padding: "4vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
            <div style={{ width: "5vw", height: "5vw", background: "rgba(13,148,136,0.08)", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2.5vh" }}>
              <div style={{ width: "2.5vw", height: "0.3vw", backgroundColor: "#0D9488", borderRadius: "2px" }} />
            </div>
            <div style={{ fontSize: "1.5vw", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.8vh" }}>Verifiers</div>
            <div style={{ fontSize: "0.9vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "2vh" }}>Employers & HR Teams</div>
            <div style={{ fontSize: "1.05vw", color: "#64748B", lineHeight: 1.6 }}>Employers, HR teams, and background-check services — they verify credentials instantly with zero friction and no account required.</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 8</span>
        </div>
      </div>
    </div>
  );
}
