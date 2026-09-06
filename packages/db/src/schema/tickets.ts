import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { z } from "zod";

export const ticketsTable = pgTable("tickets", {
  id: uuid("id").primaryKey().defaultRandom(),
  ticketId: varchar("ticket_id", { length: 20 }).notNull().unique(), // e.g. FLT-2841
  unit: text("unit").notNull(),
  building: text("building").notNull(),
  type: text("type").notNull(),
  detail: text("detail").notNull(),
  urgency: text("urgency").notNull(), // Low, Normal, High, Critical
  technician: text("technician").notNull().default("Unassigned"),
  status: text("status").notNull().default("Pending"), // Pending, Routed, Assigned, In progress, Resolved
  photo: text("photo"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTicketSchema = z.object({
  ticketId: z.string(),
  unit: z.string(),
  building: z.string(),
  type: z.string(),
  detail: z.string(),
  urgency: z.string(),
  technician: z.string().optional(),
  status: z.string().optional(),
  photo: z.string().nullable().optional(),
});
export type InsertTicket = z.infer<typeof insertTicketSchema>;
export type Ticket = typeof ticketsTable.$inferSelect;
