"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "They didn't just take photos, they captured the way it felt.",
        name: "Aditi & Rohan",
        image: "https://i.pinimg.com/1200x/ba/10/0f/ba100f6bfa41e47516fb7d44480b6c6c.jpg",
    },
    {
        quote: "Professional, patient, and incredibly talented team.",
        name: "Meera K.",
        image: "https://i.pinimg.com/736x/33/55/09/335509f88bb739b1e5978a916c6a4f88.jpg",
    },
    {
        quote: "The best photography studio in Chandigarh, hands down.",
        name: "Vikram Singh",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
    },
    {
        quote: "Magical results. Recommended for weddings.",
        name: "Sanya & Kabir",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1887&auto=format&fit=crop",
    },
];

export function Testimonials() {
    return (
        <section className="py-24 bg-[#F9F8F4] overflow-hidden">
            <div className="container mx-auto px-0 md:px-4">
                <div className="px-6 mb-12">
                    <h2 className="font-playfair text-4xl text-[#1A1A1A]">Stories of Love.</h2>
                </div>

                {/* Swipeable Carousel */}
                <div className="w-full overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 pb-12">
                    <div className="flex gap-4 w-max">
                        {testimonials.map((t, i) => (
                            <div
                                key={i}
                                className="snap-center shrink-0 w-[80vw] md:w-[350px] relative rounded-2xl overflow-hidden aspect-[4/5] group"
                            >
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/40 p-6 flex flex-col justify-end">
                                    <Quote className="w-6 h-6 text-white/50 mb-4 rotate-180" />
                                    <p className="font-playfair text-2xl text-white mb-4 leading-tight">
                                        "{t.quote}"
                                    </p>
                                    <p className="font-space text-xs text-white/90 uppercase tracking-widest">
                                        — {t.name}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
