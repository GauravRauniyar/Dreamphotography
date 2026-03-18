"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/packages", label: "Packages" },
    { href: "/contact", label: "Contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled
                    ? "bg-brand-bg/90 backdrop-blur-md shadow-lg py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-brand-secondary z-50 relative">
                    DREAM
                    <span className="block text-[10px] font-sans tracking-[0.3em] font-normal mt-1 opacity-80 uppercase">
                        Photography
                    </span>
                </Link>
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "font-sans text-sm uppercase tracking-widest transition-colors duration-300 relative group",
                                pathname === href
                                    ? "text-brand-accent"
                                    : "text-brand-secondary/80 hover:text-brand-accent"
                            )}
                        >
                            {label}
                            <span
                                className={cn(
                                    "absolute -bottom-2 left-0 w-full h-[1px] bg-brand-accent transition-transform duration-300 origin-left",
                                    pathname === href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                )}
                            />
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="ml-4 px-6 py-2 border border-brand-accent/50 text-brand-secondary text-sm uppercase tracking-widest hover:bg-brand-accent hover:text-brand-bg transition-all duration-300"
                    >
                        Book Now
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden z-50 relative p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {isMobileMenuOpen ? (
                        <X className="w-6 h-6 text-brand-secondary" />
                    ) : (
                        <Menu className="w-6 h-6 text-brand-secondary" />
                    )}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: "-100%" }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: "-100%" }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="fixed inset-0 bg-brand-bg md:hidden flex flex-col items-center justify-center space-y-8 z-40"
                        >
                            {navLinks.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        "font-serif text-3xl tracking-widest",
                                        pathname === href ? "text-brand-accent" : "text-brand-secondary"
                                    )}
                                >
                                    {label}
                                </Link>
                            ))}
                            <Link
                                href="/contact"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mt-8 px-8 py-3 bg-brand-accent text-brand-bg font-sans uppercase tracking-widest"
                            >
                                Book Your Shoot
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
