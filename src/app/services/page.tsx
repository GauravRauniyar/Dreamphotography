"use client";

import { motion } from "framer-motion";
import { Camera, Film, HeartHandshake, Drone, BookText } from "lucide-react";

export default function Services() {
    const services = [
        {
            title: "Wedding Photography",
            description: "Timeless photos that tell your love story. We capture every glance, tear, and smile to preserve your special day forever.",
            icon: Camera,
        },
        {
            title: "Cinematic Videography",
            description: "Cinematic wedding films with emotional storytelling. Full highlights and trailers creatively edited to relive your memories.",
            icon: Film,
        },
        {
            title: "Pre-Wedding Shoots",
            description: "Creative and stylish shoots before your big day. We help you showcase your chemistry in breathtaking locations.",
            icon: HeartHandshake,
        },
        {
            title: "Drone Shots",
            description: "Breathtaking aerial perspectives capturing wedding venues and celebrations in grand cinematic scale.",
            icon: Drone,
        },
        {
            title: "Premium Albums",
            description: "Handcrafted albums designed to preserve memories for a lifetime. Premium covers, crisp printing, and elegant presentation.",
            icon: BookText,
        },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-brand-bg pt-32 pb-24">
            {/* Header */}
            <section className="text-center px-6 mb-24 max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
                    Our Special <span className="text-brand-accent italic font-light">Services</span>
                </h1>
                <p className="font-script text-3xl text-brand-secondary/70">
                    Crafting your eternal memories
                </p>
            </section>

            {/* Services Grid */}
            <section className="container mx-auto px-6 md:px-12 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="group p-8 md:p-10 border border-brand-accent/20 bg-[#140E0A] hover:bg-[#1A130D] rounded-sm transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(200,164,90,0.15)] flex flex-col h-full relative overflow-hidden"
                            >
                                {/* Gold Highlight Line */}
                                <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-accent/0 group-hover:bg-brand-accent transition-colors duration-300" />

                                <div className="mb-8 p-4 bg-brand-bg border border-brand-accent/10 rounded-full w-16 h-16 flex items-center justify-center group-hover:border-brand-accent/40 transition-colors duration-300">
                                    <Icon className="w-8 h-8 text-brand-accent" strokeWidth={1.5} />
                                </div>

                                <h3 className="font-serif text-2xl text-white mb-4 tracking-wide group-hover:text-brand-accent transition-colors duration-300">
                                    {service.title}
                                </h3>

                                <p className="font-sans text-brand-secondary/60 leading-relaxed text-sm">
                                    {service.description}
                                </p>

                                <div className="mt-8 flex items-center gap-2 font-sans tracking-[0.2em] uppercase text-xs text-brand-accent/70 group-hover:text-brand-accent transition-colors">
                                    <span className="w-6 h-[1px] bg-brand-accent/50 group-hover:w-10 transition-all duration-300" />
                                    Explore
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Decorative Final Section */}
            <section className="container mx-auto px-6 md:px-12 mt-32 text-center border-t border-brand-secondary/5 pt-16">
                <p className="font-serif text-xl md:text-3xl text-brand-secondary/80 max-w-3xl mx-auto italic">
                    “Let us tell your story in the most beautiful, authentic way possible.”
                </p>
            </section>
        </div>
    );
}
