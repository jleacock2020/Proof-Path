import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { credentialsTable } from "./credentials";

export const verificationsTable = pgTable("verifications", {
  id: serial("id").primaryKey(),
  credentialId: integer("credential_id").notNull().references(() => credentialsTable.id),
  verifierEmail: text("verifier_email"),
  result: text("result").notNull(), // valid, revoked, expired, not_found
  verifiedAt: timestamp("verified_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertVerificationSchema = createInsertSchema(verificationsTable).omit({
  id: true,
  verifiedAt: true,
});

export type InsertVerification = z.infer<typeof insertVerificationSchema>;
export type Verification = typeof verificationsTable.$inferSelect;
