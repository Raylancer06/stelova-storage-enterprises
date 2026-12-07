"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  Package,
  FileText,
  Image as ImageIcon,
  Inbox,
  Plus,
  Trash2,
  Save,
  Upload,
  CheckCircle2,
} from "lucide-react";
import { EnquirySubmission, Product, ProductCategory, SiteContent } from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/data/seed";

type Tab = "products" | "content" | "images" | "enquiries";

export function AdminDashboard({
  initialProducts,
  initialContent,
  initialEnquiries,
}: {
  initialProducts: Product[];
  initialContent: SiteContent;
  initialEnquiries: EnquirySubmission[];
}) {
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [enquiries] = useState<EnquirySubmission[]>(initialEnquiries);
  const [assets, setAssets] = useState<string[]>([]);
  const [notice, setNotice] = useState("");

  // Product editor state
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    fetch("/api/upload")
      .then((r) => r.json())
      .then((d) => setAssets(d.assets || []))
      .catch(() => {});
  }, []);

  function notify(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3500);
  }

  function startNewProduct() {
    setIsNew(true);
    setEditing({
      id: "",
      slug: "",
      name: "",
      category: PRODUCT_CATEGORIES[0],
      shortDescription: "",
      description: "",
      images: ["/images/pallet-rack.jpg"],
      features: ["Custom-engineered steel construction"],
      applications: ["Warehouses & Distribution Centers"],
      specifications: [{ label: "Finish", value: "Industrial Powder Coated" }],
      relatedSlugs: [],
      seoTitle: "",
      seoDescription: "",
      featured: false,
    });
  }

  async function saveProduct(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    if (res.ok) {
      const saved = (await res.json()) as Product;
      setProducts((prev) => {
        const idx = prev.findIndex((p) => p.id === saved.id);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = saved;
          return copy;
        }
        return [...prev, saved];
      });
      setEditing(null);
      setIsNew(false);
      notify(`Saved product: ${saved.name}`);
    }
  }

  async function deleteProduct(id: string) {
    const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      notify("Product deleted.");
    }
  }

  async function saveContent(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    if (res.ok) {
      notify("Site content updated.");
    }
  }

  async function handleAssetUpload(file: File) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (res.ok) {
      const data = await res.json();
      setAssets((prev) => [data.url, ...prev]);
      notify(`Uploaded ${data.filename}`);
    }
  }

  return (
    <div className="space-y-6">
      {notice && (
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 text-sm font-medium">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{notice}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#DDE3EC] pb-3">
        {[
          { id: "products" as Tab, label: `Products (${products.length})`, icon: Package },
          { id: "content" as Tab, label: "Site Content", icon: FileText },
          { id: "images" as Tab, label: `Image Manager (${assets.length})`, icon: ImageIcon },
          { id: "enquiries" as Tab, label: `Enquiries (${enquiries.length})`, icon: Inbox },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                active
                  ? "bg-[#102C59] text-white border-[#102C59]"
                  : "bg-white text-[#202938] border-[#DDE3EC] hover:border-[#102C59]"
              }`}
            >
              <Icon className="h-4 w-4 text-[#F5A900]" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* PRODUCTS TAB */}
      {tab === "products" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-[#102C59]">
              Product Catalogue Management
            </h2>
            <button
              type="button"
              onClick={startNewProduct}
              className="inline-flex items-center gap-2 bg-[#F5A900] text-[#102C59] font-bold text-xs uppercase tracking-wider px-4 py-2.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </button>
          </div>

          {editing && (
            <form
              onSubmit={saveProduct}
              className="bg-white border-2 border-[#102C59] p-6 space-y-4"
            >
              <h3 className="font-heading text-lg font-bold text-[#102C59]">
                {isNew ? "New Product" : `Edit: ${editing.name}`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                    Product Name *
                  </label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                    Category *
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as ProductCategory,
                      })
                    }
                    className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                  Short Description
                </label>
                <input
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                  className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                    Image URLs (comma-separated)
                  </label>
                  <input
                    value={editing.images.join(", ")}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        images: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                    SEO Title
                  </label>
                  <input
                    value={editing.seoTitle}
                    onChange={(e) =>
                      setEditing({ ...editing, seoTitle: e.target.value })
                    }
                    className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#102C59] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 cursor-pointer"
                >
                  <Save className="h-4 w-4 text-[#F5A900]" />
                  <span>Save Product</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(null);
                    setIsNew(false);
                  }}
                  className="border border-[#CBD5E1] text-xs font-bold uppercase tracking-wider px-5 py-2.5 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-[#DDE3EC] divide-y divide-[#DDE3EC]">
            {products.map((p) => (
              <div
                key={p.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="h-12 w-16 object-cover border border-[#DDE3EC]"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-[#102C59]">
                      {p.name}
                    </p>
                    <p className="text-xs text-[#526075]">
                      {p.category} · /products/{p.slug}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNew(false);
                      setEditing(p);
                    }}
                    className="border border-[#102C59] text-[#102C59] text-xs font-bold px-3.5 py-1.5 hover:bg-[#102C59] hover:text-white cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProduct(p.id)}
                    aria-label={`Delete ${p.name}`}
                    className="border border-red-300 text-red-600 p-1.5 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SITE CONTENT TAB */}
      {tab === "content" && (
        <form
          onSubmit={saveContent}
          className="bg-white border border-[#DDE3EC] p-6 space-y-5"
        >
          <h2 className="font-heading text-xl font-bold text-[#102C59]">
            Homepage &amp; Contact Content
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                Company Name
              </label>
              <input
                value={content.companyName}
                onChange={(e) =>
                  setContent({ ...content, companyName: e.target.value })
                }
                className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                Tagline
              </label>
              <input
                value={content.tagline}
                onChange={(e) =>
                  setContent({ ...content, tagline: e.target.value })
                }
                className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
              Hero Headline
            </label>
            <input
              value={content.heroHeadline}
              onChange={(e) =>
                setContent({ ...content, heroHeadline: e.target.value })
              }
              className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
              Hero Subheadline
            </label>
            <textarea
              rows={2}
              value={content.heroSubheadline}
              onChange={(e) =>
                setContent({ ...content, heroSubheadline: e.target.value })
              }
              className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                Primary Phone
              </label>
              <input
                value={content.phonePrimary}
                onChange={(e) =>
                  setContent({ ...content, phonePrimary: e.target.value })
                }
                className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                Email
              </label>
              <input
                value={content.email}
                onChange={(e) =>
                  setContent({ ...content, email: e.target.value })
                }
                className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
                WhatsApp Number (digits)
              </label>
              <input
                value={content.whatsappNumber}
                onChange={(e) =>
                  setContent({ ...content, whatsappNumber: e.target.value })
                }
                className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#526075] mb-1">
              Address
            </label>
            <input
              value={content.address}
              onChange={(e) =>
                setContent({ ...content, address: e.target.value })
              }
              className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#102C59] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 cursor-pointer"
          >
            <Save className="h-4 w-4 text-[#F5A900]" />
            <span>Save Site Content</span>
          </button>
        </form>
      )}

      {/* IMAGE UPLOAD MANAGER TAB */}
      {tab === "images" && (
        <div className="space-y-6">
          <div className="bg-white border border-[#DDE3EC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#102C59]">
                Upload Product or Project Image
              </h2>
              <p className="text-xs text-[#526075]">
                Uploaded files are stored in /public/uploads and can be assigned to any product.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 bg-[#F5A900] text-[#102C59] font-bold text-xs uppercase tracking-wider px-5 py-3 cursor-pointer">
              <Upload className="h-4 w-4" />
              <span>Upload Image</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleAssetUpload(f);
                }}
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {assets.map((url) => (
              <div key={url} className="bg-white border border-[#DDE3EC] p-2">
                <img
                  src={url}
                  alt={url}
                  className="w-full h-32 object-cover bg-[#F8FAFC]"
                />
                <p className="mt-2 text-[11px] font-mono text-[#526075] truncate">
                  {url}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ENQUIRIES TAB */}
      {tab === "enquiries" && (
        <div className="bg-white border border-[#DDE3EC] divide-y divide-[#DDE3EC]">
          {enquiries.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#526075]">
              No enquiries submitted yet. Submissions from Product, Contact, and Request a Quote forms will appear here.
            </div>
          ) : (
            enquiries.map((enq) => (
              <div key={enq.id} className="p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#102C59] text-[#F5A900] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                      {enq.type}
                    </span>
                    <span className="font-heading text-sm font-bold text-[#102C59]">
                      {enq.name}
                    </span>
                    {enq.company && (
                      <span className="text-xs text-[#526075]">({enq.company})</span>
                    )}
                  </div>
                  <span className="text-xs text-[#526075]">
                    {new Date(enq.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-[#526075]">
                  Email: {enq.email} · Phone: {enq.phone}
                  {enq.productName ? ` · Product: ${enq.productName}` : ""}
                  {enq.quantity ? ` · Qty: ${enq.quantity}` : ""}
                </p>
                <p className="text-sm text-[#202938]">{enq.message}</p>
                {enq.attachmentPath && (
                  <a
                    href={enq.attachmentPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-bold text-[#102C59] underline"
                  >
                    View Uploaded Drawing / Attachment
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
