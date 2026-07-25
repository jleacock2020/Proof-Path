export default function Slide09ForOrganizations() {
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
          <div>FOR ORGANIZATIONS</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>For Organizations</div>
        <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: "0 0 3vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Issue Credentials in Seconds</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Register once with a Monad wallet — no KYC friction, no approval queue</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Issue certificates, course completions, professional training badges, and licenses</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Set expiry dates and skill tags on every credential</div>
          </div>
          <div style={{ display: "flex", gap: "1.2vw", alignItems: "flex-start" }}>
            <div style={{ width: "0.5vw", height: "0.5vw", backgroundColor: "#0D9488", borderRadius: "50%", marginTop: "0.8vh", flexShrink: 0 }} />
            <div style={{ fontSize: "1.1vw", color: "#475569", lineHeight: 1.5 }}>Track how many employers have verified each credential in real time</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "3vh 2.5vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "1.5vh", marginBottom: "2vh" }}>Demo Organizations</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh", flex: 1, justifyContent: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5vh 1.5vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F" }}>Coursera Learning Institute</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>Online learning certifications</div>
              </div>
              <div style={{ display: "flex", gap: "0.5vw", alignItems: "center" }}>
                <div style={{ width: "0.6vw", height: "0.6vw", backgroundColor: "#0D9488", borderRadius: "50%" }} />
                <div style={{ fontSize: "0.85vw", color: "#0D9488", fontWeight: 600 }}>Verified</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5vh 1.5vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F" }}>AWS Training & Certification</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>Cloud infrastructure training</div>
              </div>
              <div style={{ display: "flex", gap: "0.5vw", alignItems: "center" }}>
                <div style={{ width: "0.6vw", height: "0.6vw", backgroundColor: "#0D9488", borderRadius: "50%" }} />
                <div style={{ fontSize: "0.85vw", color: "#0D9488", fontWeight: 600 }}>Verified</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5vh 1.5vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F" }}>Monad Developer Academy</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>Blockchain development</div>
              </div>
              <div style={{ display: "flex", gap: "0.5vw", alignItems: "center" }}>
                <div style={{ width: "0.6vw", height: "0.6vw", backgroundColor: "#0D9488", borderRadius: "50%" }} />
                <div style={{ fontSize: "0.85vw", color: "#0D9488", fontWeight: 600 }}>Verified</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5vh 1.5vw", background: "#F8FAFC", borderRadius: "0.8vw", border: "1px solid #E2E8F0" }}>
              <div>
                <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#1E3A5F" }}>TechSkills Pro</div>
                <div style={{ fontSize: "0.9vw", color: "#64748B", marginTop: "0.3vh" }}>Professional tech training</div>
              </div>
              <div style={{ display: "flex", gap: "0.5vw", alignItems: "center" }}>
                <div style={{ width: "0.6vw", height: "0.6vw", backgroundColor: "#94A3B8", borderRadius: "50%" }} />
                <div style={{ fontSize: "0.85vw", color: "#94A3B8", fontWeight: 600 }}>Pending</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 9</span>
        </div>
      </div>
    </div>
  );
}
