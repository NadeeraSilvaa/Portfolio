"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "Client Name",
        role: "CEO, Tech Startup",
        content: "Nadeera delivered an exceptional platform that exceeded our expectations. The attention to detail and performance optimization was outstanding.",
        initials: "CN"
    },
    {
        name: "Project Manager",
        role: "Game Studio",
        content: "Working with Nadeera on our multiplayer game was a breeze. His knowledge of Photon and Unity networking is top-notch.",
        initials: "PM"
    },
    {
        name: "Business Owner",
        role: "E-Commerce Brand",
        content: "Our sales increased significantly after the website redesign. The new UI is beautiful and the site is incredibly fast.",
        initials: "BO"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-20">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h2>
                    <p className="text-muted-foreground">What people say about working with me.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-card p-8 rounded-xl border border-border/50 relative"
                        >
                            <Quote className="absolute top-6 right-6 text-primary/20 w-10 h-10" />
                            <p className="text-muted-foreground mb-6 relative z-10 italic">"{testimonial.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-lg">
                                    {testimonial.initials}
                                </div>
                                <div>
                                    <h4 className="font-bold">{testimonial.name}</h4>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
