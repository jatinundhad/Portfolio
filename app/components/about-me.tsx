import { BriefcaseBusiness, CalendarCheck } from "lucide-react";
import Image from "next/image";

export default function AboutMe() {
  return (
    <section className="px-[23px] w-full my-6">
      <div className="w-full flex items-center flex-wrap my-[50px] justify-around">
        <div>
          <Image
            src="/about-me-pic.png"
            className="w-[300px] h-[300px] md:w-[500px] md:h-[500px]"
            quality={100}
            alt="About Me"
            width={500}
            height={500}
          />
        </div>
        <div className="w-[400px]">
          <h5 className="text-dark-accent">GABRIEL PIRES</h5>
          <h2 className="text-[40px] md:text-[56px] font-extrabold text-dark">
            Professional Web Designer
          </h2>
          <p className="text-[20px] text-dark">Provides a full service range</p>
          <div className="text-[16px] text-dark-gray">
            Ability to put themselves in the merchant's shoes. It is meant to
            partner on the long run, and work as an extension of the merchant's
            team.
          </div>
        </div>
      </div>
      <div>
        <div className="w-full flex gap-0 justify-center items-center flex-wrap">
          <div className="w-[329px] h-[208px] md:w-[506px] md:h-44 border-2 border-[#F3D1BF] rounded-l-sm flex gap-1 items-center p-[48px] m-0">
            <div className="rounded-full w-20 h-20 bg-[#EF6C57] flex justify-center items-center">
              <CalendarCheck size={48} color="#ffffff" />
            </div>
            <div className="pl-[48px]">
              <h3 className="text-dark">3</h3>
              <div className="font-[20px]">Years of experience</div>
            </div>
          </div>
          <div className="w-[329px] h-[208px] md:w-[506px] md:h-44 border-r-2 border-t-2 border-b-2 border-[#F3D1BF] rounded-r-sm flex gap-1 items-center p-[48px] m-0">
            <div className="rounded-full w-20 h-20 bg-[#EF6C57] flex justify-center items-center">
              <BriefcaseBusiness size={48} color="#ffffff" />
            </div>
            <div className="pl-[48px]">
              <h3 className="text-dark">3</h3>
              <div className="font-[20px]">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
