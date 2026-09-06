import { Router } from "express";
import { db, memoryTickets } from "@workspace/db";
import { ticketsTable, insertTicketSchema } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    if (db.isMock) {
      return res.json([...memoryTickets].sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime()));
    }
    const tickets = await db.select().from(ticketsTable).orderBy(desc(ticketsTable.createdAt));
    res.json(tickets);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to fetch tickets" });
  }
});

router.post("/", async (req, res) => {
  try {
    const validated = insertTicketSchema.parse(req.body);
    if (db.isMock) {
      const newTicket = { id: Math.random().toString(), createdAt: new Date(), ...validated };
      memoryTickets.push(newTicket as any);
      return res.status(201).json(newTicket);
    }
    const [ticket] = await db.insert(ticketsTable).values(validated).returning();
    res.status(201).json(ticket);
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    if (db.isMock) {
      const index = memoryTickets.findIndex(t => t.ticketId === id);
      if (index === -1) return res.status(404).json({ error: "Not found" });
      memoryTickets[index] = { ...memoryTickets[index], ...updateData };
      return res.json(memoryTickets[index]);
    }
    
    const [ticket] = await db
      .update(ticketsTable)
      .set(updateData)
      .where(eq(ticketsTable.ticketId, id))
      .returning();
    
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });
    res.json(ticket);
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to update ticket" });
  }
});

export default router;
