import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 py-12">
            <div className="container px-4 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400 mb-4 inline-block">
                            NW
                        </Link>
                        <p className="text-muted-foreground max-w-sm">
                            Building the future of digital experiences. Let's create something amazing together.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</Link></li>
                            <li><Link href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</Link></li>
                            <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4 mb-4">
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="mailto:contact@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>
                        <Button variant="outline" size="sm" className="w-full" asChild>
                            <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
                                Hire on Fiverr <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                        </Button>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Nadeera Weerasinghe. All rights reserved.
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Designed & Built with Next.js
                    </p>
                </div>
            </div>
        </footer>
    );
}
