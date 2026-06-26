import { Container, Reveal } from "@/app/ui";


// Esto dira otra cosa, pero no es un preview, es la seccion completa, con imagen y todo. El preview deberia ser solo el texto, y el boton de conocer mas, y al hacer click ahi se muestra la imagen y el texto completo. O algo asi. Porque esto no es un preview, es la seccion completa.
export function AboutPreview() {
    return (
        // <section className="section-pattern pattern-cacao-hero py-20 sm:py-24">
        // <section className="section-pattern pattern-cacao-hero bg-[linear-gradient(135deg,#472615_0%,#61401d_48%,#744a24_100%)] py-20 sm:py-24">
        <section className="section-pattern pattern-cacao-hero bg-[linear-gradient(135deg,#432918_0%,#61401d_48%,#472615_100%)] py-20 sm:py-24">
            <Container className="max-w-5xl text-center">
                <Reveal enabled variant="section">
                    {/* <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#fdefce]/70">
                        Helmar&apos;s Industry
                    </p> */}
                    <h1 className="font-traditional-display text-4xl leading-tight text-[#fdefce] sm:text-5xl lg:text-6xl">
                        Expertos en cacao, especializados en transformar calidad en experiencias memorables
                    </h1>
                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#fdefce]/80">
                        Garantizamos productos derivados del cacao de la más alta calidad, con disponibilidad inmediata y tiempos de entrega rápidos, para quienes buscan lo mejor.
                    </p>
                    {/* <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#fdefce]/80">
                        Creamos productos con identidad nicaraguense, cuidando desde la seleccion del ingrediente hasta la experiencia final del cliente.
                    </p> */}
                </Reveal>
            </Container>
        </section>
        
    );
}