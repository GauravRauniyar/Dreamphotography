"use client";

import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";

export default function Packages() {
    const packages = [
        {
            name: "Silver Package",
            coverage: ["Haldi", "Wedding"],
            services: [
                "Drone Shot",
                "Traditional Videography",
                "Traditional Photography",
            ],
            deliverables: [
                "30 Sheet Album",
                "Traditional Video",
                "Full Function Video",
                "1 Pendrive (All Photos)",
                "1 Photo Frame (12x18)",
                "Wedding Highlights & Teaser",
                "E-Invitation",
            ],
            featured: false,
        },
        {
            name: "Gold Package",
            coverage: ["Haldi", "Mehendi", "Wedding"],
            services: [
                "Candid Photography",
                "Cinematography",
                "Drone Shot",
                "Traditional Videography",
                "Traditional Photography",
            ],
            deliverables: [
                "50 Sheet Album",
                "Cinematic Video",
                "Full Function Video",
                "1 Pendrive (All Photos)",
                "1 Photo Frame (12x18)",
                "Wedding Highlights & Teaser",
                "Reels",
                "E-Invitation",
            ],
            featured: false,
        },
        {
            name: "Diamond Package",
            coverage: ["Haldi", "Mehendi", "Wedding"],
            services: [
                "Candid Photography",
                "Cinematography",
                "Drone Shot",
                "Traditional Videography",
                "Traditional Photography",
            ],
            deliverables: [
                "50 Sheet Album",
                "Cinematic Video",
                "Live Streaming",
                "Full Function Video",
                "1 Pendrive (All Photos)",
                "1 Photo Frame (12x18)",
                "Wedding Highlights & Teaser",
                "Reels",
                "E-Invitation",
            ],
            featured: false,
        },
        {
            name: "Premium Wedding",
            coverage: ["Engagement", "Mehendi", "Haldi", "Wedding"],
            services: [
                "Candid Photography",
                "Cinematography",
                "Drone Shots",
                "Traditional Videography",
                "Traditional Photography",
            ],
            deliverables: [
                "30 + 50 Sheet Album",
                "First Sheet Emboss Crystal Glass",
                "Premium Cover with Case",
                "Edited Portraits Included",
                "Full Video of All Functions",
                "Cinematic Video",
                "Wedding Teaser (3-4 mins)",
                "1 Pendrive (All Photos)",
                "1 Photo Frame",
                "E-Invitation",
            ],
            featured: true,
        },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-brand-bg pt-32 pb-24">
            {/* Header */}
            <section className="text-center px-6 mb-20 max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
                    Wedding <span className="text-brand-accent italic font-light">Packages</span>
                </h1>
                <p className="font-script text-3xl text-brand-secondary/70">
                    Tailored to your love story
                </p>
            </section>

            {/* Pricing Grid */}
            <section className="container mx-auto px-6 md:px-12 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={pkg.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className={`relative flex flex-col h-full bg-[#140E0A] p-8 border hover:-translate-y-2 transition-transform duration-500 ease-out ${pkg.featured
                                ? "border-brand-accent shadow-[0_10px_40px_-10px_rgba(200,164,90,0.2)] md:scale-105 z-10 before:absolute before:inset-0 before:bg-gradient-to-b before:from-brand-accent/5 before:to-transparent"
                                : "border-brand-accent/10 hover:border-brand-accent/30"
                                }`}
                        >
                            {pkg.featured && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-brand-bg px-4 py-1 text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 shadow-lg z-20">
                                    <Crown className="w-3 h-3" />
                                    Most Popular
                                </div>
                            )}

                            <div className="text-center pb-8 border-b border-brand-accent/10 relative z-10">
                                <h3 className={`font-serif text-2xl mb-2 ${pkg.featured ? "text-brand-accent" : "text-white"}`}>
                                    {pkg.name}
                                </h3>
                                <div className="flex flex-wrap justify-center gap-2 mt-4">
                                    {pkg.coverage.map((event) => (
                                        <span key={event} className="text-[10px] uppercase font-sans tracking-wider border border-brand-accent/20 px-2 py-1 text-brand-secondary/70">
                                            {event}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 flex-grow space-y-8 relative z-10">
                                <div>
                                    <p className="text-brand-accent font-sans text-[10px] uppercase tracking-[0.2em] mb-4">Services Included</p>
                                    <ul className="space-y-3">
                                        {pkg.services.map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-sm text-brand-secondary/80 font-sans">
                                                <Check className="w-4 h-4 text-brand-accent mt-[2px] shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <p className="text-brand-accent font-sans text-[10px] uppercase tracking-[0.2em] mb-4">Deliverables</p>
                                    <ul className="space-y-3">
                                        {pkg.deliverables.map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-xs text-brand-secondary/70 font-sans leading-relaxed">
                                                <span className="w-1.5 h-1.5 bg-brand-accent/50 rounded-full mt-1.5 shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="pt-8 mt-auto relative z-10 text-center">
                                <a
                                    href="/contact"
                                    className={`inline-block w-full py-4 text-xs font-sans uppercase tracking-[0.2em] transition-colors duration-300 ${pkg.featured
                                        ? "bg-brand-cta text-brand-bg hover:bg-brand-cta-hover"
                                        : "border border-brand-accent text-brand-accent hover:bg-brand-accent/10 hover:text-brand-accent"
                                        }`}
                                >
                                    Book Package
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Information Banner */}
            <section className="container mx-auto px-6 mt-24 text-center max-w-2xl bg-[#1A130D] p-8 border border-brand-accent/10">
                <p className="font-sans text-sm text-brand-secondary/60 leading-relaxed">
                    * Travel and accommodation expenses outside Maharajganj are not included.
                    Custom packages can be designed based on your unique wedding requirements.
                    Contact us for customized quotes.
                </p>
            </section>
        </div>
    );
}
