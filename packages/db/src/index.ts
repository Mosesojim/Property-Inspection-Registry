import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

export let db: any;
export let pool: any;

// Memory fallback store
export let memoryTickets = [
  { id: '1', ticketId: 'FLT-2841', unit: '4B', building: 'North Quay', type: 'Water leak', detail: 'Water collecting beneath the kitchen sink cabinet.', urgency: 'Critical', technician: 'Marcus Reed', status: 'In progress', createdAt: new Date(), photo: 'water' },
  { id: '2', ticketId: 'FLT-2838', unit: '12A', building: 'North Quay', type: 'Heating', detail: 'Radiator in bedroom stays cold after reset.', urgency: 'High', technician: 'Aisha Cole', status: 'Assigned', createdAt: new Date() },
  { id: '3', ticketId: 'FLT-2834', unit: '8C', building: 'Harbour House', type: 'Electrical', detail: 'Hallway light flickers intermittently.', urgency: 'Normal', technician: 'Jon Bell', status: 'Routed', createdAt: new Date() },
];

try {
  if (process.env.DATABASE_URL) {
    const { Pool } = pg;
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle(pool, { schema });
  } else {
    throw new Error('No DB URL');
  }
} catch {
  console.warn('[AI Studio] Database not connected — using mock');
  db = {
    isMock: true
  };
  pool = { query: async () => ({ rows: [] }), connect: async () => ({ query: async () => ({ rows: [] }), release: () => {} }) };
}

export * from "./schema";
