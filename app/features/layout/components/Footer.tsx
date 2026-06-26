import Link from "next/link";
import { contactAddress, contactEmail, contactLinks } from "@/app/features/contact/data/contact-info";
import { Container } from "@/app/ui";

export function Footer() {
    return (
        <footer className="border-t border-[#c08552]/20 bg-[linear-gradient(180deg,#432918_0%,#472615_42%,#61401d_100%)] text-[#fdefce]">
            <Container>
                <div className="grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_1fr]">
                    <div className="max-w-md">
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d7a66a]">
                            Helmar&apos;s Industry
                        </p>
                        <h2 className="font-traditional-display mt-4 text-3xl leading-tight text-[#fdefce]">
                            Cacao de Nicaragua con identidad, consistencia y sabor.
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-[#fdefce]/72">
                            Elaboramos productos derivados del cacao para quienes buscan calidad confiable, cercania y una experiencia autentica en cada compra.
                        </p>
                    </div>

                    {/* <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d7a66a]">
                            Navegacion
                        </p>
                        <nav className="mt-5 flex flex-col gap-3 text-sm text-[#fdefce]/80">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="transition hover:text-[#fff4e1]"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div> */}

                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d7a66a]">
                            Contactanos
                        </p>
                        <div className="mt-5 space-y-4 text-sm leading-7 text-[#fdefce]/80">
                            <p>{contactAddress}</p>
                            <a href={`mailto:${contactEmail}`} className="block transition hover:text-[#fff4e1]">
                                {contactEmail}
                            </a>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3">
                            {contactLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-[#d7a66a]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fdefce]/88 transition hover:border-[#d7a66a] hover:text-[#fff4e1]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#d7a66a]/16 py-5 text-sm text-[#fdefce]/62 md:flex-row md:items-center md:justify-between">
                    <p>
                        © 2026 Helmar&apos;s Industry. Cacao de Nicaragua, pasion y autenticidad.
                    </p>
                    <p>Hecho con dedicacion desde 2019.</p>
                </div>
            </Container>
        </footer>
    );
}