"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const projects = [
    {
        title: "Multiplayer FPS Game",
        description: "A fast-paced multiplayer first-person shooter built with Unity and Photon. Features real-time networking, matchmaking, and custom weapon systems.",
        tags: ["Unity", "C#", "Photon", "Multiplayer"],
        image: "/project-1.jpg", // Placeholder
        github: "https://github.com",
        demo: "https://example.com"
    },
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive admin dashboard for managing products, orders, and analytics. Built with Next.js and Tailwind CSS.",
        tags: ["Next.js", "React", "Tailwind", "Charts"],
        image: "/project-2.jpg", // Placeholder
        github: "https://github.com",
        demo: "https://example.com"
    },
    {
        title: "Portfolio Website",
        description: "A premium personal portfolio website featuring smooth animations, AI chatbot integration, and SEO optimization.",
        tags: ["Next.js", "Framer Motion", "AI", "TypeScript"],
        image: "/project-3.jpg", // Placeholder
        github: "https://github.com",
        demo: "https://example.com"
    }
];

export function Projects() {
    return (
        <section id="projects" className="py-20 bg-secondary/30">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-muted-foreground">A selection of my recent work in game and web development.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-card rounded-xl overflow-hidden border border-border/50 card-interactive"
                        >
                            <div className="relative h-48 bg-muted overflow-hidden">
                                {/* Placeholder for image */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20 group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                    Project Preview
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <Button variant="outline" size="sm" className="flex-1" asChild>
                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                            <Github className="w-4 h-4 mr-2" /> Code
                                        </a>
                                    </Button>
                                    <Button variant="default" size="sm" className="flex-1" asChild>
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="w-4 h-4 mr-2" /> Demo
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
