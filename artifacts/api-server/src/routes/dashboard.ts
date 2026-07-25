import { Router, type IRouter } from "express";
import { count, eq, desc, sql } from "drizzle-orm";
import {
  db,
  organizationsTable,
  recipientsTable,
  credentialsTable,
  verificationsTable,
} from "@workspace/db";

const router: IRouter = Router();

router.get("/dashboard/stats", async (_req, res): Promise<void> => {
  const [[totalCreds], [totalOrgs], [totalRecips], [totalVers], [activeCreds], [revokedCreds]] =
    await Promise.all([
      db.select({ value: count() }).from(credentialsTable),
      db.select({ value: count() }).from(organizationsTable),
      db.select({ value: count() }).from(recipientsTable),
      db.select({ value: count() }).from(verificationsTable),
      db
        .select({ value: count() })
        .from(credentialsTable)
        .where(eq(credentialsTable.status, "active")),
      db
        .select({ value: count() })
        .from(credentialsTable)
        .where(eq(credentialsTable.status, "revoked")),
    ]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [verToday] = await db
    .select({ value: count() })
    .from(verificationsTable)
    .where(sql`${verificationsTable.verifiedAt} >= ${today}`);

  res.json({
    totalCredentials: Number(totalCreds.value),
    totalOrganizations: Number(totalOrgs.value),
    totalRecipients: Number(totalRecips.value),
    totalVerifications: Number(totalVers.value),
    activeCredentials: Number(activeCreds.value),
    revokedCredentials: Number(revokedCreds.value),
    verificationsToday: Number(verToday.value),
  });
});

router.get("/dashboard/activity", async (_req, res): Promise<void> => {
  const recentCreds = await db
    .select()
    .from(credentialsTable)
    .innerJoin(organizationsTable, eq(credentialsTable.organizationId, organizationsTable.id))
    .innerJoin(recipientsTable, eq(credentialsTable.recipientId, recipientsTable.id))
    .orderBy(desc(credentialsTable.createdAt))
    .limit(5);

  const recentVers = await db
    .select()
    .from(verificationsTable)
    .innerJoin(credentialsTable, eq(verificationsTable.credentialId, credentialsTable.id))
    .orderBy(desc(verificationsTable.verifiedAt))
    .limit(5);

  const activity = [
    ...recentCreds.map((row) => ({
      id: `cred-${row.credentials.id}`,
      type: "issued",
      title: `Credential Issued`,
      description: `${row.organizations.name} issued "${row.credentials.title}" to ${row.recipients.name}`,
      timestamp: row.credentials.createdAt?.toISOString() ?? new Date().toISOString(),
    })),
    ...recentVers.map((row) => ({
      id: `ver-${row.verifications.id}`,
      type: "verified",
      title: `Credential Verified`,
      description: `"${row.credentials.title}" was verified — ${row.verifications.result}`,
      timestamp: row.verifications.verifiedAt?.toISOString() ?? new Date().toISOString(),
    })),
  ]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  res.json(activity);
});

export default router;
