import { pgTable, text, varchar, boolean, timestamp, uuid, jsonb, inet } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  cpf: varchar("cpf", { length: 14 }).notNull().unique(),
  nome_completo: varchar("nome_completo", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  telefone: varchar("telefone", { length: 20 }),
  cep: varchar("cep", { length: 10 }),
  rua: varchar("rua", { length: 255 }),
  numero: varchar("numero", { length: 20 }),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  endereco_completo: text("endereco_completo"),
  govbr_verified: boolean("govbr_verified").default(false),
  govbr_nivel_conta: varchar("govbr_nivel_conta", { length: 20 }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const contracts = pgTable("contracts", {
  id: uuid("id").defaultRandom().primaryKey(),
  user_id: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  contract_html: text("contract_html").notNull(),
  contract_pdf_url: text("contract_pdf_url"),
  status: varchar("status", { length: 50 }).default("pending"),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  signed_at: timestamp("signed_at", { withTimezone: true }),
  protocol_number: varchar("protocol_number", { length: 50 }).unique(),
  client_name: varchar("client_name").notNull().default(""),
  client_cpf: varchar("client_cpf").notNull().default(""),
  client_email: varchar("client_email").notNull().default(""),
  client_phone: varchar("client_phone"),
  access_token: uuid("access_token").defaultRandom().unique(),
  logo_url: text("logo_url"),
  logo_size: varchar("logo_size", { length: 20 }).default("medium"),
  logo_position: varchar("logo_position", { length: 20 }).default("center"),
  primary_color: varchar("primary_color", { length: 7 }),
  secondary_color: varchar("secondary_color", { length: 7 }),
  font_family: varchar("font_family", { length: 100 }),
  font_size: varchar("font_size", { length: 20 }),
  company_name: varchar("company_name", { length: 255 }),
  footer_text: text("footer_text"),
});

export const signatureLogs = pgTable("signature_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  contract_id: uuid("contract_id").references(() => contracts.id, { onDelete: "cascade" }),
  ip_address: varchar("ip_address", { length: 45 }).notNull(),
  user_agent: text("user_agent"),
  timestamp: timestamp("timestamp", { withTimezone: true }).notNull(),
  govbr_token_hash: varchar("govbr_token_hash", { length: 255 }),
  govbr_auth_time: timestamp("govbr_auth_time", { withTimezone: true }),
  signature_valid: boolean("signature_valid").default(true),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const auditTrail = pgTable("audit_trail", {
  id: uuid("id").defaultRandom().primaryKey(),
  contract_id: uuid("contract_id").references(() => contracts.id, { onDelete: "cascade" }),
  action: varchar("action", { length: 100 }).notNull(),
  user_id: uuid("user_id").references(() => users.id),
  metadata: jsonb("metadata"),
  timestamp: timestamp("timestamp", { withTimezone: true }).defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, created_at: true });

// Full contract schema (for POST)
export const insertContractSchema = z.object({
  user_id: z.string().uuid().nullable().optional(),
  contract_html: z.string(),
  contract_pdf_url: z.string().nullable().optional(),
  status: z.string().optional(),
  signed_at: z.union([z.instanceof(Date), z.string().datetime(), z.null()]).optional(),
  protocol_number: z.string().optional(),
  client_name: z.string(),
  client_cpf: z.string(),
  client_email: z.string(),
  client_phone: z.string().nullable().optional(),
  logo_url: z.string().nullable().optional(),
  logo_size: z.enum(["small", "medium", "large"]).optional(),
  logo_position: z.enum(["center", "left", "right"]).optional(),
  primary_color: z.string().nullable().optional(),
  secondary_color: z.string().nullable().optional(),
  font_family: z.string().nullable().optional(),
  font_size: z.string().nullable().optional(),
  company_name: z.string().nullable().optional(),
  footer_text: z.string().nullable().optional(),
}).transform((data: any) => ({
  ...data,
  signed_at: data.signed_at && typeof data.signed_at === 'string' ? new Date(data.signed_at) : data.signed_at
}));

// Partial contract schema (for PATCH)
export const insertContractPartialSchema = z.object({
  user_id: z.string().uuid().nullable().optional(),
  contract_html: z.string().optional(),
  contract_pdf_url: z.string().nullable().optional(),
  status: z.string().optional(),
  signed_at: z.union([z.instanceof(Date), z.string().datetime(), z.null()]).optional(),
  protocol_number: z.string().optional(),
  client_name: z.string().optional(),
  client_cpf: z.string().optional(),
  client_email: z.string().optional(),
  client_phone: z.string().nullable().optional(),
  logo_url: z.string().nullable().optional(),
  logo_size: z.enum(["small", "medium", "large"]).optional(),
  logo_position: z.enum(["center", "left", "right"]).optional(),
  primary_color: z.string().nullable().optional(),
  secondary_color: z.string().nullable().optional(),
  font_family: z.string().nullable().optional(),
  font_size: z.string().nullable().optional(),
  company_name: z.string().nullable().optional(),
  footer_text: z.string().nullable().optional(),
}).transform((data: any) => ({
  ...data,
  signed_at: data.signed_at && typeof data.signed_at === 'string' ? new Date(data.signed_at) : data.signed_at
}));

// Signature log schema
export const insertSignatureLogSchema = z.object({
  contract_id: z.string().uuid(),
  ip_address: z.string(),
  user_agent: z.string().optional(),
  timestamp: z.union([z.instanceof(Date), z.string().datetime()]),
  govbr_token_hash: z.string().nullable().optional(),
  govbr_auth_time: z.union([z.instanceof(Date), z.string().datetime(), z.null()]).optional(),
  signature_valid: z.boolean().optional(),
}).transform((data: any) => ({
  ...data,
  timestamp: typeof data.timestamp === 'string' ? new Date(data.timestamp) : data.timestamp,
  govbr_auth_time: data.govbr_auth_time && typeof data.govbr_auth_time === 'string' ? new Date(data.govbr_auth_time) : data.govbr_auth_time
}));

export const insertAuditTrailSchema = createInsertSchema(auditTrail).omit({ id: true, timestamp: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertContract = z.infer<typeof insertContractSchema>;
export type InsertSignatureLog = z.infer<typeof insertSignatureLogSchema>;
export type InsertAuditTrail = z.infer<typeof insertAuditTrailSchema>;

export type User = typeof users.$inferSelect;
export type Contract = typeof contracts.$inferSelect;
export type SignatureLog = typeof signatureLogs.$inferSelect;
export type AuditTrail = typeof auditTrail.$inferSelect;
