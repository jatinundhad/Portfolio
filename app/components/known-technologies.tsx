"use client";
import Image from "next/image";
import { TECHNOLOGIES_FILES } from "@/constants/constants";

export default function KnownTechnologies() {
  return (
    <section
      data-theme="light"
      className="py-10 overflow-hidden w-full border-b border-dark-accent/30"
    >
      <h5 className="text-center font-bold text-dark-accent/90 tracking-wide mb-3">
        TECHNOLOGIES I WORK WITH
      </h5>
      <div className="w-full overflow-x-hidden whitespace-nowrap py-6">
        <div className="flex gap-10 animate-marquee-continuous">
          {/* Original images */}
          {TECHNOLOGIES_FILES.map((file, index) => (
            <Image
              key={index}
              src={`/assets/known-technologies/${file}`}
              alt={file}
              width={60}
              height={60}
              className="h-14 w-auto object-contain"
              priority
            />
          ))}

          {/* Duplicate images for infinite loop */}
          {TECHNOLOGIES_FILES.map((file, index) => (
            <Image
              key={`dup-${index}`}
              src={`/assets/known-technologies/${file}`}
              alt={file}
              width={80}
              height={80}
              className="h-14 w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
