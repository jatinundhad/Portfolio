import { ReactNode } from "react";

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export default function Section({ children, className = "", id }: SectionProps) {
    return (
        <section
            id={id}
            className={`md:min-h-[750px] flex items-center justify-center px-[23px] md:px-[135px] overflow-hidden py-15 ${className}`}
        >
            {children}
        </section>
    );
}
