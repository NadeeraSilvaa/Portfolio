"use client";

import { useEffect, useState } from "react";

export function CursorGlow() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        window.addEventListener("mousemove", handleMouseMove);
        document.body.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.body.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <>
            {/* Large glow */}
            <div
                className="pointer-events-none fixed z-50 mix-blend-screen"
                style={{
                    left: position.x,
                    top: position.y,
                    transform: "translate(-50%, -50%)",
                }}
            >
                <div className="h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
            </div>

            {/* Small cursor dot */}
            <div
                className="pointer-events-none fixed z-50 h-2 w-2 rounded-full bg-blue-400 mix-blend-screen"
                style={{
                    left: position.x,
                    top: position.y,
                    transform: "translate(-50%, -50%)",
                }}
            />
        </>
    );
}
