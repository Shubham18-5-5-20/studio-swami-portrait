"use client";

import { motion } from "framer-motion";

export function About() {
    return (
        <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#F9F8F4]">
            {/* Left: Image */}
            <div className="relative h-[50vh] md:h-auto overflow-hidden">
                <img
                    src="https://i.pinimg.com/736x/e4/5d/de/e45ddec2bc170ab29ed7885cc9af5db2.jpg"
                    alt="Studio Swami Behind the Scenes"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>

            {/* Right: Text */}
            <div className="flex flex-col justify-center p-12 md:p-24 bg-[#1A1A1A] text-[#F9F8F4]">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.2 }}
                    viewport={{ once: true }}
                >
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-playfair text-5xl md:text-7xl mb-12 leading-tight"
                    >
                        We don’t rush moments. <br />
                        <span className="text-[#8B0000] italic">We wait for them.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="font-space text-lg md:text-xl opacity-80 max-w-md leading-relaxed"
                    >
                        Studio Swami Portraits isn't just about cameras and light. It's about patience.
                        With over two decades of capturing Chandigarh's most precious memories,
                        we understand that the perfect shot sits quietly between the posed smiles.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
