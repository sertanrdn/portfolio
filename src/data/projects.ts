export type Project = {
    id: string;
    title: string;
    description: string;
    image: string;
    tech: string[];
    liveUrl: string;
    repoUrl: string;
    note?: string;
}

export const projectsData: Project[] = [
    {
        id: "viable-volunteer-dashboard",
        title: "Viable Volunteer Dashboard",
        description: "Volunteer project for a non-profit that preserves and regenerates nature. I built the Resources page (permissions, debounced search, filtering, pagination), a search bar and a notification system, matching the UX/UI team's Figma designs.",
        image: "/projects/viable-dashboard.png",
        tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Drizzle", "PostgreSQL", "Cypress"],
        liveUrl: "https://dashboard.viable.community/dashboard",
        repoUrl: "https://github.com/Viable-Community/viable-dashboard"
    },
    {
        id: "elva-travel-planner",
        title: "ELVA Trip Planner",
        description: "HYF graduation project. Travellers build trips from days and activities with photos, ratings and prices, and copy other travellers' trips to customise them. I built sign-up with email verification and password reset, trip creation and bookmarks.",
        image: "/projects/elva.png",
        tech: ["React", "Tailwind CSS", "MongoDB", "Node.js", "Express.js", "Zod"],
        liveUrl: "https://elva-trip-planner.onrender.com/",
        repoUrl: "https://github.com/HackYourFutureProjects/c51-final-project-group-C",
        note: "Hosted on a free server: the first load may take up to a minute."
    },
    {
        id: "developer-portfolio-analyzer",
        title: "Developer Portfolio Analyzer",
        description: "Personal project to apply my Python skills to a real API. It analyzes public GitHub profiles: repositories, languages, project activity and how well projects are documented. Handles pagination, rate limits and errors, with 44 mocked pytest tests.",
        image: "/projects/portfolio-analyzer.png",
        tech: ["Python", "Streamlit", "GitHub REST API", "pytest"],
        liveUrl: "https://developer-portfolio-analyzer.streamlit.app/",
        repoUrl: "https://github.com/sertanrdn/developer-portfolio-analyzer"
    }
];