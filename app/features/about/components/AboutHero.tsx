import { Container, Reveal } from "@/app/ui";

export function AboutHero() {
    return (
        <section className="section-pattern pattern-cacao-hero bg-[linear-gradient(135deg,#432918_0%,#61401d_48%,#472615_100%)] py-20 sm:py-24">
            <Container className="max-w-5xl text-center">
                <Reveal enabled variant="section">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#fdefce]/70">
                        Helmar&apos;s Industry
                    </p>
                </Reveal>
                <Reveal enabled variant="section" delay={60}>
                    <h1 className="font-traditional-display text-4xl leading-tight text-[#fdefce] sm:text-5xl lg:text-6xl">
                        Una marca construida alrededor del cacao, la familia y el origen.
                    </h1>
                </Reveal>
                <Reveal enabled variant="section" delay={120}>
                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#fdefce]/80">
                        Creamos productos con identidad nicaraguense, cuidando desde la seleccion del ingrediente hasta la experiencia final del cliente.
                    </p>
                </Reveal>
            </Container>
        </section>
    );
}