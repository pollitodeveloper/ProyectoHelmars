import { companyPrinciples } from "@/app/features/about/data/about-content";
import { Container, Reveal, SectionTitle } from "@/app/ui";

export function ValuesSection() {
    return (
        <section className="bg-[#f3e1c4] py-20">
            <Container>
                <Reveal enabled variant="section">
                    <SectionTitle>Nuestros valores</SectionTitle>
                </Reveal>
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {companyPrinciples.map((value, index) => (
                        <Reveal
                            enabled
                            key={value.title}
                            as="article"
                            variant="card"
                            delay={index * 70}
                            className="home-interactive-card rounded-4xl border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.38))] p-8 shadow-[0_20px_36px_-24px_rgba(71,38,21,0.45)]"
                        >
                            <h2 className="text-2xl font-semibold text-[#472615]">{value.title}</h2>
                            <p className="mt-4 text-base leading-relaxed text-[#61401d]">{value.description}</p>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}