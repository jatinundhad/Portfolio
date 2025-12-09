"use client";
import Section from "@/UI/section";
import {
  TESTIMONIALS,
  MAX_CHAR_TESTIMONIAL,
  TESTIMONAIALS_ID,
} from "@/constants/constants";
import { Star } from "lucide-react";

export default function Testimonails() {
  return (
    <Section theme="light" id={TESTIMONAIALS_ID}>
      <h5 className="text-dark-accent text-center">TESTIMONAILS</h5>
      <div className="text-center block mt-5 mb-16">
        <div className="text-dark font-extrabold md:text-[56px] text-[40px]">
          What My Clients Saying
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 rounded-md md:divide-x-2 divide-y-2 md:divide-y-0 border-2 border-[#F3D1BF] divide-solid divide-[#F3D1BF] overflow-visible">
        {TESTIMONIALS.map((testimonial, index) => {
          const Icon = testimonial.imageAvatar;

          return (
            <div
              key={index}
              className={`
                cursor-pointer
          p-12 overflow-auto h-[432px] flex flex-col justify-between
          transition-transform duration-300 ease-out
          hover:bg-light active:bg-light hover:border-0 active:border-0
          hover:scale-105 hover:-translate-y-2 hover:z-10 hover:shadow-xl
          active:scale-105 active:-translate-y-2 active:z-10 active:shadow-xl
        `}
            >
              <div className="text-dark-gray font-light text-[16px]">
                <div className="flex gap-1 mb-5">
                  <Star size={16} color="#f6d021" fill="gold" />
                  <Star size={16} color="#f6d021" fill="gold" />
                  <Star size={16} color="#f6d021" fill="gold" />
                  <Star size={16} color="#f6d021" fill="gold" />
                  <Star size={16} color="#f6d021" fill="gold" />
                </div>

                {testimonial.description.slice(0, MAX_CHAR_TESTIMONIAL)}
                {testimonial.description.length > MAX_CHAR_TESTIMONIAL && (
                  <span>...</span>
                )}
              </div>

              <div className="flex flex-wrap gap-5 mt-5">
                <div className="rounded-full w-15 h-15 flex items-center justify-center bg-gray-50">
                  <Icon />
                </div>
                <div>
                  <h4 className="text-dark font-bold">{testimonial.name}</h4>
                  <p className="text-[16px] font-light">
                    {testimonial.nameSubtitle}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="w-full mt-16 flex justify-center items-center">
        <p className="text-[14px] p-3.5 cursor-pointer font-extrabold text-[#391400] rounded-md bg-light hover:bg-gray-50 shadow-2xl active:scale-95">
          SEE ALL
        </p>
      </div>
    </Section>
  );
}
