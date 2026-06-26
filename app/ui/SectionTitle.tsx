type SectionTitleProps = {
    children: string;
    tone?: "dark" | "light";
};

export function SectionTitle({ children, tone = "dark" }: SectionTitleProps) {
    const textColor = tone === "light" ? "text-[#fdefce]" : "text-[#472615]";
    // const bodyColor = tone === "light" ? "text-[#fdefce]/80" : "text-[#472615]";
    const accentColor = tone === "light" ? "bg-[#c08552]" : "bg-[#c08552]";

    return (
        <div className="mb-14 text-center">
            <h2 className={`font-traditional-display text-4xl ${textColor} sm:text-5xl`}>
                {children}
            </h2>
            {/* <p className={`mx-auto mt-6 max-w-3xl text-lg leading-relaxed ${bodyColor} font-normal`}>
                Nuestro mercado se concentra en socios comerciales, restaurantes y distribudores que no solo compran, sino que adquieren un aliado estratégico para elevar su oferta en la gastronomía.
            </p> */}
            <span className={`mx-auto mt-4 block h-1 w-16 rounded-full ${accentColor}`} />
        </div>
    );
}