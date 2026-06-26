import Image from "next/image";
import { Container, Reveal } from "@/app/ui";
import styles from "./GalleryPreview.module.css";

type IconName = "bean" | "cup" | "whisk" | "chefHat" | "diamond" | "medal" | "shield";

const traditionalFeatures = [
    {
        icon: "cup" as IconName,
        title: "Bebidas",
        description: "Rendimiento y solubilidad ideal para cada preparación.",
    },
    // {
    //     icon: "whisk" as IconName,
    //     title: "Repostería",
    //     description: "Estabilidad y sabor que mantienen la consistencia del resultado.",
    // },
    {
        icon: "chefHat" as IconName,
        title: "Gastronomía",
        description: "Versatilidad para múltiples aplicaciones en cocina profesional.",
    },
];

const premiumFeatures = [
    {
        icon: "diamond" as IconName,
        title: "Origen único",
        description: "Cacao seleccionado por su perfil sensorial y pureza.",
    },
    // {
    //     icon: "medal" as IconName,
    //     title: "Pequeñas producciones",
    //     description: "Control y trazabilidad en cada lote.",
    // },
    {
        icon: "shield" as IconName,
        title: "Perfil sensorial",
        description: "Intensidad, aroma y textura excepcionales.",
    },
];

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
                <svg {...commonProps}>
                    <path d="M13.4 3.4C9 4.1 5.6 8 5.6 12.6c0 4.6 3.2 7.9 7.2 7.9 3.6 0 5.8-2.4 5.8-5.8 0-2.1-.8-4.1-2.2-5.6-1.6-1.8-1.8-3.2-1.5-5.7-.5 0-1 .1-1.5.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 7.2c1.1 2.8 1.1 6.6-.4 9.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            );
        case "cup":
            return (
                <svg {...commonProps}>
                    <path d="M6 9.5h9v2.1c0 3.2-2.1 5.9-4.5 5.9S6 14.8 6 11.6V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M15 10h1.3c1.2 0 2.2 1 2.2 2.2 0 1.3-1 2.3-2.2 2.3H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M8 6.5c0 1 .7 1.4.7 2.2M11 5.8c0 1 .7 1.4.7 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M5 19h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            );
        case "whisk":
            return (
                <svg {...commonProps}>
                    <path d="M8.5 6.5c1.6-1.6 4.2-1.6 5.8 0 1.6 1.6 1.6 4.2 0 5.8L10 16.6c-.5.5-1.4.5-1.9 0l-.8-.8c-.5-.5-.5-1.4 0-1.9l4.3-4.4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="m9.4 14.1 5.6 5.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            );
        case "chefHat":
            return (
                <svg {...commonProps}>
                    <path d="M8 17.5v-4.1c-1.5-.3-2.6-1.7-2.6-3.3 0-1.9 1.5-3.4 3.3-3.4.5-1.4 1.9-2.4 3.5-2.4 1.9 0 3.5 1.4 3.8 3.2 1.5.2 2.7 1.5 2.7 3.1 0 1.7-1.3 3.1-3 3.3v4.2H8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M8 17.5h7.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            );
        case "diamond":
            return (
                <svg {...commonProps}>
                    <path d="M8 6h8l3 4-7 8-7-8 3-4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="m9 6 3 12 3-12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M5 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            );
        case "medal":
            return (
                <svg {...commonProps}>
                    <path d="m9 4 3 2 3-2v5.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <circle cx="12" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="m10.5 14 1 1 2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            );
        case "shield":
            return (
                <svg {...commonProps}>
                    <path d="M12 4.5c2 .9 4 1.4 6 1.6v4.3c0 4-2.4 7-6 8.8-3.6-1.8-6-4.8-6-8.8V6.1c2-.2 4-.7 6-1.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="m9.5 12 1.7 1.7 3.3-3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            );
    }
}

export function GalleryPreview() {
    return (
        <section className={styles.section}>
            <Container className="max-w-7xl">
                <section className={styles.helmarsSection}>
                    <Reveal enabled className={styles.header} variant="section">
                        <h1 className={styles.title}>Excelencia desde el origen</h1>
                        <p className={styles.subtitle}>Pureza trabajada con precisión</p>
                        <span className={styles.line}></span>
                    </Reveal>

                    <div className={styles.grid}>

                        {/* LEFT CARD */}
                        <Reveal enabled as="div" motion="fade-scale" className={`${styles.card} ${styles.traditional} home-interactive-card`}>
                            <div className={styles.cardMedia}>
                                <Image className={styles.cardImage} src="/images/brand/polvo%20de%20cacao%20que%20no%20es%20de%20venta.png" alt="Cacao en polvo servido en un cuenco de madera" fill sizes="(min-width: 1280px) 50vw, 100vw" />
                                <div className={`${styles.cardOverlay} ${styles.traditionalOverlay}`}></div>
                            </div>

                            <div className={`${styles.cardContent} ${styles.contentSide}`}>

                                <div className={styles.cardBadgeRow}>
                                    <div className={styles.miniIcon}>
                                        <GalleryIcon name="bean" className={styles.iconSvg} />
                                    </div>
                                </div>


                                <h2 className={styles.cardTitle}>LÍNEA TRADICIONAL</h2>
                                {/* <h3 className={styles.cardEyebrow}>LÍNEA TRADICIONAL</h3> */}

                                <span className={styles.miniLine}></span>

                                <p className={styles.description}>
                                    Soluciones confiables para producción,
                                    bebidas y gastronomía.
                                </p>

                                <div className={styles.featureList}>
                                    {traditionalFeatures.map((feature) => (
                                        <div key={feature.title} className={styles.feature}>
                                            <div className={styles.iconWrap}>
                                                <GalleryIcon name={feature.icon} className={styles.iconSvg} />
                                            </div>

                                            <div>
                                                <h4 className={styles.featureTitle}>{feature.title}</h4>
                                                <p className={styles.featureText}>{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* <div className={styles.bottomFeatures}>
                                    {traditionalHighlights.map((highlight) => (
                                        <div key={highlight} className={styles.bottomFeatureItem}>
                                            <span className={styles.bottomFeatureIcon}>
                                                <GalleryIcon name="bean" className={styles.bottomFeatureIconSvg} />
                                            </span>
                                            <span>{highlight}</span>
                                        </div>
                                    ))}
                                </div> */}

                            </div>
                        </Reveal>


                        <Reveal enabled as="div" motion="fade-scale" delay={80} className={`${styles.card} ${styles.premium} home-interactive-card`}>
                            <div className={styles.cardMedia}>
                                <Image className={styles.cardImage} src="/images/brand/pasta%20de%20cacao%20que%20no%20es%20de%20venta.png" alt="Pasta de cacao premium en un cuenco oscuro" fill sizes="(min-width: 1280px) 50vw, 100vw" />
                                <div className={`${styles.cardOverlay} ${styles.premiumOverlay}`}></div>
                            </div>

                            <div className={`${styles.cardContent} ${styles.premiumContent}`}>

                                <div>
                                    <div className={styles.cardBadgeRow}>
                                        <div className={`${styles.miniIcon} ${styles.premiumMiniIcon}`}>
                                            <GalleryIcon name="bean" className={styles.iconSvg} />
                                        </div>
                                    </div>

                                    {/* <span className={styles.premiumSmall}>
                                        Especialidades
                                    </span> */}

                                    <h2 className={styles.premiumTitle}>by Helmar&apos;s</h2>

                                    <span className={styles.signature}>
                                        PREMIUM
                                        
                                    </span>

                                    <span className={styles.miniLine}></span>

                                    <p className={styles.premiumIntro}>
                                        Especialidades desarrolladas
                                        para experiencias de alto valor.
                                    </p>
                                </div>

                                <div className={styles.premiumFeatureList}>
                                    {premiumFeatures.map((feature) => (
                                        <div key={feature.title} className={styles.premiumFeature}>
                                            <div className={styles.premiumFeatureIcon}>
                                                <GalleryIcon name={feature.icon} className={styles.iconSvg} />
                                            </div>

                                            <div>
                                                <h4 className={styles.premiumFeatureTitle}>{feature.title}</h4>
                                                <p className={styles.premiumFeatureText}>{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </div>

                            <div className={styles.premiumSeal}>
                                <Image
                                    src="/images/brand/by%20herlmars.png"
                                    alt="Sello By Helmar's"
                                    fill
                                    sizes="(max-width: 768px) 128px, 248px"
                                    // sizes=""
                                    // quality={100}
                                />
                            </div>

                            <div className={styles.signatureMark}>H</div>

                        </Reveal>

                    </div>

                    {/* <div className={styles.footerValues}>
                        <span>Rigor técnico</span>
                        <span>Trazabilidad</span>
                        <span>Innovación</span>
                        <span>Tu éxito, nuestra métrica</span>
                    </div> */}
                </section>
            </Container>
        </section>
    );
}