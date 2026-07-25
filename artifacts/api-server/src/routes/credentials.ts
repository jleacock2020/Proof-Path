import { Router, type IRouter } from "express";
import { eq, desc, and, sql } from "drizzle-orm";
import { db, credentialsTable, organizationsTable, recipientsTable, verificationsTable } from "@workspace/db";
import {
  IssueCredentialBody,
  ListCredentialsQueryParams,
  GetCredentialParams,
  RevokeCredentialParams,
  RevokeCredentialBody,
} from "@workspace/api-zod";
import crypto from "crypto";

const router: IRouter = Router();

// Helper to build a full credential response with org/recipient info
async function buildCredentialResponse(cred: typeof credentialsTable.$inferSelect) {
  const [org] = await db
    .select()
    .from(organizationsTable)
    .where(eq(organizationsTable.id, cred.organizationId));
  const [recipient] = await db
    .select()
    .from(recipientsTable)
    .where(eq(recipientsTable.id, cred.recipientId));

  return {
    ...cred,
    organizationName: org?.name ?? "",
    recipientName: recipient?.name ?? "",
    recipientWallet: recipient?.walletAddress ?? "",
    issuedAt: cred.issuedAt?.toISOString() ?? new Date().toISOString(),
    expiresAt: cred.expiresAt?.toISOString() ?? null,
    revokedAt: cred.revokedAt?.toISOString() ?? null,
    createdAt: cred.createdAt?.toISOString() ?? new Date().toISOString(),
  };
}

// GET /credentials/recent — must be before /:id
router.get("/credentials/recent", async (_req, res): Promise<void> => {
  const creds = await db
    .select()
    .from(credentialsTable)
    .orderBy(desc(credentialsTable.createdAt))
    .limit(10);

  const results = await Promise.all(creds.map(buildCredentialResponse));
  res.json(results);
});

router.get("/credentials", async (req, res): Promise<void> => {
  const params = ListCredentialsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const conditions = [];
  if (params.data.organizationId != null) {
    conditions.push(eq(credentialsTable.organizationId, params.data.organizationId));
  }
  if (params.data.recipientId != null) {
    conditions.push(eq(credentialsTable.recipientId, params.data.recipientId));
  }
  if (params.data.status) {
    conditions.push(eq(credentialsTable.status, params.data.status));
  }

  const creds =
    conditions.length > 0
      ? await db
          .select()
          .from(credentialsTable)
          .where(and(...conditions))
          .orderBy(desc(credentialsTable.createdAt))
      : await db.select().from(credentialsTable).orderBy(desc(credentialsTable.createdAt));

  const results = await Promise.all(creds.map(buildCredentialResponse));
  res.json(results);
});

router.post("/credentials", async (req, res): Promise<void> => {
  const parsed = IssueCredentialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  // Simulate Monad blockchain tx hash
  const txHash =
    "0x" + crypto.randomBytes(32).toString("hex");
  const tokenId = String(Math.floor(Math.random() * 1000000));

  const issuedAt = parsed.data.issuedAt ? new Date(parsed.data.issuedAt) : new Date();
  const expiresAt = parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : undefined;

  const [cred] = await db
    .insert(credentialsTable)
    .values({
      title: parsed.data.title,
      description: parsed.data.description,
      credentialType: parsed.data.credentialType,
      organizationId: parsed.data.organizationId,
      recipientId: parsed.data.recipientId,
      skills: parsed.data.skills,
      grade: parsed.data.grade,
      issuedAt,
      expiresAt,
      blockchainTxHash: txHash,
      blockchainTokenId: tokenId,
      status: "active",
    })
    .returning();

  const result = await buildCredentialResponse(cred);
  res.status(201).json(result);
});

router.get("/credentials/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetCredentialParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [cred] = await db
    .select()
    .from(credentialsTable)
    .where(eq(credentialsTable.id, params.data.id));

  if (!cred) {
    res.status(404).json({ error: "Credential not found" });
    return;
  }

  const result = await buildCredentialResponse(cred);
  res.json(result);
});

router.post("/credentials/:id/revoke", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = RevokeCredentialParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = RevokeCredentialBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [cred] = await db
    .update(credentialsTable)
    .set({
      status: "revoked",
      revokedAt: new Date(),
      revokeReason: body.data.reason,
    })
    .where(eq(credentialsTable.id, params.data.id))
    .returning();

  if (!cred) {
    res.status(404).json({ error: "Credential not found" });
    return;
  }

  const result = await buildCredentialResponse(cred);
  res.json(result);
});

export default router;
