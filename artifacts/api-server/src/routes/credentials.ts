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
import { sanitizeObject, formatZodError } from "../lib/sanitize";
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
    res.status(400).json({ error: formatZodError(params.error) });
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
    res.status(400).json({ error: formatZodError(parsed.error) });
    return;
  }

  // Sanitize all string inputs to prevent stored XSS
  const data = sanitizeObject(parsed.data);

  // Validate referenced org and recipient exist
  const [org] = await db
    .select({ id: organizationsTable.id })
    .from(organizationsTable)
    .where(eq(organizationsTable.id, data.organizationId));
  if (!org) {
    res.status(400).json({ error: "organizationId: Organization not found" });
    return;
  }

  const [recipient] = await db
    .select({ id: recipientsTable.id })
    .from(recipientsTable)
    .where(eq(recipientsTable.id, data.recipientId));
  if (!recipient) {
    res.status(400).json({ error: "recipientId: Recipient not found" });
    return;
  }

  // Simulate Monad blockchain tx hash
  const txHash = "0x" + crypto.randomBytes(32).toString("hex");
  const tokenId = String(Math.floor(Math.random() * 1000000));

  const issuedAt = data.issuedAt ? new Date(data.issuedAt) : new Date();
  const expiresAt = data.expiresAt ? new Date(data.expiresAt) : undefined;

  const [cred] = await db
    .insert(credentialsTable)
    .values({
      title: data.title,
      description: data.description,
      credentialType: data.credentialType,
      organizationId: data.organizationId,
      recipientId: data.recipientId,
      skills: data.skills,
      grade: data.grade,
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
    res.status(400).json({ error: "id: Must be a valid integer" });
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
    res.status(400).json({ error: "id: Must be a valid integer" });
    return;
  }

  const body = RevokeCredentialBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: formatZodError(body.error) });
    return;
  }

  // Check the credential exists and is revocable
  const [existing] = await db
    .select({ status: credentialsTable.status })
    .from(credentialsTable)
    .where(eq(credentialsTable.id, params.data.id));

  if (!existing) {
    res.status(404).json({ error: "Credential not found" });
    return;
  }
  if (existing.status === "revoked") {
    res.status(409).json({ error: "Credential is already revoked" });
    return;
  }

  const [cred] = await db
    .update(credentialsTable)
    .set({
      status: "revoked",
      revokedAt: new Date(),
      revokeReason: sanitizeObject(body.data.reason),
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
