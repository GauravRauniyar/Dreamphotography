"use client";


import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, MessageCircle } from "lucide-react";

export default function Contact() {
    return (
        <div className="flex flex-col min-h-screen bg-brand-bg pt-32 pb-24">
            {/* Header */}
            <section className="text-center px-6 mb-16 max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
                    Get in <span className="text-brand-accent italic font-light">Touch</span>
                </h1>
                <p className="font-script text-3xl text-brand-secondary/70">
                    Book your dream photoshoot
                </p>
            </section>

            {/* Main Container */}
            <section className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl">

                {/* Contact Info Card */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-[#140E0A] border border-brand-accent/20 p-10 lg:p-16 flex flex-col justify-between h-full"
                >
                    <div className="space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl text-white mb-2 tracking-wider">Dream Photography</h2>
                            <p className="font-script text-xl text-brand-accent">Turning Moments Into Memories</p>
                        </div>

                        <div className="space-y-6 text-brand-secondary/80 font-sans text-sm">
                            <a href="tel:+919125507911" className="flex items-center gap-4 hover:text-brand-accent transition-colors group">
                                <div className="p-3 border border-brand-accent/20 rounded-full group-hover:border-brand-accent/50 transition-colors">
                                    <Phone className="w-5 h-5 text-brand-accent" />
                                </div>
                                <span>+91 9125507911</span>
                            </a>

                            <a href="mailto:dreamphotographyy01@gmail.com" className="flex items-center gap-4 hover:text-brand-accent transition-colors group">
                                <div className="p-3 border border-brand-accent/20 rounded-full group-hover:border-brand-accent/50 transition-colors">
                                    <Mail className="w-5 h-5 text-brand-accent" />
                                </div>
                                <span>dreamphotographyy01@gmail.com</span>
                            </a>

                            <a href="https://www.instagram.com/dream_photography___01?igsh=M2FueTZhZTgxZGF0" target="_blank" rel="noreferrer" className="flex items-center gap-4 hover:text-brand-accent transition-colors group">
                                <div className="p-3 border border-brand-accent/20 rounded-full group-hover:border-brand-accent/50 transition-colors">
                                    <Instagram className="w-5 h-5 text-brand-accent" />
                                </div>
                                <span>dream_photography___01</span>
                            </a>

                            <div className="flex items-center gap-4 group">
                                <div className="p-3 border border-brand-accent/20 rounded-full transition-colors">
                                    <MapPin className="w-5 h-5 text-brand-accent" />
                                </div>
                                <span>Maharajganj, Uttar Pradesh, India</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 flex flex-col md:flex-row items-center gap-8 justify-between border-t border-brand-accent/10 pt-10">
                        {/* WhatsApp Button */}
                        <a
                            href="https://wa.me/919125507911?text=Hello%20Dream%20Photography!%20I%20would%20like%20to%20inquire%20about%20your%20wedding%20packages."
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-full font-sans text-sm uppercase tracking-widest font-medium shadow-[0_0_20px_rgba(37,211,102,0.3)] w-full md:w-auto justify-center"
                        >
                            <MessageCircle className="w-5 h-5" />
                            WhatsApp Us
                        </a>

                        {/* QR Code */}
                        <div className="flex flex-col items-center gap-3 text-center">
                            <div className="p-2 bg-white rounded-md">
                                <img
                                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.instagram.com/dream_photography___01?igsh=M2FueTZhZTgxZGF0"
                                    alt="Instagram QR Code"
                                    width={100}
                                    height={100}
                                    className="rounded-sm"
                                />
                            </div>
                            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-brand-accent">
                                Scan for Instagram
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* Map / Form Container */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="h-full min-h-[500px] border border-brand-accent/20 relative group overflow-hidden"
                >
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-brand-accent to-brand-bg z-20" />
                    {/* A Google Map Embed pointing to Maharajganj, UP */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113697.55047802115!2d83.48625297155604!3d27.14247262450849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3996a6040eb4dd2f%3A0xc68ec6ced8307db3!2sMaharajganj%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(1.2)" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:filter-none"
                    ></iframe>

                    {/* Overlay to enforce luxury cinematic feel over map, disappears on hover */}
                    <div className="absolute inset-0 bg-[#1E1611]/60 group-hover:bg-[#1E1611]/10 transition-colors duration-700 pointer-events-none flex items-center justify-center">
                        <span className="font-sans text-xs uppercase tracking-[0.3em] px-8 py-3 border border-brand-accent bg-[#1E1611]/80 text-brand-accent backdrop-blur-sm group-hover:opacity-0 transition-opacity duration-500">
                            Locate Us
                        </span>
                    </div>
                </motion.div>

            </section>

            {/* Aesthetic Spacer */}
            <section className="mt-32 border-t border-brand-secondary/5 pt-16 flex justify-center">
                <div className="w-16 h-[1px] bg-brand-accent" />
            </section>
        </div>
    );
}
