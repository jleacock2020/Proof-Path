import { Router, type IRouter } from "express";
import { eq, count, sql } from "drizzle-orm";
import { db, organizationsTable, credentialsTable, verificationsTable } from "@workspace/db";
import {
  CreateOrganizationBody,
  GetOrganizationParams,
  GetOrganizationStatsParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/organizations", async (req, res): Promise<void> => {
  const orgs = await db.select().from(organizationsTable).orderBy(organizationsTable.createdAt);

  const orgsWithCounts = await Promise.all(
    orgs.map(async (org) => {
      const [{ value }] = await db
        .select({ value: count() })
        .from(credentialsTable)
        .where(eq(credentialsTable.organizationId, org.id));
      return { ...org, credentialCount: Number(value) };
    }),
  );

  res.json(orgsWithCounts);
});

router.post("/organizations", async (req, res): Promise<void> => {
  const parsed = CreateOrganizationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [org] = await db.insert(organizationsTable).values(parsed.data).returning();
  res.status(201).json({ ...org, credentialCount: 0 });
});

router.get("/organizations/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetOrganizationParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [org] = await db
    .select()
    .from(organizationsTable)
    .where(eq(organizationsTable.id, params.data.id));

  if (!org) {
    res.status(404).json({ error: "Organization not found" });
    return;
  }

  const [{ value }] = await db
    .select({ value: count() })
    .from(credentialsTable)
    .where(eq(credentialsTable.organizationId, org.id));

  res.json({ ...org, credentialCount: Number(value) });
});

router.get("/organizations/:id/stats", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetOrganizationStatsParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const orgId = params.data.id;

  const [totalRow] = await db
    .select({ value: count() })
    .from(credentialsTable)
    .where(eq(credentialsTable.organizationId, orgId));

  const [activeRow] = await db
    .select({ value: count() })
    .from(credentialsTable)
    .where(eq(credentialsTable.organizationId, orgId))
    .where(eq(credentialsTable.status, "active"));

  const [revokedRow] = await db
    .select({ value: count() })
    .from(credentialsTable)
    .where(eq(credentialsTable.organizationId, orgId))
    .where(eq(credentialsTable.status, "revoked"));

  const credIds = await db
    .select({ id: credentialsTable.id })
    .from(credentialsTable)
    .where(eq(credentialsTable.organizationId, orgId));

  let totalVerifications = 0;
  if (credIds.length > 0) {
    const ids = credIds.map((c) => c.id);
    const [verRow] = await db
      .select({ value: count() })
      .from(verificationsTable)
      .where(sql`${verificationsTable.credentialId} = ANY(${sql.raw(`ARRAY[${ids.join(",")}]::int[]`)})`)
    totalVerifications = Number(verRow?.value ?? 0);
  }

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [recentRow] = await db
    .select({ value: count() })
    .from(credentialsTable)
    .where(eq(credentialsTable.organizationId, orgId))
    .where(sql`${credentialsTable.createdAt} >= ${sevenDaysAgo}`);

  res.json({
    totalIssued: Number(totalRow.value),
    activeCredentials: Number(activeRow.value),
    revokedCredentials: Number(revokedRow.value),
    totalVerifications,
    recentIssued: Number(recentRow.value),
  });
});

export default router;
