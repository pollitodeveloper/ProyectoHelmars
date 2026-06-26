"use client";

import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type RevealElement = "article" | "div" | "section";
type RevealMotion = "fade-scale" | "fade-up";

type RevealProps = HTMLAttributes<HTMLElement> & {
    as?: RevealElement;
    children: ReactNode;
    delay?: number;
    enabled?: boolean;
    motion?: RevealMotion;
    variant?: "card" | "section";
};

export function Reveal({
    as = "div",
    children,
    className = "",
    delay = 0,
    enabled = true,
    motion,
    style,
    variant = "section",
    ...props
}: RevealProps) {
    const elementRef = useRef<HTMLElement | null>(null);
    const [isVisible, setIsVisible] = useState(!enabled);
    const resolvedMotion = motion ?? (variant === "card" ? "fade-up" : "fade-up");

    useEffect(() => {
        if (!enabled) {
            setIsVisible(true);
            return;
        }

        setIsVisible(false);

        const node = elementRef.current;

        if (!node) {
            return;
        }

        const isInViewport = () => {
            const rect = node.getBoundingClientRect();
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            return rect.bottom >= 0 && rect.top <= viewportHeight;
        };

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
            const frameId = window.requestAnimationFrame(() => {
                setIsVisible(true);
            });

            return () => window.cancelAnimationFrame(frameId);
        }

        let initialFrameId: number | undefined;

        if (isInViewport()) {
            initialFrameId = window.requestAnimationFrame(() => {
                setIsVisible(true);
            });
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                const hasEntered = entry.isIntersecting && entry.intersectionRatio >= 0.08;
                setIsVisible(hasEntered);
            },
            {
                root: null,
                rootMargin: "0px 0px -30px 0px",
                threshold: 0.08,
            }
        );

        observer.observe(node);

        return () => {
            if (typeof initialFrameId === "number") {
                window.cancelAnimationFrame(initialFrameId);
            }

            observer.disconnect();
        };
    }, [enabled]);

    const revealClassName = [
        enabled ? (resolvedMotion === "fade-scale" ? "scroll-reveal-fade-scale" : "scroll-reveal") : "",
        enabled && isVisible ? "revealed" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const revealStyle = {
        ...(style as CSSProperties),
        ["--reveal-delay" as string]: enabled && isVisible ? `${delay}ms` : "0ms",
    };

    if (as === "article") {
        return (
            <article {...props} ref={elementRef as React.RefObject<HTMLElement>} className={revealClassName} style={revealStyle}>
                {children}
            </article>
        );
    }

    if (as === "section") {
        return (
            <section {...props} ref={elementRef as React.RefObject<HTMLElement>} className={revealClassName} style={revealStyle}>
                {children}
            </section>
        );
    }

    return (
        <div {...props} ref={elementRef as React.RefObject<HTMLDivElement>} className={revealClassName} style={revealStyle}>
            {children}
        </div>
    );
}