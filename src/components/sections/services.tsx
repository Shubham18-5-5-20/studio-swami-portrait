"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const services = [
    {
        id: "01",
        title: "Wedding Photography",
        description: "Capturing the essence of your big day with cinematic elegance. Candid moments, traditional rituals, and artistic couple portraits.",
        image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=3870&auto=format&fit=crop",
    },
    {
        id: "02",
        title: "Outdoor Photoshoots",
        description: "Scenic pre-wedding and post-wedding shoots in natural landscapes. We find the perfect light and location for you.",
        image: "https://images.unsplash.com/photo-1510006734491-bd80ca51d8d9?q=80&w=3866&auto=format&fit=crop",
    },
    {
        id: "03",
        title: "Passport Photos (24×7)",
        description: "Emergency passport and visa photos for all countries. High-quality prints in minutes, available round the clock.",
        image: "https://images.unsplash.com/photo-1551806235-97e3f225725d?q=80&w=3387&auto=format&fit=crop",
    },
    {
        id: "04",
        title: "Blogger & Products",
        description: "High-end editorial shoots for influencers and brands. Clean, aesthetic, and engaging visuals for social media.",
        image: "https://images.unsplash.com/photo-1502786968875-53842c3dc899?q=80&w=3870&auto=format&fit=crop",
    },
    {
        id: "05",
        title: "Personalized Gifts",
        description: "Custom photo frames, coffee mugs, and printed memories. The perfect gift for your loved ones.",
        image: "https://images.unsplash.com/photo-1586075010999-1317d7455d3e?q=80&w=3794&auto=format&fit=crop",
    },
];

export function Services() {
    const [expandedIds, setExpandedIds] = useState<string[]>([]);

    // On mobile, maybe only one open at a time is better? 
    // Let's toggle.
    const toggleService = (id: string) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [id] // Close others for cleaner mobile UX? Or allow multi? Let's auto-close others for "Focus"
        );
    };

    const activeService = services.find(s => expandedIds.includes(s.id));

    return (
        <section className="relative py-20 bg-[#F9F8F4] overflow-hidden min-h-[50vh]">
            {/* Background Image - Subtle Fade */}
            <div className="absolute inset-0 z-0 opacity-10 transition-opacity duration-700 pointer-events-none">
                <AnimatePresence mode="popLayout">
                    {activeService && (
                        <motion.div
                            key={activeService.image}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${activeService.image})` }}
                        />
                    )}
                </AnimatePresence>
            </div>

            <div className="container mx-auto px-6 relative z-10 max-w-2xl">
                <div className="mb-12">
                    <span className="font-space text-xs tracking-[0.2em] uppercase text-[#8B0000] mb-2 block">Our Expertise</span>
                    <h2 className="font-playfair text-4xl text-[#1A1A1A]">Services.</h2>
                </div>

                <div className="flex flex-col gap-4">
                    {services.map((service) => {
                        const isExpanded = expandedIds.includes(service.id);
                        return (
                            <motion.div
                                key={service.id}
                                className={`border-b border-black/10 pb-4 ${isExpanded ? "pb-8" : ""}`}
                            >
                                <button
                                    onClick={() => toggleService(service.id)}
                                    className="w-full flex items-center justify-between py-4 text-left group min-h-[48px]"
                                >
                                    <div className="flex items-baseline gap-4 pr-4">
                                        <span className={`font-space text-sm transition-colors duration-300 ${isExpanded ? "text-[#8B0000]" : "text-black/40"}`}>
                                            {service.id}
                                        </span>
                                        <h3 className={`font-playfair text-2xl md:text-3xl transition-colors duration-300 ${isExpanded ? "text-[#8B0000]" : "text-[#1A1A1A]"}`}>
                                            {service.title}
                                        </h3>
                                    </div>
                                    <div className={`p-2 rounded-full border transition-all duration-300 ${isExpanded ? "bg-[#8B0000] border-[#8B0000] text-white" : "border-black/10 text-black/40"}`}>
                                        {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="font-inter text-sm leading-relaxed text-[#1A1A1A]/70 pl-10 md:pl-12 max-w-prose">
                                                {service.description}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
