import { NextResponse } from "next/server";
import { getPayloadClient } from "@/cms/getPayloadClient";

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const name = String(b.name ?? "").trim();
    const email = String(b.email ?? "").trim();
    const tel = String(b.tel ?? "").trim();
    const message = String(b.message ?? "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[0-9 +().-]{8,}$/.test(tel) || !message) {
      return NextResponse.json({ ok: false, error: "Dữ liệu chưa hợp lệ" }, { status: 400 });
    }
    const payload = await getPayloadClient();
    await payload.create({
      collection: "contact-messages",
      data: { name, email, tel, subject: String(b.title ?? "").trim(), message },
      overrideAccess: true,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Không gửi được, vui lòng thử lại" }, { status: 500 });
  }
}
