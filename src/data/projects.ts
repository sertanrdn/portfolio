export type Project = {
    id: string;
    title: string;
    // Short label shown in the header, e.g. "2025 · Volunteer · Team"
    year: string;
    type: string;
    // Case file texts
    problem: string;
    myPart: string;
    result: string;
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
        year: "2025–26",
        type: "Volunteer · Team",
        problem: "Volunteers couldn't easily find the tools, resources and other teams' projects within the NGO.",
        myPart: "Built the Resources page (permissions, debounced search, filtering, pagination), a search bar and a notification system.",
        result: "Matched the UX/UI team's Figma designs and merged my work through pull request reviews. Live on the dashboard.",
        image: "/projects/viable-dashboard.png",
        tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Drizzle", "PostgreSQL", "Cypress"],
        liveUrl: "https://dashboard.viable.community/dashboard",
        repoUrl: "https://github.com/Viable-Community/viable-dashboard"
    },
    {
        id: "elva-travel-planner",
        title: "ELVA Trip Planner",
        year: "2025",
        type: "HYF graduation · Team",
        problem: "Travellers want one place to keep their trip memories and share them as recommendations.",
        myPart: "Built sign-up with email verification and password reset (emails via Google OAuth2), trip creation and bookmarks.",
        result: "Built and deployed as a team, then presented as our graduation project to complete the program.",
        image: "/projects/elva.png",
        tech: ["React", "Tailwind CSS", "MongoDB", "Node.js", "Express.js", "Zod"],
        liveUrl: "https://elva-trip-planner.onrender.com/",
        repoUrl: "https://github.com/HackYourFutureProjects/c51-final-project-group-C",
        note: "Hosted on a free server: the first load may take up to a minute."
    },
    {
        id: "developer-portfolio-analyzer",
        title: "Developer Portfolio Analyzer",
        year: "2026",
        type: "Personal · Solo",
        problem: "After my Python courses, I wanted to apply what I'd learned to a real API.",
        myPart: "Built the whole codebase with help from AI tools: fetching data from the GitHub API with Python and analyzing repositories, languages, project activity and documentation in a dashboard.",
        result: "Deployed publicly on Streamlit and tested with 44 mocked pytest tests.",
        image: "/projects/portfolio-analyzer.png",
        tech: ["Python", "Streamlit", "GitHub REST API", "pytest"],
        liveUrl: "https://developer-portfolio-analyzer.streamlit.app/",
        repoUrl: "https://github.com/sertanrdn/developer-portfolio-analyzer"
    }
];
