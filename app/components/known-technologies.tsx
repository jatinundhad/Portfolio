"use client";
import path from "path";
import Image from "next/image";

export default function KnownTechnologies() {
  const files = [
    "angular.png",
    "mongo-db.png",
    "next-js.png",
    "pytest.png",
    "python.png",
    "react-js.png",
  ];

  return (
    <section className="px-[23px] py-6 overflow-hidden w-full md:px-[135px]">
      <h5 className="text-center font-semibold text-dark-accent">
        Technologies I Work With
      </h5>
      <div className="w-full overflow-x-hidden whitespace-nowrap py-6">
        <div className="flex gap-10 animate-marquee-continuous">
          {/* Original images */}
          {files.map((file, index) => (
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
          {files.map((file, index) => (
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
