import { aboutNarrative } from "@/app/features/about/data/about-content";
import { Container, Reveal, SectionTitle } from "@/app/ui";

export function CompanyHistory() {
    return (
        <section className="bg-[#fdefce] py-20">
            <Container>
                <Reveal enabled variant="section">
                    <SectionTitle>Nuestra trayectoria</SectionTitle>
                </Reveal>
                <Reveal enabled variant="section" delay={70} className="w-full max-w-6xl space-y-5 text-lg leading-relaxed text-[#472615]">
                    {aboutNarrative.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </Reveal>
            </Container>
        </section>
    );
}