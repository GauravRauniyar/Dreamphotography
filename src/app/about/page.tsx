import Image from "next/image";

export default function About() {
    return (
        <div className="flex flex-col min-h-screen bg-brand-bg pt-32 pb-24">
            {/* Header */}
            <section className="text-center px-6 mb-20 max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
                    About <span className="text-brand-accent italic font-light">Dream Photography</span>
                </h1>
                <p className="font-script text-3xl text-brand-secondary/70">
                    Where storytelling meets emotion
                </p>
            </section>

            {/* Main Content */}
            <section className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                {/* Image Grid */}
                <div className="relative w-full h-[600px] md:h-[800px] flex gap-4 md:gap-8 justify-center">
                    <div className="relative w-1/2 h-[80%] mt-[20%] border border-brand-accent/20 p-2">
                        <div className="relative w-full h-full overflow-hidden">
                            <Image
                                src="/sonuabout.jpg"
                                alt="Emotional Wedding Portrait"
                                fill
                                className="object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                    <div className="relative w-1/2 h-[80%] border border-brand-accent/20 p-2">
                        <div className="relative w-full h-full bg-[#1A130D]">
                            <Image
                                src="/sonuabout2.jpg"
                                alt="Cinematic Storytelling"
                                fill
                                className="object-cover cursor-pointer hover:scale-105 transition-transform duration-700 mix-blend-luminosity opacity-80"
                            />
                        </div>
                    </div>
                </div>

                {/* Text Content */}
                <div className="space-y-10 text-brand-secondary/80 font-sans leading-relaxed">
                    <p className="text-lg md:text-xl text-white font-serif leading-loose border-l-2 border-brand-accent pl-6">
                        Dream Photography focuses on capturing the true emotions of weddings through
                        cinematic storytelling and artistic photography.
                    </p>

                    <p>
                        Every wedding film and photograph is carefully planned using professional cinematography
                        techniques and advanced editing workflows. We believe that a photograph is a timeless
                        heirloom, capturing the laughter, the tears, and the unspoken promises shared on your big day.
                    </p>

                    <p>
                        Dream Photography brings every frame to life through storytelling, creative composition,
                        and an authentic emotional connection with our couples. Our work includes dreamy pre-wedding
                        films, emotional wedding highlights, and artistic portrait photography.
                    </p>

                    <div className="py-8 border-t border-b border-brand-secondary/10 flex flex-col items-start gap-4">
                        <h3 className="font-serif text-2xl text-brand-accent mb-2">Our Experience</h3>
                        <p>
                            We have successfully covered more than fifteen weddings, delivering cinematic stories
                            combining creativity, modern trends, and heartfelt storytelling across varied cultures
                            and stunning locations.
                        </p>
                    </div>

                    <blockquote className="italic text-center font-serif text-xl lg:text-3xl text-brand-secondary mt-12 py-12">
                        &quot;For us, photography is not just a profession. It is our dream, our passion, and our way to make your special moments unforgettable.&quot;
                    </blockquote>
                </div>

            </section>

            {/* Behind The Lens Section */}
            <section className="container mx-auto px-6 md:px-12 mt-32 text-center">
                <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">Behind the Lens</h2>
                <p className="font-script text-2xl text-brand-accent mb-16">Where Magic Happens</p>

                <div className="max-w-md mx-auto">
                    <div className="relative aspect-[4/5] border border-brand-accent/20 bg-[#120D0A] group overflow-hidden p-2">
                        <div className="relative w-full h-full overflow-hidden">
                            <Image
                                src="/sonuachievement.jpg"
                                alt="Behind the scenes achievement"
                                fill
                                className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-700 hover:scale-105"
                            />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none">
                            <span className="font-sans text-xs uppercase tracking-[0.2em] text-white bg-black/50 px-6 py-3 backdrop-blur-sm border border-white/10 text-center">
                                Excellence in Cinematic Storytelling
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
