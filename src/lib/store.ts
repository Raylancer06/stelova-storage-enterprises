import fs from "fs/promises";
import path from "path";
import { SEED_CONTENT, SEED_PRODUCTS } from "@/data/seed";
import { EnquirySubmission, Product, SiteContent } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

// In-memory fallback for read-only serverless environments (e.g. Vercel)
let memoryProducts: Product[] | null = null;
let memoryContent: SiteContent | null = null;
let memoryEnquiries: EnquirySubmission[] = [];

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Ignore on read-only serverless filesystems
  }
}

async function readJsonOrSeed<T>(filePath: string, seedValue: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    try {
      await ensureDataDir();
      await fs.writeFile(filePath, JSON.stringify(seedValue, null, 2), "utf-8");
    } catch {
      // Read-only filesystem fallback
    }
    return seedValue;
  }
}

export async function getProducts(): Promise<Product[]> {
  if (memoryProducts) return memoryProducts;
  return readJsonOrSeed<Product[]>(PRODUCTS_FILE, SEED_PRODUCTS);
}

export async function saveProducts(products: Product[]): Promise<void> {
  memoryProducts = products;
  try {
    await ensureDataDir();
    await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
  } catch {
    // Fallback to in-memory on read-only filesystems
  }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

export async function getSiteContent(): Promise<SiteContent> {
  if (memoryContent) return memoryContent;
  return readJsonOrSeed<SiteContent>(CONTENT_FILE, SEED_CONTENT);
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  memoryContent = content;
  try {
    await ensureDataDir();
    await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2), "utf-8");
  } catch {
    // Fallback to in-memory on read-only filesystems
  }
}

export async function getEnquiries(): Promise<EnquirySubmission[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, "utf-8");
    return JSON.parse(raw) as EnquirySubmission[];
  } catch {
    return memoryEnquiries;
  }
}

export async function addEnquiry(enquiry: EnquirySubmission): Promise<void> {
  const current = await getEnquiries();
  const updated = [enquiry, ...current];
  memoryEnquiries = updated;
  try {
    await ensureDataDir();
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(updated, null, 2), "utf-8");
  } catch {
    // Fallback to in-memory on read-only filesystems
  }
}
