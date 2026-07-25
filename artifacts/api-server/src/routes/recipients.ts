import { Router, type IRouter } from "express";
import { eq, count } from "drizzle-orm";
import { db, recipientsTable, credentialsTable } from "@workspace/db";
import {
  CreateRecipientBody,
  GetRecipientParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/recipients", async (req, res): Promise<void> => {
  const recipients = await db.select().from(recipientsTable).orderBy(recipientsTable.createdAt);

  const withCounts = await Promise.all(
    recipients.map(async (r) => {
      const [{ value }] = await db
        .select({ value: count() })
        .from(credentialsTable)
        .where(eq(credentialsTable.recipientId, r.id));
      return { ...r, credentialCount: Number(value) };
    }),
  );

  res.json(withCounts);
});

router.post("/recipients", async (req, res): Promise<void> => {
  const parsed = CreateRecipientBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [recipient] = await db.insert(recipientsTable).values(parsed.data).returning();
  res.status(201).json({ ...recipient, credentialCount: 0 });
});

router.get("/recipients/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetRecipientParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [recipient] = await db
    .select()
    .from(recipientsTable)
    .where(eq(recipientsTable.id, params.data.id));

  if (!recipient) {
    res.status(404).json({ error: "Recipient not found" });
    return;
  }

  const [{ value }] = await db
    .select({ value: count() })
    .from(credentialsTable)
    .where(eq(credentialsTable.recipientId, recipient.id));

  res.json({ ...recipient, credentialCount: Number(value) });
});

export default router;
