"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8">About Me</h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        I am a passionate Software & Game Developer with over 3 years of experience in creating immersive digital experiences.
                        My journey bridges the gap between high-performance software engineering and creative game development.
                        I specialize in building scalable web applications with Next.js and React, as well as developing engaging multiplayer games using Unity and Photon.
                    </p>
                    <div className="flex justify-center">
                        <Button variant="outline" className="gap-2">
                            <Download size={16} /> Download Resume
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
