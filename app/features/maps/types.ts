export type SalesLocation = {
    name: string;
    category: string;
    address: string;
    latitude: number;
    longitude: number;
    googleMapsUrl: string;
    phone?: string;
    hours?: string;
    plusCode?: string;
};