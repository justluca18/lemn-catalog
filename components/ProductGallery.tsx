"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-sawdust flex items-center justify-center text-cedar/40 font-display">
        fără imagine
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-square bg-sawdust mb-3">
        <Image src={images[active]} alt={name} fill className="object-cover" />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              className={`relative w-16 h-16 bg-sawdust shrink-0 border-2 transition-colors ${
                active === i ? "border-cedar" : "border-transparent hover:border-cedar/40"
              }`}
            >
              <Image src={img} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
