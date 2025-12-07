'use client';
import Section from "@/UI/section";
import { Phone, Mail, LocateIcon } from "lucide-react";
import { CONTACT_INFO } from "@/constants/constants";

const Contact = () => {
    return (
        <Section className="py-[130px] bg-bg-dark" id="contact" theme="dark">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-[50px] lg:gap-[100px]">
                    {/* Left Side: Form */}
                    <div className="w-full lg:w-1/2 bg-white py-14 px-10 rounded-sm shadow-sm">
                        <h4 className="font-bold mb-6">Get In Touch</h4>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label htmlFor="name" className="sr-only">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Name"
                                        className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="sr-only">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Your Email"
                                        className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="sr-only">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        placeholder="Subject"
                                        className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50"
                                    />
                                </div>
                            </div>


                            <div>
                                <label htmlFor="message" className="sr-only">Message</label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    placeholder="Write your message here"
                                    className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50 resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-end mt-[20px]">
                                <button
                                    type="button"
                                    className="bg-dark-accent text-white w-[154px] h-12 rounded-md font-bold uppercase shadow-lg hover:bg-[#d65a46] active:scale-95 cursor-pointer"
                                >
                                    Submit Now
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right Side: Text/Info (assuming standard layout or just a header if no specific text provided) */}
                    <div className="w-full lg:w-1/2">
                        <h5 className="text-dark-accent font-bold uppercase mb-4">
                            Contact
                        </h5>
                        <h2 className="text-light font-bold mb-4">
                            Contact Me
                        </h2>
                        <p className="text-light/64 text-[16px] max-w-md mb-8 leading-relaxed">
                            Have a project in mind or just want to say hi? Feel free to send me a message.
                        </p>
                        <div className="flex flex-col gap-4 mb-10">
                            <div className="flex items-center gap-3">
                                <div className="bg-dark-accent rounded-full p-2">
                                    <LocateIcon className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-light text-[20px]">
                                    {CONTACT_INFO.location}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-dark-accent rounded-full p-2">
                                    <Phone className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-light text-[20px]">
                                    {CONTACT_INFO.phone}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-dark-accent rounded-full p-2">
                                    <Mail className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-light text-[20px]">
                                    {CONTACT_INFO.email}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
