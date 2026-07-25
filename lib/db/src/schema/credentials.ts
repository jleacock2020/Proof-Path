import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { organizationsTable } from "./organizations";
import { recipientsTable } from "./recipients";

export const credentialsTable = pgTable("credentials", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  credentialType: text("credential_type").notNull(), // certificate, course, training, badge, etc.
  status: text("status").notNull().default("active"), // active, revoked, expired
  organizationId: integer("organization_id").notNull().references(() => organizationsTable.id),
  recipientId: integer("recipient_id").notNull().references(() => recipientsTable.id),
  blockchainTxHash: text("blockchain_tx_hash").notNull(),
  blockchainTokenId: text("blockchain_token_id"),
  skills: text("skills"),
  grade: text("grade"),
  issuedAt: timestamp("issued_at", { withTimezone: true }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  revokeReason: text("revoke_reason"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertCredentialSchema = createInsertSchema(credentialsTable).omit({
  id: true,
  status: true,
  blockchainTxHash: true,
  blockchainTokenId: true,
  revokedAt: true,
  revokeReason: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCredential = z.infer<typeof insertCredentialSchema>;
export type Credential = typeof credentialsTable.$inferSelect;
