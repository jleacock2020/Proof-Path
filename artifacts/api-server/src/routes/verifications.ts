import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, credentialsTable, verificationsTable, organizationsTable, recipientsTable } from "@workspace/db";
import { VerifyCredentialBody, ListVerificationsQueryParams } from "@workspace/api-zod";
import { sanitizeObject, formatZodError } from "../lib/sanitize";

const router: IRouter = Router();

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

router.post("/verify", async (req, res): Promise<void> => {
  const parsed = VerifyCredentialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: formatZodError(parsed.error) });
    return;
  }

  const data = sanitizeObject(parsed.data);

  let cred: typeof credentialsTable.$inferSelect | undefined;

  if (data.credentialId != null) {
    const [found] = await db
      .select()
      .from(credentialsTable)
      .where(eq(credentialsTable.id, data.credentialId));
    cred = found;
  } else if (data.txHash) {
    const [found] = await db
      .select()
      .from(credentialsTable)
      .where(eq(credentialsTable.blockchainTxHash, data.txHash));
    cred = found;
  }

  if (!cred) {
    res.json({
      valid: false,
      status: "not_found",
      message: "No credential found with the provided ID or transaction hash.",
    });
    return;
  }

  // Determine validity
  let result: string;
  let valid = false;
  let message = "";

  if (cred.status === "revoked") {
    result = "revoked";
    message = `This credential was revoked${cred.revokeReason ? ": " + cred.revokeReason : "."}`;
  } else if (cred.expiresAt && cred.expiresAt < new Date()) {
    result = "expired";
    message = "This credential has expired.";
  } else if (cred.status === "active") {
    result = "valid";
    valid = true;
    message = "This credential is valid and has been verified on the Monad blockchain.";
  } else {
    result = "invalid";
    message = "This credential could not be verified.";
  }

  // Record the verification
  await db.insert(verificationsTable).values({
    credentialId: cred.id,
    verifierEmail: data.verifierEmail ?? null,
    result,
  });

  const credResponse = await buildCredentialResponse(cred);

  res.json({ valid, status: result, message, credential: credResponse });
});

router.get("/verifications", async (req, res): Promise<void> => {
  const params = ListVerificationsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: formatZodError(params.error) });
    return;
  }

  const rows = params.data.credentialId
    ? await db
        .select()
        .from(verificationsTable)
        .where(eq(verificationsTable.credentialId, params.data.credentialId))
        .orderBy(desc(verificationsTable.verifiedAt))
    : await db
        .select()
        .from(verificationsTable)
        .orderBy(desc(verificationsTable.verifiedAt))
        .limit(50);

  const result = rows.map((v) => ({
    ...v,
    verifiedAt: v.verifiedAt?.toISOString() ?? new Date().toISOString(),
  }));

  res.json(result);
});

export default router;
