"use client";

import { useState } from "react";

export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] || images[0];

  return (
    <div className="space-y-3">
      <div className="border border-[#DDE3EC] bg-white overflow-hidden h-[320px] sm:h-[400px]">
        <img
          src={current}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-20 w-24 border overflow-hidden cursor-pointer transition-all ${
                idx === activeIndex
                  ? "border-2 border-[#F5A900]"
                  : "border-[#DDE3EC] opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${name} view ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
