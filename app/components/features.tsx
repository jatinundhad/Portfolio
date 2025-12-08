'use client';
import Image from "next/image";
import { FEATURES_CONTENT } from "@/constants/constants";
import Section from "@/UI/section";
import { Check } from "lucide-react";
import Link from "next/link";

export default function Features() {
    return (
        <>
            <Section className="bg-bg-dark py-10 flex items-center" theme="dark">
                <div className="container mx-auto">
                    <div className="flex flex-col-reverse md:flex-row items-center justify-between">
                        {/* Left Column: Text and Main Features */}
                        <div>
                            <h5 className="text-dark-accent font-bold uppercase mb-4 tracking-widest">
                                {FEATURES_CONTENT.subtitle}
                            </h5>
                            <h2 className="text-light font-extrabold text-[40px] md:text-[50px] leading-tight mb-6">
                                {FEATURES_CONTENT.title[0]} <br />
                                {FEATURES_CONTENT.title[1]}
                            </h2>
                            <p className="text-light text-[20px] max-w-md mb-8 leading-relaxed">
                                {FEATURES_CONTENT.description}
                            </p>

                            <div className="flex flex-col gap-4 mb-10">
                                {FEATURES_CONTENT.mainFeatures.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="bg-dark-accent rounded-full p-1">
                                            <Check className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-light/64">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Illustration */}
                        <div className="relative flex justify-center">
                            <Image
                                src={FEATURES_CONTENT.illustration}
                                alt="Features Illustration"
                                width={600}
                                height={600}
                                className="w-full h-auto max-w-[500px]"
                            />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Bottom Light Section */}
            <section className="bg-dark-accent/10 py-20 relative px-[23px] md:px-[135px]" data-theme="light">
                {/* Overlapping Elements */}
                <div className="absolute -top-16 left-[23px] md:left-[135px]">
                    <div className="relative">
                        <Image
                            src={FEATURES_CONTENT.bottomSection.images.star}
                            alt="Star"
                            width={100}
                            height={100}
                            className="w-32 h-32"
                        />
                        <Image
                            src={FEATURES_CONTENT.bottomSection.images.gift}
                            alt="Gift Box"
                            width={40}
                            height={40}
                            className="w-7 h-7 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
                        />
                    </div>
                </div>

                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
                        {/* Col 1: Title and Button */}
                        <div className="flex flex-col items-start">
                            <h5 className="uppercase tracking-widest text-dark-accent mb-4">Get Started</h5>
                            <h3 className="text-dark font-extrabold text-[32px] leading-tight mb-6">
                                {FEATURES_CONTENT.bottomSection.title}
                            </h3>
                            <Link href="/#contact" className="bg-dark-accent text-white w-[154px] h-12 rounded-md font-bold uppercase shadow-lg hover:bg-[#d65a46] active:scale-95 cursor-pointer flex justify-center items-center">
                                {FEATURES_CONTENT.bottomSection.buttonText}
                            </Link>
                        </div>

                        {/* Col 2: Description */}
                        <div className="text-left">
                            <p className="text-dark/64 text-[16px] leading-relaxed">
                                {FEATURES_CONTENT.bottomSection.description}
                            </p>
                        </div>

                        {/* Col 3: Images */}
                        <div className="flex justify-center relative">
                            <Image
                                src={FEATURES_CONTENT.bottomSection.images.cloud}
                                alt="Cloud"
                                width={40}
                                height={40}
                                className="w-100 h-40 md:w-70 md:h-50"
                            />
                            <Image
                                src={FEATURES_CONTENT.bottomSection.images.block}
                                alt="Block"
                                width={40}
                                height={40}
                                className="w-100 h-100 md:w-120 md:h-120 z-10 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
