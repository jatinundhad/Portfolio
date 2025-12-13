"use client";
import { HERO_CONTENT } from "@/constants/constants";
import Image from "next/image";
import Section from "@/UI/section";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <Section
      className="flex items-center justify-center overflow-hidden bg-bg-dark md:py-0"
      theme="dark"
    >
      <div className="container mx-auto flex flex-col-reverse md:grid md:grid-cols-2 gap-4 md:gap-12 items-center max-w-8xl">
        {/* Left Content */}
        <div className="flex flex-col items-center md:items-start z-10 text-center md:text-left mt-10 md:mt-0">
          <h5 className="text-dark-accent font-bold uppercase mb-4">
            {HERO_CONTENT.name}
          </h5>
          <h1 className="text-[40px] text-light md:text-[72px] font-extrabold leading-tight mb-6">
            {HERO_CONTENT.title[0]} <br />
            {HERO_CONTENT.title[1]}
          </h1>
          <p className="text-light/64 text-[16px] max-w-md mb-8 leading-relaxed">
            {HERO_CONTENT.description}
          </p>
          <Link
            href="/#project"
            className="bg-dark-accent text-white w-[170px] h-12 rounded-md font-bold uppercase shadow-lg hover:bg-[#d65a46] active:scale-95 cursor-pointer flex justify-center items-center gap-2"
          >
            {HERO_CONTENT.buttonText} <ArrowRight />
          </Link>
        </div>

        {/* Right Content - Image */}
        <div className="relative flex justify-center md:justify-center z-10 w-full max-w-[500px] md:max-w-none">
          {/* Background Light Animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/60 rounded-full blur-[100px] animate-pulse z-0"></div>

          <div className="relative z-10">
            <Image
              src="/assets/hero/hero-illustration.svg"
              alt={HERO_CONTENT.imageAlt}
              width={600}
              height={700}
              className="object-contain relative z-10"
              priority
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
