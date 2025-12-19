"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Clock, Camera } from "lucide-react";

const trustItems = [
    { icon: Star, text: "4.9 Rating (559 Reviews)", highlight: true },
    { icon: Clock, text: "24×7 Passport Photos", highlight: false },
    { icon: MapPin, text: "Chandigarh Studio", highlight: false },
];

export function TrustStrip() {
    return (
        <section className="relative z-30 bg-[#F9F8F4] border-b border-gray-200/50 py-4">
            {/* Mobile: Swipeable Chips | Desktop: Centered Flex */}
            <div className="w-full overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 md:px-0">
                <div className="flex md:justify-center items-center gap-3 w-max md:w-full">
                    {trustItems.map((item, index) => (
                        <div
                            key={index}
                            className="snap-center shrink-0 flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100"
                        >
                            <item.icon
                                className={`w-4 h-4 ${item.highlight ? "text-yellow-500 fill-yellow-500" : "text-[#1A1A1A]/70"
                                    }`}
                            />
                            <span className="font-inter text-xs md:text-sm text-[#1A1A1A] font-medium tracking-wide whitespace-nowrap">
                                {item.text}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
