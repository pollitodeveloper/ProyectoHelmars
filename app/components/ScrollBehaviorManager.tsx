"use client";

import { useEffect } from "react";

export function ScrollBehaviorManager() {
    useEffect(() => {
        const root = document.documentElement;
        const frameId = window.requestAnimationFrame(() => {
            root.classList.add("scroll-ready");
        });

        return () => {
            window.cancelAnimationFrame(frameId);
            root.classList.remove("scroll-ready");
        };
    }, []);

    return null;
}
