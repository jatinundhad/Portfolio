import Section from "@/UI/section";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { FOOTER, NAVBAR_ROUTES } from "@/constants/constants";
import Link from "next/link";

export default function Footer() {
  return (
    <Section overrideHeight={true} theme="dark" className="bg-bg-dark w-full">
      <div className="flex justify-between flex-wrap flex-col md:flex-row">
        <h4 className="text-center md:text-left font-bold text-light mb-[51px] md:mb-0">
          {FOOTER.title}
        </h4>
        <div>
          <h5 className="text-light-accent text-center md:text-left mb-4">
            MENU
          </h5>
          <div className="flex flex-col justify-center items-center md:items-start">
            {NAVBAR_ROUTES.map((item, index) => {
              return (
                <Link
                  key={index}
                  className="text-light text-[16px] font-light active:scale-95"
                  href={item.link}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mb-10">
          <h5 className="text-light-accent text-center md:text-left mb-4 mt-10 md:mt-0">
            SERVICE
          </h5>
          <div className="flex flex-col justify-center items-center md:items-start">
            {FOOTER.services.map((item, index) => {
              return (
                <div key={index} className="text-light text-[16px] font-light">
                  {item}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {FOOTER.socialMedia.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                href={item.href}
                key={index}
                target="_blank"
                className="rounded-full active:scale-95 cursor-pointer bg-light-accent flex justify-center items-center w-12 h-12"
              >
                <Icon size={16} color="#ffffff" />
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
