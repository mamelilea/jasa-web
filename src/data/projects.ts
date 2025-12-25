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
];
