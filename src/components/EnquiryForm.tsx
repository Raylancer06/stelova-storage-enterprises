"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, AlertCircle, Upload, Send } from "lucide-react";

interface EnquiryFormProps {
  type: "product" | "contact" | "quote";
  defaultProduct?: string;
  productOptions?: string[];
  allowAttachment?: boolean;
  compact?: boolean;
}

export function EnquiryForm({
  type,
  defaultProduct = "",
  productOptions = [],
  allowAttachment = false,
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [productName, setProductName] = useState(defaultProduct);
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [attachmentPath, setAttachmentPath] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleFileUpload(file: File) {
    setUploading(true);
    setErrorMsg("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setAttachmentPath(data.url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "File upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          company,
          email,
          phone,
          productName,
          quantity,
          message,
          attachmentPath,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }
      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setQuantity("");
      setMessage("");
      setAttachmentPath("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Could not submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${type}`}>Website</label>
        <input
          id={`website-${type}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
            Company Name
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company / Organization"
            className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91-XXXXXXXXXX"
            className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
          />
        </div>
      </div>

      {(type === "quote" || type === "product") && (
        <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
              Product / System
            </label>
            {productOptions.length > 0 ? (
              <select
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
              >
                <option value="">Select a storage system</option>
                {productOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Pallet Rack, Mezzanine Floor"
                className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
              />
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
              Estimated Quantity / Area
            </label>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g. 20 bays / 2,500 sq.ft."
              className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
          Project Requirements & Dimensions *
        </label>
        <textarea
          required
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share required load capacity, ceiling height, bay dimensions, or delivery location..."
          className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:outline-none"
        />
      </div>

      {allowAttachment && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#202938] mb-1.5">
            Attach Floorplan / Layout Drawing (Optional)
          </label>
          <label className="flex items-center justify-between border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 py-3 cursor-pointer hover:border-[#102C59] transition-colors">
            <span className="flex items-center gap-2 text-xs text-[#526075]">
              <Upload className="h-4 w-4 text-[#102C59]" />
              {uploading
                ? "Uploading file..."
                : attachmentPath
                ? `Uploaded: ${attachmentPath.split("/").pop()}`
                : "Upload PDF, PNG, or JPG (Max 10MB)"}
            </span>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFileUpload(f);
              }}
            />
          </label>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-start gap-2.5 border border-emerald-300 bg-emerald-50 p-3.5 text-sm text-emerald-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Enquiry Received</p>
            <p className="text-xs text-emerald-800 mt-0.5">
              Thank you. Our engineering and sales team will review your requirement and respond promptly.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-sm text-red-900">
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <p>{errorMsg}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || uploading}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#102C59] hover:bg-[#0A1E3F] text-white font-semibold text-sm px-6 py-3.5 transition-colors disabled:opacity-60 cursor-pointer"
      >
        <Send className="h-4 w-4 text-[#F5A900]" />
        {submitting ? "Submitting Enquiry..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
