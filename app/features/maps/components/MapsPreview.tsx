import { Container, Reveal, SectionTitle } from "@/app/ui";
import { featuredLocation } from "../data/locations";
import { LocationsMap } from "./LocationsMap";

export function MapsPreview() {
    return (
        <section className="section-pattern pattern-cacao-panel bg-[#fff8ee] py-20 sm:py-24">
            <Container>
                <Reveal enabled variant="section">
                    <SectionTitle>Encuentranos</SectionTitle>
                </Reveal>

                <Reveal enabled motion="fade-scale" className="space-y-6" delay={80}>
                    <LocationsMap className="home-interactive-card" locations={[featuredLocation]} />

                    {/* <div className="flex justify-center sm:justify-start">
                        <Link
                            href={featuredLocation.googleMapsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex rounded-full bg-[#472615] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#fdefce] transition hover:bg-[#61401d]"
                        >
                            Abrir en Google Maps
                        </Link>
                    </div> */}
                </Reveal>
            </Container>
        </section>
    );
}