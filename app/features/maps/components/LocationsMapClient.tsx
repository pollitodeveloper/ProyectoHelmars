"use client";

import Link from "next/link";
import { divIcon, LatLngBoundsExpression } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { SalesLocation } from "../types";

const markerIcon = divIcon({
    className: "custom-location-marker",
    html: '<span class="custom-location-marker__dot"></span>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12],
});

type LocationsMapClientProps = {
    className?: string;
    locations: SalesLocation[];
};

export function LocationsMapClient({ className = "", locations }: LocationsMapClientProps) {
    const bounds: LatLngBoundsExpression = locations.map(({ latitude, longitude }) => [latitude, longitude]);

    return (
        <div className={`overflow-hidden rounded-4xl border border-[#c08552]/25 bg-[#fff6e6] card-glow ${className}`.trim()}>
        {/* <div className="overflow-hidden rounded-[2rem] border border-[#c08552]/25 bg-[#fff6e6] card-glow"> */}
            <MapContainer bounds={bounds} boundsOptions={{ padding: [36, 36] }} scrollWheelZoom={false} className="h-105 w-full">
            {/* <MapContainer bounds={bounds} boundsOptions={{ padding: [36, 36] }} scrollWheelZoom={false} className="h-[420px] w-full"> */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {locations.map((location) => (
                    <Marker
                        key={location.name}
                        position={[location.latitude, location.longitude]}
                        icon={markerIcon}
                    >
                        <Popup className="locations-map-popup">
                            <div className="space-y-3 p-1 text-sm">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c08552]">
                                        {location.category}
                                    </p>
                                    <h3 className="mt-1 text-lg font-semibold text-[#472615]">{location.name}</h3>
                                </div>
                                <p className="leading-relaxed text-[#61401d]">{location.address}</p>
                                <Link
                                    href={location.googleMapsUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="home-interactive-button inline-flex rounded-full bg-[#472615] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fdefce] transition hover:bg-[#61401d]"
                                >
                                    Abrir en Google Maps
                                </Link>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}