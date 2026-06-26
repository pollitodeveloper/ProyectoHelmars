import { Container, Reveal, SectionTitle } from "@/app/ui";
import { salesLocations } from "../data/locations";
import { LocationsMap } from "./LocationsMap";

export function LocationsSection() {
    return (
        <section className="section-pattern pattern-cacao-panel py-20 sm:py-24">
            <Container>
                <Reveal enabled variant="section">
                    <div>
                        <SectionTitle>Puntos de venta</SectionTitle>
                    </div>
                </Reveal>

                <Reveal enabled as="div" motion="fade-scale" delay={70} className="home-interactive-card mx-auto max-w-6xl">
                    {/* <p className="mb-6 max-w-2xl text-base leading-relaxed text-[#61401d]">
                        Toca cualquiera de los puntos del mapa para ver el nombre del lugar, la direccion y el acceso directo a Google Maps.
                    </p> */}
                    <LocationsMap locations={salesLocations} />
                </Reveal>
            </Container>
        </section>
    );
}