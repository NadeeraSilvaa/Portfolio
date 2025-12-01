"use client";

import { useEffect, useRef, ReactNode } from "react";

interface ParallaxProps {
    children: ReactNode;
    speed?: number;
    className?: string;
}

export function ParallaxLayer({ children, speed = 0.5, className = "" }: ParallaxProps) {
    const layerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!layerRef.current) return;

            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPos = (clientX - innerWidth / 2) * speed;
            const yPos = (clientY - innerHeight / 2) * speed;

            layerRef.current.style.transform = `translate(${xPos}px, ${yPos}px)`;
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [speed]);

    return (
        <div
            ref={layerRef}
            className={`transition-transform duration-200 ease-out ${className}`}
        >
            {children}
        </div>
    );
}
