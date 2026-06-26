import Image from "next/image";
import Link from "next/link";
import { Container } from "@/app/ui";

export function HeroSection() {
    return (
        <section id="inicio" className="section-pattern pattern-cacao-hero bg-[linear-gradient(135deg,#472615_0%,#61401d_48%,#744a24_100%)] py-16 sm:py-20">
            <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                <div>
                    {/* <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#fdefce]/70">
                        Cacao artesanal de origen nicaraguense
                    </p> */}
                    {/* <h1 className="text-4xl font-semibold leading-tight text-[#fdefce] sm:text-5xl lg:text-6xl">
                        Elegancia calida,
                        <span className="mt-2 block border-l-2 border-[#c08552] pl-4 text-[#f6d8b8]">
                            cacao hecho con identidad.
                        </span>
                    </h1> */}
                    {/* <p className="mt-6 max-w-2xl text-lg text-[#fdefce]/80">
                        Descubre la tradicion y calidad de Helmar&apos;s Industry. Del grano a tu mesa, productos
                        artesanales para disfrutar y compartir.
                    </p> */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="/products"
                            className="rounded-full bg-[#c08552] px-7 py-3 text-sm font-semibold text-[#2a160d] shadow-[0_20px_30px_-16px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:bg-[#d69b67]"
                        >
                            Explorar productos
                        </Link>
                        <Link
                            href="/contact"
                            className="rounded-full border border-[#fdefce]/45 px-7 py-3 text-sm font-semibold text-[#fdefce] transition hover:border-[#c08552] hover:bg-white/6"
                        >
                            Contactanos
                        </Link>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-xl">
                    <div className="card-glow relative aspect-5/4 w-full overflow-hidden rounded-[2.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(253,239,206,0.14),rgba(253,239,206,0.04))]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(253,239,206,0.15),transparent_55%)]" />
                        <Image
                            src="/images/products/Fresco-cacao-3800.png"
                            alt="Fresco de cacao artesanal Helmar's"
                            fill
                            priority
                            sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 90vw"
                            className="object-contain p-4 sm:p-6"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}