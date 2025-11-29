import { SERVICE_CONTENT } from "@/constants/constants";
import { Code, Palette, Plus } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
    Palette: Palette,
    Code: Code,
};

export default function Service() {
    return (
        <section className="bg-bg-light min-h-screen flex items-center justify-center px-[23px] md:px-[135px] overflow-hidden py-15 md:py-20">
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
                    <div className="w-full h-full md:p-[30px] p-[20px]
                    border-b border-e-[0px] sm:border-b-[0px] sm:border-e border-dark-accent">
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="bg-dark-accent text-white p-3 rounded-full">
                                    <Palette className="w-10 h-10" />
                                </div>
                                <h4 className="text-dark font-extrabold leading-tight">
                                    {SERVICE_CONTENT.items[0].title}
                                </h4>
                            </div>
                            <p className="text-dark/64 text-[16px] max-w-md mb-8 text-left">
                                {SERVICE_CONTENT.items[0].description}
                            </p>
                            <button className="flex items-center gap-2 text-dark text-sm mt-auto group cursor-pointer">
                                <div className="bg-white rounded-full p-1 shadow-md group-hover:bg-dark-accent group-hover:text-white transition-colors text-dark-accent">
                                    <Plus className="w-7 h-7" />
                                </div>
                                Learn More
                            </button>
                        </div>
                    </div>
                    <div className="w-full h-full md:p-[30px] p-[20px]">
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="bg-dark-accent text-white p-3 rounded-full">
                                    <Code className="w-10 h-10" />
                                </div>
                                <h4 className="text-dark font-extrabold leading-tight">
                                    {SERVICE_CONTENT.items[1].title}
                                </h4>
                            </div>
                            <p className="text-dark/64 text-[16px] max-w-md mb-8 text-left">
                                {SERVICE_CONTENT.items[1].description}
                            </p>
                            <button className="flex items-center gap-2 text-dark text-sm mt-auto group cursor-pointer">
                                <div className="bg-white rounded-full p-1 shadow-md group-hover:bg-dark-accent group-hover:text-white transition-colors text-dark-accent">
                                    <Plus className="w-7 h-7" />
                                </div>
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-10 text-dark-gray/60">
                    Want more service? <span className="text-dark">Explore Now</span>
                </div>
            </div>
        </section>
    );
}