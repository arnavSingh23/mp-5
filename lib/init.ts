import { getDb } from "./mongodb";

export async function ensureIndexes() {
    const db = await getDb();
    await db.collection("links").createIndex({ alias: 1 }, { unique: true });
}
