export interface Project {
    title: string;
    description: string;
    tags: { name: string; colorClass: string }[];
    icon: string; // Material Symbol name fallback
    image?: string; // Optional image URL
    link: string; // Project URL
}

export const projects: Project[] = [
    {
        title: "Mie Ganyang Sidoarjo",
        description: "Landing Page Mie Ganyang Sidoarjo",
        tags: [
            { name: "Astro", colorClass: "bg-red-50 text-red-600" },
            { name: "Tailwind", colorClass: "bg-blue-50 text-blue-600" }
        ],
        icon: "web",
        image: "/projects/mie-ganyang-sidoarjo.png",
        link: "https://mie-ganyang.vercel.app/"
    },
    {
        title: "Dnot",
        description: "Landing Page Toko Donut Premium dengan Dark Mode & Animasi Modern",
        tags: [
            { name: "Astro", colorClass: "bg-orange-50 text-orange-600" },
            { name: "Tailwind", colorClass: "bg-blue-50 text-blue-600" },
            { name: "GSAP", colorClass: "bg-green-50 text-green-600" }
        ],
        icon: "storefront",
        image: "/projects/dnot.png",
        link: "https://dnot.vercel.app/"
    }
];
