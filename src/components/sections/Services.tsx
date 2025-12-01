"use client";

import { motion } from "framer-motion";
import { Gamepad2, Globe, Server, Smartphone, ShoppingBag, Code } from "lucide-react";

const services = [
    {
        title: "Game Development",
        description: "Full-cycle game development using Unity. Specializing in multiplayer systems (Photon), 2D/3D mechanics, and performance optimization.",
        icon: <Gamepad2 className="w-10 h-10 text-blue-400" />
    },
    {
        title: "Web Development",
        description: "Custom websites and web applications built with Next.js, React, and Tailwind CSS. Fast, SEO-optimized, and responsive.",
        icon: <Globe className="w-10 h-10 text-violet-400" />
    },
    {
        title: "Multiplayer Systems",
        description: "Architecting and implementing robust multiplayer networking solutions for games and real-time applications.",
        icon: <Server className="w-10 h-10 text-indigo-400" />
    },
    {
        title: "Mobile Apps",
        description: "Cross-platform mobile application development for iOS and Android using React Native or Unity.",
        icon: <Smartphone className="w-10 h-10 text-cyan-400" />
    },
    {
        title: "E-Commerce",
        description: "Shopify store setup, customization, and custom theme development to boost your online sales.",
        icon: <ShoppingBag className="w-10 h-10 text-emerald-400" />
    },
    {
        title: "Custom Software",
        description: "Tailored software solutions to automate business processes, including POS systems and inventory management.",
        icon: <Code className="w-10 h-10 text-pink-400" />
    }
];

export function Services() {
    return (
        <section id="services" className="py-20 bg-secondary/30">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">My Services</h2>
                    <p className="text-muted-foreground">Professional solutions tailored to your needs.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-card p-8 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 group"
                        >
                            <div className="mb-6 p-3 bg-background rounded-lg w-fit group-hover:scale-110 transition-transform duration-300 border border-border/50">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
