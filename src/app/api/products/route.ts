import { NextRequest, NextResponse } from "next/server";
import { getProducts, saveProducts } from "@/lib/store";
import { Product } from "@/lib/types";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<Product>;
    if (!body.name || !body.category) {
      return NextResponse.json(
        { error: "Product name and category are required." },
        { status: 400 }
      );
    }

    const products = await getProducts();
    const slug =
      body.slug?.trim() ||
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const existingIndex = products.findIndex(
      (p) => p.id === body.id || p.slug === slug
    );

    const productRecord: Product = {
      id: body.id || `prod-${slug}`,
      slug,
      name: body.name.trim(),
      category: body.category,
      shortDescription: body.shortDescription?.trim() || "",
      description: body.description?.trim() || "",
      images: body.images && body.images.length > 0 ? body.images : ["/images/pallet-rack.jpg"],
      features: body.features || [],
      applications: body.applications || [],
      specifications: body.specifications || [],
      relatedSlugs: body.relatedSlugs || [],
      seoTitle: body.seoTitle?.trim() || `${body.name} | STELOVA Storage Enterprises`,
      seoDescription: body.seoDescription?.trim() || body.shortDescription?.trim() || "",
      featured: Boolean(body.featured),
    };

    if (existingIndex >= 0) {
      products[existingIndex] = productRecord;
    } else {
      products.push(productRecord);
    }

    await saveProducts(products);
    return NextResponse.json(productRecord);
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Product id is required." }, { status: 400 });
  }
  const products = await getProducts();
  const filtered = products.filter((p) => p.id !== id);
  await saveProducts(filtered);
  return NextResponse.json({ deleted: id });
}
