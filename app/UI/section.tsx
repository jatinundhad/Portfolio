import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  theme?: "light" | "dark";
  overridePaddings?: boolean;
  overrideHeight?: boolean;
}

export default function Section({
  children,
  className = "",
  id,
  theme = "light",
  overridePaddings = false,
  overrideHeight = false,
}: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={`${overridePaddings ? "" : "px-[23px] md:px-[135px] py-15"} ${
        overrideHeight ? "" : "md:min-h-[750px]"
      } ${className}`}
    >
      {children}
    </section>
  );
}
