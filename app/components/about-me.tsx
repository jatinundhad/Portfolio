import { BriefcaseBusiness, CalendarCheck } from "lucide-react";
import Image from "next/image";

export default function AboutMe() {
  return (
    <section className="px-[23px] md:px-[135px] w-full my-6 mb-[113px]">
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
        <div className="w-full grid place-items-center grid-cols-1 md:grid-cols-2">
          <div className="w-full h-44 border-2 border-b-0 md:border-b-2 md:border-r-0 border-[#F3D1BF] rounded-t-sm md:rounded-l-sm md:rounded-t-none flex justify-center items-center m-0">
            <div className="rounded-full w-12 h-12 md:w-20 md:h-20 bg-[#EF6C57] flex justify-center items-center">
              <CalendarCheck
                size={48}
                className="w-7 h-7 md:w-12 md:h-12"
                color="#ffffff"
              />
            </div>
            <div className="pl-12">
              <h3 className="text-dark">3</h3>
              <div className="font-[20px]">Years of experience</div>
            </div>
          </div>
          <div className="w-full h-44 border-2 border-[#F3D1BF] rounded-b-sm md:rounded-r-sm md:rounded-bl-none flex justify-center items-center m-0">
            <div className="rounded-full w-12 h-12 md:w-20 md:h-20 bg-[#EF6C57] flex justify-center items-center">
              <BriefcaseBusiness
                size={48}
                className="w-7 h-7 md:w-12 md:h-12"
                color="#ffffff"
              />
            </div>
            <div className="pl-12">
              <h3 className="text-dark">3</h3>
              <div className="font-[20px]">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
