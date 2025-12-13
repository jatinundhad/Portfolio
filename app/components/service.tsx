'use client';
import { SERVICE_CONTENT, SERVICE_ID } from "@/constants/constants";
import { Plus, Monitor, Server, Database, CheckSquare, Send } from "lucide-react";
import Section from "@/UI/section";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Monitor: Monitor,
  Server: Server,
  Database: Database,
  CheckSquare: CheckSquare,
};

export default function Service() {
  return (
    <Section
      id={SERVICE_ID}
      className="flex items-center justify-center overflow-hidden bg-bg-light md:py-20"
      theme="light"
    >
      <div className="container mx-auto text-center ">
        {/* Header */}
        <div className="mb-16 max-w-xl mx-auto">
          <h5 className="text-dark-accent font-bold uppercase mb-4 tracking-widest">
            {SERVICE_CONTENT.subtitle}
          </h5>
          <h2 className="text-dark font-extrabold text-[40px] md:text-[56px] leading-tight mb-6">
            {SERVICE_CONTENT.title}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-dark-accent rounded-md">
          {SERVICE_CONTENT.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            let borderClass = "";
            if (index === 0)
              borderClass = "border-b border-dark-accent md:border-r";
            else if (index === 1) borderClass = "border-b border-dark-accent";
            else if (index === 2)
              borderClass =
                "border-b border-dark-accent md:border-b-0 md:border-r";

            return (
              <div
                key={index}
                className={`w-full h-full md:p-[30px] p-5 ${borderClass} hover:bg-light  transition-colors`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-dark-accent text-white p-3 rounded-full">
                      <Icon className="w-10 h-10" />
                    </div>
                    <h4 className="text-dark font-extrabold leading-tight text-left">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-dark/64 text-[16px] max-w-md mb-8 text-left">
                    {item.description}
                  </p>
                  {/* <Link href="#contact" className="flex items-center gap-2 text-dark text-sm mt-auto group cursor-pointer">
                    <div className="bg-white rounded-full p-1 shadow-md group-hover:bg-dark-accent group-hover:text-white transition-colors text-dark-accent flex items-center justify-center">
                      <Send className="w-5 h-5" />
                    </div>
                    Contact Now
                  </Link> */}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-10 text-dark-gray/60">
          Want more service? <Link href="#contact" className="text-dark">Contact Now</Link>
        </div>
      </div>
    </Section>
  );
}
