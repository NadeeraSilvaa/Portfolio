"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
    {
        role: "Software & Game Developer",
        company: "Freelance",
        period: "2023 - Present",
        description: "Developing custom software solutions, websites, and games for diverse clients. Specializing in Unity multiplayer systems and Next.js web applications."
    },
    {
        role: "Game Developer",
        company: "Studio Name (Placeholder)",
        period: "2022 - 2023",
        description: "Collaborated on the development of mobile and PC games. Implemented core gameplay mechanics, UI systems, and backend integration."
    },
    {
        role: "Frontend Developer",
        company: "Tech Company (Placeholder)",
        period: "2021 - 2022",
        description: "Built responsive user interfaces using React and Tailwind CSS. Optimized application performance and ensured cross-browser compatibility."
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-20">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
                    <p className="text-muted-foreground">My professional journey and career milestones.</p>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 pb-12 last:pb-0 border-l border-border/50"
                        >
                            <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />

                            <div className="bg-card p-6 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                                        <p className="text-primary font-medium">{exp.company}</p>
                                    </div>
                                    <span className="text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full w-fit">
                                        {exp.period}
                                    </span>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
