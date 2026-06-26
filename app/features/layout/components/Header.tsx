"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/app/ui";
import { navItems } from "@/app/features/layout/data/navigation";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [openMobileItem, setOpenMobileItem] = useState<string | null>(null);
    const pathname = usePathname();

    const clearLinkFocus = (event: MouseEvent<HTMLAnchorElement>) => {
        event.currentTarget.blur();
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#61401d]/88 backdrop-blur-xl">
            <Container>
                <nav className="flex flex-wrap items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center rounded-3xl transition"
                        aria-label="Helmar's Industry"
                    >
                        <Image
                            src="/logos/Recurso 1@4x.png"
                            alt="Helmar's Industry"
                            width={244}
                            height={223}
                            priority
                            className="m-6 h-auto w-auto object-contain p-0"
                        />
                    </Link>

                    {/* Este boton solo aparece en dispositivos móviles */}
                    <button
                        type="button"
                        aria-label="Abrir menu"
                        onClick={() => setIsOpen((current) => !current)}
                        className="rounded-xl border border-white/10 p-2 text-2xl text-[#fdefce] transition hover:bg-white/5 md:hidden"
                    >
                        {isOpen ? "✕" : "☰"}
                    </button>

                    <ul className="hidden items-center gap-7 md:flex">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

                            return (
                                <li key={item.href} className="group relative">
                                    <Link
                                        className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] transition hover:text-[#c08552] ${isActive ? "text-[#c08552]" : "text-[#fdefce]/82"}`}
                                        href={item.href}
                                        onClick={clearLinkFocus}
                                    >
                                        {item.label}
                                        {item.children ? <span className="text-xs">▾</span> : null}
                                    </Link>

                                    {item.children ? (
                                        <div className="pointer-events-none absolute left-1/2 top-full z-20 w-80 -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                                            <div className="rounded-3xl border border-white/10 bg-[#472615]/96 p-3 shadow-[0_24px_45px_-18px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        className="block rounded-[1.2rem] px-4 py-3 transition hover:bg-white/6"
                                                        onClick={clearLinkFocus}
                                                    >
                                                        <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-[#fdefce]">
                                                            {child.label}
                                                        </span>
                                                        {child.description ? (
                                                            <span className="mt-1 block text-sm leading-relaxed text-[#fdefce]/68">
                                                                {child.description}
                                                            </span>
                                                        ) : null}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>

                    <ul
                        className={`mt-4 w-full flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-[#472615]/95 p-5 md:hidden ${isOpen ? "flex" : "hidden"}`}
                    >
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                            const isExpanded = openMobileItem === item.href;

                            return (
                                <li key={item.href} className="rounded-[1.4rem] border border-white/8 bg-white/4 px-2 py-1">
                                    <div className="flex items-center gap-2">
                                        <Link
                                            className={`flex-1 px-3 py-3 text-center text-base font-semibold uppercase tracking-[0.18em] transition hover:text-[#c08552] ${isActive ? "text-[#c08552]" : "text-[#fdefce]"}`}
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {item.label}
                                        </Link>

                                        {item.children ? (
                                            <button
                                                type="button"
                                                aria-label={`Mostrar opciones de ${item.label}`}
                                                className="rounded-xl px-3 py-2 text-[#fdefce]"
                                                onClick={() => setOpenMobileItem((current) => (current === item.href ? null : item.href))}
                                            >
                                                {isExpanded ? "−" : "+"}
                                            </button>
                                        ) : null}
                                    </div>

                                    {item.children && isExpanded ? (
                                        <div className="mb-2 mt-1 flex flex-col gap-2 px-2 pb-2">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    href={child.href}
                                                    className="rounded-2xl border border-white/8 bg-black/10 px-4 py-3 text-left transition hover:bg-white/6"
                                                    onClick={() => {
                                                        setOpenMobileItem(null);
                                                        setIsOpen(false);
                                                    }}
                                                >
                                                    <span className="block text-sm font-semibold uppercase tracking-[0.15em] text-[#fdefce]">
                                                        {child.label}
                                                    </span>
                                                    {child.description ? (
                                                        <span className="mt-1 block text-sm leading-relaxed text-[#fdefce]/68">
                                                            {child.description}
                                                        </span>
                                                    ) : null}
                                                </Link>
                                            ))}
                                        </div>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </Container>
        </header>
    );
}