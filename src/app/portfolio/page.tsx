"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getPortfolioItems, CATEGORIES, type PortfolioItem } from "@/lib/portfolioStore";

const allCategories = ["All", ...CATEGORIES];

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedImg, setSelectedImg] = useState<string | null>(null);
    const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);

    useEffect(() => {
        setPortfolioItems(getPortfolioItems());
    }, []);

    const filteredItems = portfolioItems.filter(
        (item) => activeCategory === "All" || item.category === activeCategory
    );

    return (
        <div className="flex flex-col min-h-screen bg-brand-bg pt-32 pb-24">
            {/* Header */}
            <section className="text-center px-6 mb-16 max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
                    Our <span className="text-brand-accent italic font-light">Portfolio</span>
                </h1>
                <p className="font-script text-3xl text-brand-secondary/70">
                    Timeless Love Stories
                </p>
            </section>

            {/* Categories Filter */}
            <section className="container mx-auto px-6 mb-12 flex flex-wrap justify-center gap-4">
                {allCategories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`font-sans text-xs uppercase tracking-[0.15em] px-6 py-2 border transition-all duration-300 ${activeCategory === cat
                                ? "border-brand-accent text-white bg-brand-accent/10"
                                : "border-brand-secondary/20 text-brand-secondary/60 hover:text-brand-accent hover:border-brand-accent/50"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </section>

            {/* Masonry Grid Simulation (Using Columns) */}
            <section className="container mx-auto px-6 md:px-12 max-w-7xl">
                <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                className={`relative w-full ${item.height} break-inside-avoid overflow-hidden group cursor-pointer bg-[#140E0A] rounded-sm`}
                                onClick={() => setSelectedImg(item.imageUrl)}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={item.imageUrl}
                                    alt={item.category}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                    <div className="p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <p className="font-serif text-white text-lg tracking-wide">{item.category}</p>
                                        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-brand-accent mt-1">View Story</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            {/* Fullscreen Lightbox */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
                            onClick={() => setSelectedImg(null)}
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative w-full max-w-6xl h-full max-h-[85vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={selectedImg}
                                alt="Fullscreen View"
                                className="absolute inset-0 w-full h-full object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
