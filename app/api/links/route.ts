import {NextResponse} from "next/server";
import {getDb} from "@/lib/mongodb";

function isValidUrl(u: string) {
    try {
        new URL(u);
        return true;
    } catch {
        return false;
    }
}

export async function POST(req: Request) {
    const body = await req.json();
    const alias = String(body?.alias || "").trim();
    const url = String(body?.url || "").trim();

    if (!alias || !url) {
        return NextResponse.json({error: "alias and url are required"}, {status: 400});
    }
    if (!isValidUrl(url)) {
        return NextResponse.json({error: "Invalid URL"}, {status: 400});
    }

    const db = await getDb();

    const existing = await db.collection("links").findOne({alias});
    if (existing) {
        return NextResponse.json({error: "Alias already taken"}, {status: 409});
    }

    try {
        await db.collection("links").insertOne({alias, url});
        const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
        return NextResponse.json({ok: true, shortUrl: `${base}/${alias}`});
    } catch (e: any) {
        return NextResponse.json({error: "Server error"}, {status: 500});
    }
}
