import { Container, Reveal } from "@/app/ui";

export function ContactHero() {
    return (
        <section className="bg-[linear-gradient(135deg,#432918_0%,#61401d_48%,#472615_100%)] py-20 sm:py-24">
            <Container className="max-w-5xl text-center">
                <Reveal enabled variant="section">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#fdefce]/70">Contacto</p>
                </Reveal>
                <Reveal enabled variant="section" delay={60}>
                    <h1 className="font-traditional-display text-4xl leading-tight text-[#fdefce] sm:text-5xl lg:text-6xl">
                        Conversemos sobre productos, disponibilidad y pedidos.
                    </h1>
                </Reveal>
                <Reveal enabled variant="section" delay={120}>
                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#fdefce]/80">
                        Si necesitas informacion comercial o una recomendacion segun tu consumo, este es el punto de contacto principal.
                    </p>
                </Reveal>
            </Container>
        </section>
    );
}