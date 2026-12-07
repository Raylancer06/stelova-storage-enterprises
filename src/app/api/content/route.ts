import { NextRequest, NextResponse } from "next/server";
import { getSiteContent, saveSiteContent } from "@/lib/store";
import { SiteContent } from "@/lib/types";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(req: NextRequest) {
  try {
    const body = (await req.json()) as SiteContent;
    if (!body.companyName || !body.heroHeadline) {
      return NextResponse.json({ error: "Invalid content payload." }, { status: 400 });
    }
    await saveSiteContent(body);
    return NextResponse.json(body);
  } catch {
    return NextResponse.json({ error: "Failed to save content." }, { status: 400 });
  }
}
