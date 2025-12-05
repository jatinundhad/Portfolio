"use client";
import Image from "next/image";
import { TECHNOLOGIES_FILES } from "@/constants/constants";

export default function KnownTechnologies() {
  return (
    <section
      data-theme="light"
      className="px-[23px] py-10 overflow-hidden w-full md:px-[135px] border-b border-dark-accent/60"
    >
      <h5 className="text-center font-bold text-dark-accent tracking-wide">
        TECHNOLOGIES I WORK WITH
      </h5>
      <div className="w-full overflow-x-hidden whitespace-nowrap py-6">
        <div className="flex gap-10 animate-marquee-continuous">
          {/* Original images */}
          {TECHNOLOGIES_FILES.map((file, index) => (
            <Image
              key={index}
              src={`/known-technologies/${file}`}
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
              src={`/known-technologies/${file}`}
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
