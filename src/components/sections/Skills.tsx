"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Gamepad2, Server, Smartphone } from "lucide-react";

const skills = [
    {
        category: "Frontend",
        icon: <Layout className="w-6 h-6" />,
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5/CSS3"]
    },
    {
        category: "Backend",
        icon: <Server className="w-6 h-6" />,
        items: ["Node.js", "Express", "C#", ".NET", "Firebase", "API Design"]
    },
    {
        category: "Database",
        icon: <Database className="w-6 h-6" />,
        items: ["MySQL", "MongoDB", "PostgreSQL", "Firestore"]
    },
    {
        category: "Game Dev",
        icon: <Gamepad2 className="w-6 h-6" />,
        items: ["Unity", "C#", "Photon Multiplayer", "Game Physics", "3D Math"]
    },
    {
        category: "Tools",
        icon: <Code2 className="w-6 h-6" />,
        items: ["Git", "VS Code", "Figma", "Canva", "Postman", "Docker"]
    },
    {
        category: "Mobile",
        icon: <Smartphone className="w-6 h-6" />,
        items: ["React Native", "Unity Mobile", "Responsive Design"]
    }
];

export function Skills() {
    return (
        <section id="skills" className="py-20">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
                    <p className="text-muted-foreground">My expertise across various technologies and domains.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-colors"
                        >
                            <div className="flex items-center gap-3 mb-4 text-primary">
                                {skill.icon}
                                <h3 className="font-semibold text-lg">{skill.category}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item) => (
                                    <span
                                        key={item}
                                        className="px-3 py-1 bg-secondary/50 rounded-full text-sm text-secondary-foreground border border-white/5"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
