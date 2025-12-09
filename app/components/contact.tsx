'use client';
import React from 'react';
import emailjs from '@emailjs/browser';
import Section from "@/UI/section";
import { Phone, Mail, LocateIcon, Copy, Check } from "lucide-react";
import { CONTACT_INFO, CONTACT_ID } from "@/constants/constants";

const Contact = () => {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        title: '',
        message: ''
    });
    const [status, setStatus] = React.useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [emailCopied, setEmailCopied] = React.useState(false);
    const [phoneCopied, setPhoneCopied] = React.useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(CONTACT_INFO.email);
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
    };

    const handleCopyPhone = () => {
        navigator.clipboard.writeText(CONTACT_INFO.phone);
        setPhoneCopied(true);
        setTimeout(() => setPhoneCopied(false), 2000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        // Using placeholders for now if env vars are missing, or basic check
        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'default_service';
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'default_template';
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'default_key';

        emailjs.send(serviceId, templateId, formData, publicKey)
            .then(() => {
                setStatus('success');
                setFormData({ name: '', email: '', title: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            }, () => {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            });
    };

    return (
        <Section className="py-[130px] bg-bg-dark" id={CONTACT_ID} theme="dark">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-[50px] lg:gap-[100px]">
                    {/* Left Side: Form */}
                    <div className="w-full lg:w-1/2 bg-white py-14 px-10 rounded-sm shadow-sm">
                        <h4 className="font-bold mb-6">Get In Touch</h4>
                        <form className="space-y-4" onSubmit={sendEmail}>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label htmlFor="name" className="sr-only">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Name"
                                        className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="sr-only">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Your Email"
                                        className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="sr-only">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Subject"
                                        className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50"
                                        required
                                    />
                                </div>
                            </div>


                            <div>
                                <label htmlFor="message" className="sr-only">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={6}
                                    placeholder="Write your message here"
                                    className="w-full bg-light border border-dark-accent rounded-md px-6 py-4 text-dark focus:ring-2 focus:ring-dark-accent focus:outline-none placeholder-dark/50 resize-none"
                                    required
                                ></textarea>
                            </div>

                            <div className="flex justify-end mt-5">
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="bg-dark-accent text-white w-[154px] h-12 rounded-md font-bold uppercase shadow-lg hover:bg-[#d65a46] active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {status === 'sending' ? 'Sending...' : 'Submit Now'}
                                </button>
                            </div>
                            {status === 'success' && (
                                <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                                    <span className="text-xl">✅</span>
                                    <p className="font-semibold">Message sent successfully! I'll get back to you soon.</p>
                                </div>
                            )}
                            {status === 'error' && (
                                <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                                    <span className="text-xl">❌</span>
                                    <p className="font-semibold">Failed to send message. Please try again later.</p>
                                </div>
                            )}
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
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-dark-accent rounded-full p-2">
                                    <LocateIcon className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-light text-[18px] md:text-[20px]">
                                    {CONTACT_INFO.location}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-dark-accent rounded-full p-2">
                                    <Phone className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-light text-[18px] md:text-[20px]">
                                    {CONTACT_INFO.phone}
                                </span>
                                <button
                                    onClick={handleCopyPhone}
                                    className="text-light/50 hover:text-white transition-colors p-1 rounded-md cursor-pointer"
                                    title="Copy Phone"
                                >
                                    {phoneCopied ? (
                                        <Check className="w-5 h-5 text-green-500" />
                                    ) : (
                                        <Copy className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            <div className="flex items-center gap-3 overflow-auto">
                                <div className="bg-dark-accent rounded-full p-2">
                                    <Mail className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-light text-[18px] md:text-[20px] overflow-auto">
                                    {CONTACT_INFO.email}
                                </span>
                                <button
                                    onClick={handleCopyEmail}
                                    className="text-light/50 hover:text-white transition-colors p-1 rounded-md cursor-pointer"
                                    title="Copy Email"
                                >
                                    {emailCopied ? (
                                        <Check className="w-5 h-5 text-green-500" />
                                    ) : (
                                        <Copy className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
