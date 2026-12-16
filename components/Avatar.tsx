"use client";

import Image from "next/image";
import { useState } from "react";
import { personal } from "@/lib/data";

/**
 * Portrait slot. Loads /public/profile.jpg; if the file is missing it
 * falls back to a monogram so the layout never breaks.
 */
export default function Avatar({ priority = false, sizes = "440px" }: { priority?: boolean; sizes?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="avatar">
      <span className="avatar-mono" aria-hidden="true">{personal.initials}</span>
      {!failed && (
        <Image
          src={personal.photo}
          alt={`Portrait of ${personal.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="avatar-img"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
