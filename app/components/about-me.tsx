"use client";
import { BriefcaseBusiness, CalendarCheck } from "lucide-react";
import { ABOUT_ME_ID, ABOUT_ME } from "@/constants/constants";
import Section from "@/UI/section";
import Image from "next/image";
import Link from "next/link";

export default function AboutMe() {
  return (
    <Section
      id={ABOUT_ME_ID}
      theme="light"
      className="px-[23px] md:px-[135px] w-full"
    >
      <h2 className="text-dark text-center font-extrabold text-[40px] md:text-[56px] leading-tight">
        About Me
      </h2>
      <div className="flex flex-col md:flex-row items-center flex-wrap">
        <div className="w-full md:w-1/2 p-5 flex justify-center">
          <Image
            src="/assets/about-me/about-me-pic.svg"
            className="w-[300px] h-[300px] md:w-[500px] md:h-[500px]"
            alt="About Me"
            width={500}
            height={500}
          />
        </div>
        <div className="w-full md:w-1/2 p-5">
          <h5 className="text-dark-accent font-bold uppercase mb-4">
            {ABOUT_ME.name}
          </h5>
          <h2 className="text-[40px] md:text-[56px] font-extrabold text-dark leading-16">
            {ABOUT_ME.title}
          </h2>
          <p className="text-[20px] text-dark mt-[26px]">{ABOUT_ME.subtitle}</p>
          <div className="text-[16px] text-dark/64 mt-[18px]">
            {ABOUT_ME.description}
          </div>
          <Link
            href="/#about-me"
            className="bg-light uppercase shadow-2xl mt-[34px] rounded-md w-[138px] h-12 flex justify-center items-center cursor-pointer font-bold active:scale-95 text-[14px] text-dark-gray"
          >
            About Me
          </Link>
        </div>
      </div>
      <div className="mt-[50px]">
        <div className="w-full grid place-items-center grid-cols-1 md:grid-cols-2">
          <div className="w-full hover:bg-light transition-colors h-44 border-2 border-b-0 md:border-b-2 md:border-r-0 border-[#F3D1BF] rounded-t-sm md:rounded-l-sm md:rounded-t-none flex justify-center items-center m-0">
            <div className="rounded-full w-25 h-25 md:w-20 md:h-20 bg-[#EF6C57] flex justify-center items-center">
              <CalendarCheck
                size={48}
                className="w-12 h-12 md:w-12 md:h-12"
                color="#ffffff"
              />
            </div>
            <div className="pl-5">
              <h3 className="text-dark font-extrabold">
                {ABOUT_ME.experience}+
              </h3>
              <div className="font-[20px] -mt-2.5">Years of experience</div>
            </div>
          </div>
          <div className="w-full hover:bg-light transition-colors h-44 border-2 border-[#F3D1BF] rounded-b-sm md:rounded-r-sm md:rounded-bl-none flex justify-center items-center m-0">
            <div className="rounded-full w-25 h-25 md:w-20 md:h-20 bg-[#EF6C57] flex justify-center items-center">
              <BriefcaseBusiness
                size={48}
                className="w-12 h-12 md:w-12 md:h-12"
                color="#ffffff"
              />
            </div>
            <div className="pl-5">
              <h3 className="text-dark font-extrabold">{ABOUT_ME.projects}+</h3>
              <div className="font-[20px] -mt-2.5">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
