import { NextRequest, NextResponse } from "next/server";
import { addEnquiry, getEnquiries } from "@/lib/store";
import { EnquirySubmission } from "@/lib/types";

export async function GET() {
  const enquiries = await getEnquiries();
  return NextResponse.json(enquiries);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot spam protection
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields (Name, Email, Phone, Message)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const submission: EnquirySubmission = {
      id: `enq-${Date.now()}`,
      type: body.type === "quote" || body.type === "product" ? body.type : "contact",
      name,
      company: body.company ? String(body.company).trim() : undefined,
      email,
      phone,
      productName: body.productName ? String(body.productName).trim() : undefined,
      quantity: body.quantity ? String(body.quantity).trim() : undefined,
      message,
      attachmentPath: body.attachmentPath ? String(body.attachmentPath).trim() : undefined,
      createdAt: new Date().toISOString(),
    };

    await addEnquiry(submission);
    return NextResponse.json({ ok: true, id: submission.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to process enquiry." }, { status: 400 });
  }
}
