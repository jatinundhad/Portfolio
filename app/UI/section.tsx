import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  theme?: "light" | "dark";
  overridePaddings?: boolean;
}

export default function Section({
  children,
  className = "",
  id,
  theme = "light",
  overridePaddings = false,
}: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={`${
        overridePaddings ? "" : "md:min-h-[750px] px-[23px] md:px-[135px] py-15"
      } ${className}`}
    >
      {children}
    </section>
  );
}
