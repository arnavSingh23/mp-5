import {NextResponse} from "next/server";
import {getDb} from "@/lib/mongodb";

export async function GET(_req: Request, ctx: { params: Promise<{ alias: string }> }) {
    const {alias} = await ctx.params;

    const db = await getDb();
    const doc = await db.collection("links").findOne({alias});

    if (!doc) {
        return new Response("Alias not found", {status: 404});
    }

    return NextResponse.redirect(doc.url as string, 302);
}
