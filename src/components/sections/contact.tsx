"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageCircle, Phone, MapPin, ChevronDown, ChevronUp } from "lucide-react";

export function Contact() {
    const [isAddressOpen, setIsAddressOpen] = useState(false);

    return (
        <section className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-[#111]">
            {/* Background Image - Cinematic Dark */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/70 z-10" />
                <img
                    src="https://i.pinimg.com/736x/0a/6e/c4/0a6ec4d5a634b943f4b38e143d2dd5fd.jpg"
                    alt="Contact Background"
                    className="w-full h-full object-cover opacity-60"
                />
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-6 max-w-xl mx-auto text-white w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="font-playfair text-5xl md:text-7xl mb-8 leading-tight"
                >
                    Let’s create <br /> your memories.
                </motion.h2>

                {/* Collapsible Address */}
                <div className="mb-12 border border-white/10 rounded-lg bg-white/5 overflow-hidden backdrop-blur-sm">
                    <button
                        onClick={() => setIsAddressOpen(!isAddressOpen)}
                        className="w-full flex items-center justify-between p-4 text-left"
                    >
                        <div className="flex items-center gap-3 text-white/90">
                            <MapPin className="w-5 h-5" />
                            <span className="font-space text-sm tracking-wide uppercase">Visit Studio</span>
                        </div>
                        {isAddressOpen ? <ChevronUp className="w-4 h-4 text-white/50" /> : <ChevronDown className="w-4 h-4 text-white/50" />}
                    </button>

                    <AnimatePresence>
                        {isAddressOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="p-4 pt-0 text-white/70 font-inter text-sm leading-relaxed border-t border-white/10 mx-4 mt-2">
                                    <p>Phase-2, Ram Darbar,</p>
                                    <p>Chandigarh, 160002</p>
                                    <a
                                        href="https://maps.google.com?q=Studio+Swami+Portraits+Chandigarh"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#25D366] hover:underline mt-2 inline-block text-xs uppercase tracking-wider"
                                    >
                                        Open in Maps ↗
                                    </a>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Divider space for fixed buttons */}
                <div className="h-24"></div>
            </div>

            {/* Sticky Conversion Zone (Fixed Bottom Right) */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
            >
                {/* Call Button (Secondary) */}
                <a
                    href="tel:09357576660"
                    className="flex justify-center items-center w-12 h-12 bg-white text-black rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
                    aria-label="Call Now"
                >
                    <Phone className="w-5 h-5 fill-black" />
                </a>

                {/* WhatsApp Button (Primary) */}
                <a
                    href="https://wa.me/919357576660"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg font-medium hover:brightness-110 transition-all active:scale-95"
                >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span className="font-inter text-sm font-bold tracking-wide">WhatsApp</span>
                </a>
            </motion.div>

            {/* Footer */}
            <div className="absolute bottom-8 w-full text-center text-white/30 text-[10px] font-space tracking-widest uppercase">
                © {new Date().getFullYear()} Studio Swami Portraits
            </div>
        </section>
    );
}
