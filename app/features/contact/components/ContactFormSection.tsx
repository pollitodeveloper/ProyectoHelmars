"use client";

import { FormEvent, useState } from "react";
import { contactAddress, contactEmail, contactLinks } from "@/app/features/contact/data/contact-info";
import { Container, Reveal, SectionTitle } from "@/app/ui";

export function ContactFormSection() {
    const [feedback, setFeedback] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const nombre = String(formData.get("nombre") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const telefono = String(formData.get("telefono") ?? "").trim();
        const mensaje = String(formData.get("mensaje") ?? "").trim();

        const subject = encodeURIComponent(`Consulta desde la web de ${nombre}`);
        const body = encodeURIComponent(
            [
                `Nombre: ${nombre}`,
                `Correo: ${email}`,
                `Telefono: ${telefono || "No proporcionado"}`,
                "",
                "Mensaje:",
                mensaje,
            ].join("\n"),
        );

        window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
        form.reset();
        setFeedback(`Se abrio tu correo para enviar el mensaje a ${contactEmail}.`);
    };

    return (
        <section className="bg-[#f7ead5] py-20">
            <Container>
                <Reveal enabled variant="section">
                    <SectionTitle>Hablemos</SectionTitle>
                </Reveal>

                <Reveal
                    enabled
                    as="div"
                    motion="fade-scale"
                    delay={60}
                    className="grid gap-8 rounded-[3rem] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0.28))] p-7 shadow-[0_18px_40px_-24px_rgba(71,38,21,0.45)] backdrop-blur-sm md:grid-cols-[1.2fr_0.8fr] md:p-10"
                >
                    <div className="home-interactive-card rounded-4xl">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <input
                                type="text"
                                name="nombre"
                                placeholder="Nombre completo *"
                                required
                                className="w-full rounded-full border border-[#c08552]/18 bg-[#fffaf1] px-5 py-3 text-[#472615] outline-none transition focus:border-[#c08552] focus:ring-4 focus:ring-[#c08552]/15"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Correo electronico *"
                                required
                                className="w-full rounded-full border border-[#c08552]/18 bg-[#fffaf1] px-5 py-3 text-[#472615] outline-none transition focus:border-[#c08552] focus:ring-4 focus:ring-[#c08552]/15"
                            />
                            <input
                                type="tel"
                                name="telefono"
                                placeholder="Telefono (opcional)"
                                className="w-full rounded-full border border-[#c08552]/18 bg-[#fffaf1] px-5 py-3 text-[#472615] outline-none transition focus:border-[#c08552] focus:ring-4 focus:ring-[#c08552]/15"
                            />
                            <textarea
                                rows={4}
                                name="mensaje"
                                placeholder="Que producto te interesa? Cuentanos..."
                                required
                                className="w-full resize-y rounded-3xl border border-[#c08552]/18 bg-[#fffaf1] px-5 py-3 text-[#472615] outline-none transition focus:border-[#c08552] focus:ring-4 focus:ring-[#c08552]/15"
                            />

                            <button
                                type="submit"
                                className="home-interactive-button w-full rounded-full bg-[#61401d] px-6 py-3 text-sm font-semibold text-[#fdefce] shadow-[0_18px_28px_-16px_rgba(71,38,21,0.7)] transition hover:-translate-y-0.5 hover:bg-[#472615]"
                            >
                                Enviar mensaje
                            </button>
                            <p className="text-sm text-[#6b4a2a]">{feedback}</p>
                        </form>
                    </div>

                    <aside className="home-interactive-card section-pattern pattern-cacao-panel rounded-[2.25rem] border border-white/10 bg-[linear-gradient(180deg,#472615_0%,#61401d_100%)] p-7 text-[#fdefce]">
                        <h2 className="mb-5 text-3xl font-semibold">Visitanos</h2>
                        <p className="mb-4 text-base leading-relaxed">{contactAddress}</p>
                        <a href={`mailto:${contactEmail}`} className="text-base font-medium transition hover:text-[#a5652c]">
                            {contactEmail}
                        </a>

                        <div className="mt-7 flex gap-3">
                            {contactLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="home-interactive-button rounded-full border border-[#fdefce]/25 px-4 py-2 text-sm font-semibold text-[#fdefce] transition hover:border-[#c08552] hover:text-[#c08552]"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        <p className="mt-6 text-sm">Escribenos. Te asesoramos sobre productos, volumenes y disponibilidad.</p>
                    </aside>
                </Reveal>
            </Container>
        </section>
    );
}