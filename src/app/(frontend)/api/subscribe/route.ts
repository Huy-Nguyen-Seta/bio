import { NextResponse } from "next/server";
import { getPayloadClient } from "@/cms/getPayloadClient";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const e = String(email ?? "").trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(e)) return NextResponse.json({ ok: false }, { status: 400 });
    const payload = await getPayloadClient();
    const found = await payload.find({ collection: "subscribers", where: { email: { equals: e } }, limit: 1, depth: 0 });
    if (!found.docs[0]) await payload.create({ collection: "subscribers", data: { email: e }, overrideAccess: true });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
