export type NavItem = {
    href: string;
    label: string;
    children?: NavChildItem[];
};

export type NavChildItem = {
    href: string;
    label: string;
    description?: string;
};