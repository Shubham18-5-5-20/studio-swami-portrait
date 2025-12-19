"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const galleryImages = [
    {
        src: "https://i.pinimg.com/1200x/1f/fa/9a/1ffa9a3edb657c456ba67a8236c8d215.jpg",
        alt: "Wedding Portrait",
        category: "Wedding",
        location: "Sukhna Lake",
    },
    {
        src: "https://i.pinimg.com/1200x/77/e2/f8/77e2f874727fd4b986fc1495a7b1f3d5.jpg",
        alt: "Bridal Editorial",
        category: "Editorial",
        location: "Rock Garden",
    },
    {
        src: "https://i.pinimg.com/736x/75/48/ac/7548acc6d4c49c49edd7dd203f125f24.jpg",
        alt: "Events",
        category: "Events",
        location: "The Oberoi",
    },
    {
        src: "https://i.pinimg.com/1200x/7f/b8/2a/7fb82a10221e778280b94fc6400f380e.jpg",
        alt: "Pre-wedding",
        category: "Portrait",
        location: "Studio",
    },
    {
        src: "https://i.pinimg.com/736x/57/e6/9a/57e69a20aa6fc2932ed04ea0b87ce5da.jpg",
        alt: "Detail Shot",
        category: "Details",
        location: "Chandigarh",
    },
];

export function Gallery() {
    return (
        <section className="py-20 bg-[#F9F8F4]">
            <div className="container mx-auto px-4 max-w-lg md:max-w-4xl">
                <div className="flex flex-col gap-16 md:grid md:grid-cols-2 md:gap-8">
                    {/* Header Item */}
                    <div className="flex flex-col justify-center items-center text-center py-10 md:col-span-2">
                        <div className="w-px h-12 bg-black/10 mb-6" />
                        <h2 className="font-playfair text-4xl md:text-5xl italic text-[#1A1A1A] mb-4">
                            Cinematic <br /> Flow
                        </h2>
                        <p className="font-space text-xs tracking-widest uppercase opacity-60">
                            Scroll slowly
                        </p>
                    </div>

                    {galleryImages.map((img, i) => (
                        <GalleryItem key={i} image={img} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function GalleryItem({ image, index }: { image: typeof galleryImages[0]; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }} // Trigger slightly before center
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
                "relative group overflow-hidden w-full aspect-[4/5] md:aspect-[3/4] bg-gray-200",
                index % 2 === 0 ? "md:translate-y-12" : "md:-translate-y-12" // Stagger for desktop
            )}
        >
            <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Caption - Always visible on mobile interactions or just at bottom */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-white"
                >
                    <p className="font-playfair text-xl italic">{image.category}</p>
                    <p className="font-inter text-[10px] tracking-widest uppercase opacity-80 mt-1">{image.location}</p>
                </motion.div>
            </div>
        </motion.div>
    );
}
