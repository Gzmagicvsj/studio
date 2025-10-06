
"use client";
import { cn } from "@/lib/utils";
import React from "react";

export const Waveform = ({ className }: { className?: string }) => {
  return (
    <div className="relative w-full h-4 overflow-hidden">
      <div className="absolute inset-0 flex items-center gap-[1px]">
        {Array.from({ length: 50 }).map((_, i) => (
          <span
            key={i}
            className={cn("bg-gray-500 w-0.5 rounded-full", className)}
            style={{
              height: `${Math.random() * 80 + 20}%`,
              opacity: `${Math.random() * 0.5 + 0.5}`,
            }}
          />
        ))}
      </div>
       <div className={cn("absolute inset-0 flex items-center gap-[1px] w-1/3", className)}>
        {Array.from({ length: 17 }).map((_, i) => (
          <span
            key={i}
            className={cn("bg-current w-0.5 rounded-full")}
            style={{
              height: `${Math.random() * 80 + 20}%`,
              opacity: `${Math.random() * 0.5 + 0.5}`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
