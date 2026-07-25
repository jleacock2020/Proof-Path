export default function Slide12CredentialTypes() {
  const types = [
    {
      name: "Certification",
      count: 15,
      desc: "Vendor or industry exam proving mastery of a specific technology or discipline",
      examples: "CompTIA Security+, AWS SA-Pro, CCNA, PMP, CSM",
      accent: "#0D9488",
    },
    {
      name: "Certificate",
      count: 11,
      desc: "Formal credential from an accredited issuer for a structured programme",
      examples: "Google Data Analytics, HubSpot Inbound, Azure Fundamentals",
      accent: "#0D9488",
    },
    {
      name: "Professional Training",
      count: 9,
      desc: "Skills-based workplace training with a recorded competency outcome",
      examples: "TensorFlow, Kubernetes, Solidity, OSHA 30-hr, HIPAA Compliance",
      accent: "#0D9488",
    },
    {
      name: "Course Completion",
      count: 5,
      desc: "Verified completion of a structured learning programme",
      examples: "ML Specialisation, Deep Learning, Harvard CS50",
      accent: "#0D9488",
    },
    {
      name: "Degree",
      count: 5,
      desc: "Academic degree from an accredited university or institution",
      examples: "B.Sc. Computer Science, M.Sc. Data Science, MBA, PhD AI",
      accent: "#0F766E",
    },
    {
      name: "Accreditation",
      count: 4,
      desc: "Third-party validation of professional standards compliance",
      examples: "ISO 9001, ISO 27001, SHRM-CP, CFA Level I",
      accent: "#0F766E",
    },
    {
      name: "Badge",
      count: 4,
      desc: "Micro-credential for a specific competency or discrete achievement",
      examples: "freeCodeCamp, AWS Cloud Quest, Monad dApp Developer",
      accent: "#0F766E",
    },
    {
      name: "Diploma",
      count: 3,
      desc: "Extended programme credential bridging vocational and degree-level study",
      examples: "Full-Stack Dev, Digital Marketing, Project Management",
      accent: "#0F766E",
    },
    {
      name: "License",
      count: 1,
      desc: "Time-bound authorisation to practice a regulated activity or profession",
      examples: "FINRA Series 7",
      accent: "#0F766E",
    },
  ];

  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      backgroundColor: "#FAFBFC",
      fontFamily: "'Inter', sans-serif",
      padding: "4vh 4vw",
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr",
      gridTemplateRows: "auto auto 1fr auto",
      gap: "2.5vh",
      color: "#1E3A5F"
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: "2vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "2vw", height: "2vw", backgroundColor: "#0D9488", borderRadius: "0.4vw" }} />
          <div style={{ fontSize: "1.2vw", fontWeight: 700, letterSpacing: "0.02em" }}>PROOFPATH</div>
        </div>
        <div style={{ display: "flex", gap: "2vw", fontSize: "1vw", fontWeight: 500, color: "#64748B" }}>
          <div>CREDENTIAL TYPES</div>
          <div>2026</div>
        </div>
      </div>

      {/* Title row */}
      <div>
        <div style={{ fontSize: "1vw", fontWeight: 600, color: "#0D9488", marginBottom: "0.8vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>9 Supported Types · 57 Credentials On-Chain</div>
        <h2 style={{ fontSize: "3vw", fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: "-0.02em" }}>One Platform, Every Credential</h2>
      </div>

      {/* 3×3 grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(3, 1fr)", gap: "1.2vw" }}>
        {types.map((t) => (
          <div key={t.name} style={{
            background: "#FFFFFF",
            padding: "1.8vh 1.5vw",
            borderRadius: "0.8vw",
            border: "1px solid #E2E8F0",
            borderTop: `3px solid ${t.accent}`,
            boxShadow: "0 0.3vw 1vw rgba(30,58,95,0.05)",
            display: "flex",
            flexDirection: "column",
            gap: "0.5vh",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: "1.05vw", fontWeight: 700, color: "#1E3A5F" }}>{t.name}</div>
              <div style={{ fontSize: "0.85vw", fontWeight: 700, color: t.accent, background: `rgba(13,148,136,0.08)`, padding: "0.2vh 0.5vw", borderRadius: "2vw" }}>{t.count}</div>
            </div>
            <div style={{ fontSize: "0.85vw", color: "#64748B", lineHeight: 1.4 }}>{t.desc}</div>
            <div style={{ fontSize: "0.75vw", color: "#94A3B8", fontStyle: "italic", marginTop: "auto" }}>{t.examples}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "1.5vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 12</span>
        </div>
      </div>
    </div>
  );
}
