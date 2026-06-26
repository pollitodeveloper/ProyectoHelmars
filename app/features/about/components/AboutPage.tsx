import { AboutHero } from "./AboutHero";
import { CompanyHistory } from "./CompanyHistory";
import { MissionVision } from "./MissionVision";
import { ValuesSection } from "./ValuesSection";

export function AboutPage() {
    return (
        <main>
            <AboutHero />
            <CompanyHistory />
            <MissionVision />
            <ValuesSection />
        </main>
    );
}