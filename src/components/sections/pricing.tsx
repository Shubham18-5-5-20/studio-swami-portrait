"use client";

import { motion } from "framer-motion";

const pricingItems = [
    { service: "Wedding Portraits", price: "₹50,000+" },
    { service: "Outdoor Shoot", price: "₹500 /photo" },
    { service: "Passport Photos", price: "₹100 (8 copies)" },
    { service: "Blogger Shoots", price: "₹8k - ₹25k" },
];

export function Pricing() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-sm md:max-w-2xl">
                <div className="flex flex-col items-center mb-12 text-center">
                    <span className="font-space text-xs tracking-[0.2em] text-[#8B0000] uppercase mb-4">Investment</span>
                    <h2 className="font-playfair text-4xl text-[#1A1A1A]">Transparent<br />Pricing.</h2>
                </div>

                <div className="flex flex-col gap-6">
                    {pricingItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="flex items-center justify-between p-6 rounded-lg bg-[#F9F8F4] border border-gray-100/50 hover:border-[#8B0000]/20 transition-all duration-300"
                        >
                            <h3 className="font-playfair text-xl text-[#1A1A1A]">
                                {item.service}
                            </h3>
                            <span className="font-space text-base font-semibold text-[#8B0000]">
                                {item.price}
                            </span>
                        </motion.div>
                    ))}

                    <p className="text-center font-inter text-xs text-gray-400 mt-4 leading-relaxed">
                        Prices may vary based on customization.<br />Contact us for a tailored quote.
                    </p>
                </div>
            </div>
        </section>
    );
}
