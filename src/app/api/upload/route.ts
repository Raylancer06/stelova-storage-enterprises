import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGES_DIR = path.join(process.cwd(), "public", "images");

export async function GET() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const uploadFiles = await fs.readdir(UPLOAD_DIR).catch(() => []);
  const imageFiles = await fs.readdir(IMAGES_DIR).catch(() => []);

  const assets = [
    ...imageFiles
      .filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f))
      .map((f) => `/images/${f}`),
    ...uploadFiles
      .filter((f) => /\.(png|jpe?g|webp|svg|pdf)$/i.test(f))
      .map((f) => `/uploads/${f}`),
  ];

  return NextResponse.json({ assets });
}

export async function POST(req: NextRequest) {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "File exceeds 10MB limit." }, { status: 400 });
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${Date.now()}-${safeName}`;
    const bytes = await file.arrayBuffer();
    await fs.writeFile(path.join(UPLOAD_DIR, filename), Buffer.from(bytes));

    return NextResponse.json({ url: `/uploads/${filename}`, filename });
  } catch {
    return NextResponse.json({ error: "File upload failed." }, { status: 500 });
  }
}
