"use client";
import { useState } from "react";
import { Menu, Pentagon } from "lucide-react";
import { NAVBAR_ROUTES, NAVBAR_TITLE } from "@/constants/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <nav className="sticky top-0 w-full min-h-20 bg-bg-dark content-center z-50">
      <div
        className={`mx-[23px] md:mx-[135px] flex justify-between items-center`}
      >
        {/* Logo */}
        <div className="text-light flex gap-1.5 items-center justify-center h-12 content-center">
          <Pentagon size={48} color="#EF6D58" strokeWidth={2} />
          <h4 className="inline">{NAVBAR_TITLE}</h4>
        </div>

        {/* Sections */}
        {NAVBAR_ROUTES.map((route, index) => {
          return (
            <div
              key={index}
              className="hidden hover:underline active:scale-95 md:inline cursor-pointer text-light text-[14px] font-normal"
            >
              {route}
            </div>
          );
        })}

        {/* Contact */}
        <div className="hidden active:scale-95 md:flex w-[138px] h-12 justify-center items-center text-[14px] font-bold cursor-pointer border-white/30 border rounded-md text-light hover:bg-light hover:text-bg-dark transition-all duration-300 ease-out">
          CONTACT
        </div>

        {/* Hamburger Icon */}
        <div
          className="w-12 h-12 flex active:scale-95 justify-center items-center border-white/30 border rounded-md text-light cursor-pointer md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu size={16} color="#ffffff" strokeWidth={1} absoluteStrokeWidth />
        </div>
      </div>
      <div
        className={`
    md:hidden bg-bg-dark w-full fixed pt-1.5 top-16 px-[23px] pb-4 overflow-hidden
    transition-all duration-400 ease-out
    ${isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"}
  `}
      >
        <div className="flex flex-col justify-center items-start gap-1.5">
          {NAVBAR_ROUTES.map((route, index) => {
            return (
              <div
                key={index}
                className="cursor-pointer active:scale-95 text-light text-[14px] font-normal"
              >
                {route}
              </div>
            );
          })}
          {/* Contact */}
          <div className="flex active:scale-95 w-full h-9 justify-center items-center text-[14px] font-bold cursor-pointer border-white/30 border rounded-md text-light hover:bg-light hover:text-bg-dark transition-all duration-300 ease-out">
            CONTACT
          </div>
        </div>
      </div>
    </nav>
  );
}
