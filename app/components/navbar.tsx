"use client";
import { useState, useEffect } from "react";
import { Mail, Menu } from "lucide-react";
import { CONTACT_ID, NAVBAR_ROUTES, NAVBAR_TITLE } from "@/constants/constants";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentTheme = entry.target.getAttribute("data-theme");
            if (currentTheme) {
              setTheme(currentTheme as "light" | "dark");
            }
          }
        });
      },
      {
        rootMargin: "-10% 0px -90% 0px",
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll("section[data-theme]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const textColor = theme === "dark" ? "text-light" : "text-dark";
  const borderColor = theme === "dark" ? "border-white/30" : "border-dark/30";
  const pentagonColor = "#EF6D58";
  const hamburgerColor = theme === "dark" ? "#ffffff" : "#391400";
  const contactColor =
    theme === "dark"
      ? "hover:bg-light active:bg-light"
      : "hover:bg-dark active:bg-dark";
  const contactTextColor =
    theme === "dark"
      ? "hover:text-dark active:text-dark"
      : "hover:text-light active:text-light";

  return (
    <nav className="fixed top-0 w-full min-h-20 backdrop-blur-lg content-center z-50 transition-colors duration-300">
      <div
        className={`my-2.5 mx-[23px] md:mx-[135px] flex justify-between items-center`}
      >
        {/* Logo */}
        <div
          className={`${textColor} flex gap-1.5 items-center justify-center h-12 content-center transition-colors duration-300 font-extrabold`}
        >
          <h4 className="inline text-[30px]">{NAVBAR_TITLE}</h4>
        </div>

        <ul className="hidden md:flex gap-20 mx-5">
          {/* Sections */}
          {NAVBAR_ROUTES.map((route, index) => {
            return (
              <li key={index}>
                <Link
                  href={route.link}
                  className={`hidden active:scale-95 hover:underline md:inline cursor-pointer ${textColor} text-[14px] font-normal transition-colors duration-300`}
                >
                  {route.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Contact */}
        <Link
          className={`hidden active:scale-95 md:flex w-[138px] h-12 justify-center items-center text-[14px] font-bold cursor-pointer ${borderColor} border rounded-md ${textColor} ${contactColor} ${contactTextColor} transition-all duration-300 ease-out gap-3`}
          href={`/#${CONTACT_ID}`}
        >
          <Mail />
          CONTACT
        </Link>

        {/* Hamburger Icon */}
        <div
          className={`w-12 h-12 flex active:scale-95 justify-center items-center ${borderColor} border rounded-md cursor-pointer md:hidden transition-all duration-300`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu
            size={16}
            color={hamburgerColor}
            strokeWidth={1}
            absoluteStrokeWidth
          />
        </div>
      </div>
      <div
        className={`
    md:hidden w-full px-[23px] overflow-hidden
    transition-all duration-400 ease-out backdrop-blur-sm
    ${isOpen ? "py-2.5 max-h-[300px] opacity-100" : "max-h-0 opacity-0"}
  `}
      >
        <div className="flex flex-col justify-center items-start gap-1.5">
          {NAVBAR_ROUTES.map((route, index) => {
            return (
              <Link
                key={index}
                href={route.link}
                className={`cursor-pointer active:scale-95 ${textColor} text-[14px] font-normal transition-colors duration-300 hover:underline`}
              >
                {route.label}
              </Link>
            );
          })}
          {/* Contact */}
          <Link
            className={`flex active:scale-95 w-full h-9 justify-center ${textColor} items-center text-[14px] font-bold cursor-pointer ${borderColor} border rounded-md ${contactColor} ${contactTextColor} transition-all duration-300 ease-out bg-transparent sm:text-light gap-2`}
            href="/#contact"
          >
            <Mail />
            CONTACT
          </Link>
        </div>
      </div>
    </nav>
  );
}
