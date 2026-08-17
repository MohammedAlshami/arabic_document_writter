import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL ?? "");

export interface DocumentRecord {
  id: string;
  title: string;
  content: string;
  messages: unknown;
  createdAt: Date;
}

export async function createDocument(
  title: string,
  content: string,
  messages: unknown
): Promise<DocumentRecord> {
  const rows = (await sql`
    INSERT INTO "Document" (id, title, content, messages, "createdAt")
    VALUES (${crypto.randomUUID()}, ${title}, ${content}, ${JSON.stringify(messages ?? [])}, ${new Date()})
    RETURNING *
  `) as DocumentRecord[];
  return rows[0];
}

export async function listDocuments(): Promise<DocumentRecord[]> {
  return (await sql`SELECT * FROM "Document" ORDER BY "createdAt" DESC`) as DocumentRecord[];
}