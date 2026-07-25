export default function Slide15TechArchitecture() {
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
          <div>TECHNICAL ARCHITECTURE</div>
          <div>2026</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "1.1vw", fontWeight: 600, color: "#0D9488", marginBottom: "1.5vh", textTransform: "uppercase", letterSpacing: "0.05em" }}>Technical Architecture</div>
        <h2 style={{ fontSize: "3.5vw", fontWeight: 800, margin: "0 0 2.5vh 0", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Built for Scale</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div style={{ background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>Frontend</div>
            <div style={{ fontSize: "1vw", color: "#475569" }}>React + Vite, TanStack Query, Framer Motion, Wouter routing</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>API</div>
            <div style={{ fontSize: "1vw", color: "#475569" }}>Express 5 on Node.js 24, contract-first OpenAPI spec, Zod validation</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>Database</div>
            <div style={{ fontSize: "1vw", color: "#475569" }}>PostgreSQL + Drizzle ORM — organizations, recipients, credentials, verifications</div>
          </div>
          <div style={{ background: "#1E3A5F", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.15)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>Blockchain</div>
            <div style={{ fontSize: "1vw", color: "rgba(255,255,255,0.8)" }}>Monad EVM — tx hash anchored to every issued credential</div>
          </div>
          <div style={{ background: "#FFFFFF", padding: "1.8vh 1.8vw", borderRadius: "0.8vw", border: "1px solid #E2E8F0", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)" }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 600, color: "#0D9488", textTransform: "uppercase", marginBottom: "0.5vh" }}>Monorepo</div>
            <div style={{ fontSize: "1vw", color: "#475569" }}>pnpm workspaces with shared API client, Zod schemas, and DB lib</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", padding: "4vh 3vw", borderRadius: "1vw", border: "1px solid #E2E8F0", height: "100%", boxSizing: "border-box", boxShadow: "0 0.5vw 1.5vw rgba(30,58,95,0.05)", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#1E3A5F", borderBottom: "1px solid #E2E8F0", paddingBottom: "1.5vh", marginBottom: "2.5vh" }}>Data Model</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh", flex: 1, justifyContent: "center" }}>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4" }}>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#0D9488" }}>organizations</div>
              <div style={{ fontSize: "0.85vw", color: "#64748B", marginTop: "0.3vh" }}>name, walletAddress, verified, description</div>
            </div>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4" }}>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#0D9488" }}>recipients</div>
              <div style={{ fontSize: "0.85vw", color: "#64748B", marginTop: "0.3vh" }}>name, email, walletAddress</div>
            </div>
            <div style={{ padding: "1.5vh 1.5vw", background: "#1E3A5F", borderRadius: "0.8vw" }}>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#0D9488" }}>credentials</div>
              <div style={{ fontSize: "0.85vw", color: "rgba(255,255,255,0.7)", marginTop: "0.3vh" }}>title, type, status, blockchainTxHash, issuedAt, expiresAt</div>
            </div>
            <div style={{ padding: "1.5vh 1.5vw", background: "#F0FDF9", borderRadius: "0.8vw", border: "1px solid #99F6E4" }}>
              <div style={{ fontSize: "1vw", fontWeight: 600, color: "#0D9488" }}>verifications</div>
              <div style={{ fontSize: "0.85vw", color: "#64748B", marginTop: "0.3vh" }}>credentialId, verifierEmail, result, verifiedAt</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "2vh", fontSize: "0.9vw", color: "#94A3B8", fontWeight: 500 }}>
        <div>ProofPath, Inc.</div>
        <div style={{ display: "flex", gap: "1vw" }}>
          <span>Monad Blockchain</span>
          <span>•</span>
          <span>Slide 15</span>
        </div>
      </div>
    </div>
  );
}
