"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { src: string; alt: string; className?: string; imageClassName?: string; sizes?: string; priority?: boolean; fallbackText?: string };

export function ImageOrPlaceholder({ src, alt, className, imageClassName, sizes = "(max-width: 768px) 100vw, 50vw", priority = false, fallbackText }: Props) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {!missing ? (
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} fetchPriority={priority ? "high" : undefined} className={cn("object-cover", imageClassName)} onError={() => setMissing(true)} />
      ) : (
        <div role="img" aria-label={`${alt}. Image unavailable: ${src}`} className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-amitel-navy via-slate-700 to-amitel-red/70 p-5 text-center text-white">
          {fallbackText ? <span className="font-display text-xl font-extrabold tracking-[.16em]">{fallbackText}</span> : <><ImageIcon aria-hidden="true" className="size-8 opacity-75" /><span className="text-xs font-medium">{src.split("/").pop()}</span></>}
        </div>
      )}
    </div>
  );
}
