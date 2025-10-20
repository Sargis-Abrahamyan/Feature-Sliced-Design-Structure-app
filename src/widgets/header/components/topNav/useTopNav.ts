"use client";

import { useEffect, useRef } from "react";

export default function useTopNav() {
    const topNavRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!topNavRef.current) return;
            if (window.scrollY > 80) {
                topNavRef.current.classList.add("scrolled");
            } else {
                topNavRef.current.classList.remove("scrolled");
            }
        };

        addEventListener("scroll", handleScroll);
        handleScroll();
        return () => removeEventListener("scroll", handleScroll);
    }, []);

    return topNavRef;
}
