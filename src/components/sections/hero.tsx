"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    // Light parallax for mobile performance
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

    return (
        <div
            ref={containerRef}
            className="relative h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center bg-[#0a0a0a]"
        >
            {/* Background Media - Mobile First Portrait */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0 h-[115%] w-full will-change-transform"
            >
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Cinematic Overlay */}
                <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
                    alt="Studio Swami Portrait"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                />
            </motion.div>

            {/* Vertical Content Stack */}
            <motion.div
                style={{ y: textY, opacity }}
                className="relative z-20 flex flex-col items-center text-center text-[#F9F8F4] px-6 w-full max-w-md mx-auto"
            >
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="font-playfair text-4xl md:text-5xl tracking-widest leading-none mb-2"
                >
                    STUDIO SWAMI
                </motion.span>

                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="font-playfair italic font-light text-5xl md:text-6xl tracking-tight leading-none mb-8 text-white/90"
                >
                    PORTRAITS
                </motion.span>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.9 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="font-space text-xs tracking-[0.2em] uppercase text-white/80 border-t border-white/20 pt-4 px-4"
                >
                    Moments that stay.
                </motion.p>
            </motion.div>

            {/* Fixed CTA at Bottom */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute bottom-8 left-0 right-0 z-30 flex flex-col items-center gap-4 px-6"
            >
                <a
                    href="https://wa.me/919357576660"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full max-w-xs bg-white/10 backdrop-blur-md border border-white/20 text-white font-inter text-sm font-medium tracking-wide uppercase py-4 rounded-full text-center hover:bg-white/20 transition-all active:scale-95"
                >
                    📸 Book on WhatsApp
                </a>

                <div className="animate-bounce opacity-50">
                    <ArrowDown className="w-5 h-5 text-white" />
                </div>
            </motion.div>
        </div>
    );
}
