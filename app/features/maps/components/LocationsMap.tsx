"use client";

import dynamic from "next/dynamic";
import { SalesLocation } from "../types";

type LocationsMapProps = {
    className?: string;
    locations: SalesLocation[];
};

const LocationsMapClient = dynamic(
    () => import("./LocationsMapClient").then((module) => module.LocationsMapClient),
    {
        ssr: false,
        loading: () => (
            <div className="overflow-hidden rounded-4xl border border-[#c08552]/25 bg-[#fff6e6] card-glow">
            {/* <div className="overflow-hidden rounded-[2rem] border border-[#c08552]/25 bg-[#fff6e6] card-glow"> */}
                <div className="flex h-105 w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(192,133,82,0.16),transparent_55%),linear-gradient(135deg,#fff6e6_0%,#f7ead5_100%)] px-6 text-center text-sm font-medium text-[#61401d]">
                {/* <div className="flex h-[420px] w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(192,133,82,0.16),_transparent_55%),linear-gradient(135deg,#fff6e6_0%,#f7ead5_100%)] px-6 text-center text-sm font-medium text-[#61401d]"> */}
                    Cargando mapa...
                </div>
            </div>
        ),
    }
);

export function LocationsMap({ className, locations }: LocationsMapProps) {
    return <LocationsMapClient className={className} locations={locations} />;
}