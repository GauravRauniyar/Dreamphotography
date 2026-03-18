"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ChevronRight, Camera, Film, Drone, BookHeart } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg relative">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Image Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/sonuabout2.jpg"
            alt="Cinematic Wedding Moment"
            fill
            className="object-cover object-center scale-105 motion-safe:animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/60 via-brand-bg/40 to-brand-bg z-10" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center flex flex-col items-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-4">
              Dream <span className="text-brand-accent italic font-light">Photography</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <p className="font-script text-3xl md:text-5xl text-brand-secondary/90 mb-8">
              Turning Moments Into Memories
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="max-w-2xl text-brand-secondary/80 font-sans text-sm md:text-base leading-relaxed mb-12"
          >
            <p className="uppercase tracking-widest text-xs font-semibold mb-2 text-brand-accent">
              The Art of Cinematic Wedding Storytelling
            </p>
            <p>
              We don&apos;t just capture photos. We capture emotions. Every frame
              tells a story, every click preserves a feeling.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-brand-cta text-brand-bg font-sans font-medium uppercase tracking-widest text-sm hover:bg-brand-cta-hover transition-colors duration-300"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-brand-accent text-brand-accent font-sans font-medium uppercase tracking-widest text-sm hover:bg-brand-accent/10 transition-colors duration-300"
            >
              Book Wedding Shoot
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <span className="text-brand-secondary/50 text-[10px] font-sans uppercase tracking-[0.2em] mb-2">
            Scroll to Discover
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-brand-accent/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-32 px-6 md:px-12 bg-brand-bg">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
                  Capturing Your <br className="hidden md:block" />
                  <span className="text-brand-accent italic font-light">Most Beautiful</span> Day
                </h2>
              </motion.div>

              <motion.div variants={fadeInUp} className="w-20 h-[1px] bg-brand-accent" />

              <motion.div variants={fadeInUp} className="text-brand-secondary/70 font-sans space-y-6 leading-relaxed">
                <p>
                  Dream Photography focuses on capturing the true emotions of weddings through
                  cinematic storytelling and artistic photography. Every wedding film and
                  photograph is carefully planned using professional cinematography techniques.
                </p>
                <p>
                  We have successfully covered more than fifteen weddings across India, delivering
                  cinematic stories combining creativity, modern trends, and heartfelt storytelling.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 group text-brand-accent font-sans uppercase text-sm tracking-widest font-medium"
                >
                  <span>Our Story</span>
                  <span className="w-8 h-[1px] bg-brand-accent group-hover:w-12 transition-all duration-300" />
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="relative h-[600px] w-full"
            >
              <div className="absolute inset-4 border border-brand-accent/20 z-0 translate-x-4 translate-y-4" />
              <div className="relative z-10 w-full h-full overflow-hidden">
                <Image
                  src="/girlhome.jpg"
                  alt="Wedding Couple"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services Teaser */}
      <section className="py-32 px-6 md:px-12 bg-[#17110C]">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="font-serif text-4xl text-white mb-4">Our Premium Services</h2>
            <p className="font-script text-2xl text-brand-accent">Crafting your legacy</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Photography", icon: Camera, desc: "Timeless and elegant captures" },
              { title: "Cinematography", icon: Film, desc: "Emotional storytelling films" },
              { title: "Drone Shots", icon: Drone, desc: "Breathtaking aerial views" },
              { title: "Premium Albums", icon: BookHeart, desc: "Handcrafted physical memories" },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 border border-brand-secondary/5 bg-brand-bg hover:border-brand-accent/30 transition-colors duration-500 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-brand-accent/10 flex items-center justify-center mb-6 group-hover:bg-brand-accent/20 transition-colors">
                  <service.icon className="w-8 h-8 text-brand-accent" />
                </div>
                <h3 className="font-serif text-xl text-brand-secondary mb-3">{service.title}</h3>
                <p className="font-sans text-sm text-brand-secondary/60">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-16"
          >
            <Link href="/services" className="text-brand-secondary/70 hover:text-brand-accent text-sm uppercase tracking-widest transition-colors inline-block border-b border-brand-accent/30 pb-1">
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Cinematic Banner CTA */}
      <section className="relative py-40">
        <div className="absolute inset-0 bg-brand-bg">
          <div className="absolute inset-0 bg-gradient-to-r from-[#17110C] to-brand-bg/90 z-10" />
          <Image
            src="/sonuabout2.jpg"
            alt="Cinematic Background"
            fill
            className="object-cover opacity-30 grayscale"
          />
        </div>

        <div className="relative z-20 container mx-auto px-6 text-center max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight"
          >
            Capture your <span className="text-brand-accent italic font-light">best moments</span> with us.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-brand-cta text-brand-bg font-sans font-medium uppercase tracking-widest text-sm hover:bg-brand-cta-hover transition-colors shadow-[0_0_40px_rgba(200,164,90,0.3)] hover:shadow-[0_0_60px_rgba(200,164,90,0.5)]"
            >
              Book Your Wedding Shoot
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
