import { Container, Reveal, SectionTitle } from "@/app/ui";
import styles from "./ContactPreview.module.css";
import Image from "next/image";


type IconName = "bean" | "box" | "cup" | "whisk" | "chefHat" | "diamond" | "medal" | "shield";

function GalleryIcon({ name, className }: { name: IconName; className?: string }) {
    const commonProps = {
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className,
        "aria-hidden": true,
    };

    switch (name) {
        case "bean":
            return (
                <Image className={className} src="/images/brand/cloche.png" alt="" width={28} height={28} />
            );
        case "box":
            return (
                <Image className={className} src="/images/brand/gestion-de-productos.png" alt="" width={28} height={28} />
                // <svg {...commonProps}>
                //     <path d="M12 3.8 18.5 7 12 10.2 5.5 7 12 3.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                //     <path d="M5.5 7v8.2L12 20l6.5-4.8V7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                //     <path d="M12 10.2V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                // </svg>
            );
        case "cup":
            return (
                <svg {...commonProps}>
                    <path d="M6 9.5h9v2.1c0 3.2-2.1 5.9-4.5 5.9S6 14.8 6 11.6V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M15 10h1.3c1.2 0 2.2 1 2.2 2.2 0 1.3-1 2.3-2.2 2.3H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M8 6.5c0 1 .7 1.4.7 2.2M11 5.8c0 1 .7 1.4.7 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M5 19h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            );
        case "whisk":
            return (
                <svg {...commonProps}>
                    <path d="M8.5 6.5c1.6-1.6 4.2-1.6 5.8 0 1.6 1.6 1.6 4.2 0 5.8L10 16.6c-.5.5-1.4.5-1.9 0l-.8-.8c-.5-.5-.5-1.4 0-1.9l4.3-4.4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="m9.4 14.1 5.6 5.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            );
        case "chefHat":
            return (
                <svg {...commonProps}>
                    <path d="M8 17.5v-4.1c-1.5-.3-2.6-1.7-2.6-3.3 0-1.9 1.5-3.4 3.3-3.4.5-1.4 1.9-2.4 3.5-2.4 1.9 0 3.5 1.4 3.8 3.2 1.5.2 2.7 1.5 2.7 3.1 0 1.7-1.3 3.1-3 3.3v4.2H8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M8 17.5h7.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            );
        case "diamond":
            return (
                <svg {...commonProps}>
                    <path d="M8 6h8l3 4-7 8-7-8 3-4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="m9 6 3 12 3-12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M5 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            );
        case "medal":
            return (
                <svg {...commonProps}>
                    <path d="m9 4 3 2 3-2v5.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <circle cx="12" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="m10.5 14 1 1 2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            );
        case "shield":
            return (
                <svg {...commonProps}>
                    <path d="M12 4.5c2 .9 4 1.4 6 1.6v4.3c0 4-2.4 7-6 8.8-3.6-1.8-6-4.8-6-8.8V6.1c2-.2 4-.7 6-1.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="m9.5 12 1.7 1.7 3.3-3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            );
    }
}

export function ContactPreview() {
    return (
        <section className="bg-[#fdefce] py-20">
            <Container>
                <Reveal enabled variant="section">
                    <SectionTitle>Tu éxito es nuestra métrica de calidad</SectionTitle>
                </Reveal>
                {/* <SectionTitle>Pensado para quienes llevan excelencia al siguiente nivel</SectionTitle> */}

                <section className={styles.helmarsSection}>
                    <div className={styles.stack}>
                        <Reveal enabled as="article" variant="card" className={`${styles.card} ${styles.traditional} home-interactive-card`}>
                            <div className={styles.leadingColumn}>
                                <div className={styles.heroIconFrame}>
                                    <GalleryIcon name="bean" className={styles.heroIconGraphic} />
                                </div>
                            </div>

                            <div className={styles.summaryColumn}>
                                <h2 className={styles.cardTitle}>Para Restaurantes</h2>
                                <p className={styles.description}>
                                    Ofrecemos el ingrediente distintivo para sus creaciones. Bases confiables que garantizan consistencia y sabor en cada platillo.
                                </p>
                                {/* <p className={styles.description}>
                                    Soluciones confiables para producción,
                                    bebidas y gastronomía.
                                </p> */}
                            </div>

                            {/* <span className={styles.separator} aria-hidden="true"></span> */}

                            {/* <div className={styles.featureColumn}>
                                {traditionalFeatures.map((feature) => (
                                    <div key={feature.title} className={styles.featureRow}>
                                        <div className={styles.iconWrap}>
                                            <GalleryIcon name={feature.icon} className={styles.iconSvg} />
                                        </div>

                                        <div>
                                            <h4 className={styles.featureTitle}>{feature.title}</h4>
                                            <p className={styles.featureText}>{feature.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div> */}

                            {/* <Link href="/contact" className={styles.arrowLink} aria-label="Ir a contacto">
                                <ArrowIcon />
                            </Link> */}
                        </Reveal>




                        <Reveal enabled as="article" variant="card" delay={80} className={`${styles.card} ${styles.premium} home-interactive-card`}>
                            {/* <div className={styles.leadingColumn}>
                                <div className={styles.heroIconFrame}>
                                    <GalleryIcon name="box" className={styles.heroIconGraphic} />
                                </div>
                            </div> */}
                            <div className={styles.leadingColumn}>
                                <div className={styles.heroIconFrame}>
                                    <GalleryIcon name="box" className={styles.heroIconGraphic} />
                                </div>
                            </div>

                            <div className={styles.summaryColumn}>
                                <h2 className={styles.cardTitle}>Para Distribuidores</h2>
                                <p className={styles.description}>
                                    Brindamos la seguridad de un producto con trazabilidad e innovación técnica. Eficiencia industrial para su cadena de suministro.
                                </p>
                            </div>

                            {/* <span className={styles.separator} aria-hidden="true"></span>

                            <div className={styles.featureColumn}>
                                {premiumFeatures.map((feature) => (
                                    <div key={feature.title} className={styles.featureRow}>
                                        <div className={styles.iconWrap}>
                                            <GalleryIcon name={feature.icon} className={styles.iconSvg} />
                                        </div>

                                        <div>
                                            <h4 className={styles.featureTitle}>{feature.title}</h4>
                                            <p className={styles.featureText}>{feature.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div> */}

                            {/* <Link href="/contact" className={styles.arrowLink} aria-label="Ir a contacto">
                                <ArrowIcon />
                            </Link> */}
                        </Reveal>
                    </div>
                </section>
            </Container>
        </section>
    );
}