// EDIT HERE: This file is the single source of truth for the site's content.

export const siteConfig = {
    // Global / General
    defaultTheme: "Healthcare Analytics & Machine Learning",

    // Parallax Background Sequence
    heroBackground: {
        frameUrlPattern: "https://tmlyvnnxntnfpqtqqasu.supabase.co/storage/v1/object/public/BrunaG%20-%20website/ezgif-frame-{n}.png",
        frameCount: 120, // number of frames to load (001 to 120)
        mobileFrameSkip: 2 // Skip frames on mobile to save memory
    },

    // Hero Section
    hero: {
        introLine: "Hey, welcome to my portfolio",
        titleLine1: "Bruna",
        titleLine2: "Gonçalves",

        // 4 Mini-sections (Left Identity Block)
        highlights: [
            { id: "#01", label: "Healthcare Analytics" },
            { id: "#02", label: "Churn & Retention Modeling" },
            { id: "#03", label: "GenAI Executive Tools" },
            { id: "#04", label: "Data Products & Automation" }
        ],

        // Right Value Prop block
        subHeadline: "Build healthcare insights, faster — from data to decisions.",
        paragraph: "I build churn prediction, analytics foundations, and GenAI tools for leadership — turning complex healthcare data into operational and financial impact."
    },

    // About Section
    about: {
        bio: "I am a Data Scientist and Analytics professional with a focus on Healthcare. I hold a Master's degree from Norfolk State University and multiple certifications in Agile Leadership and Six Sigma. I specialize in transforming complex data into actionable strategies that drive operational improvements.",
        slogan: "Healthcare Analytics + GenAI + Decision Support",
        impactBullets: [
            "Reduced report generation time by 60% with GenAI automation",
            "Built predictive models identifying top 15% churn risk",
            "Delivered executive dashboards driving $2M+ in retention value"
        ],
        cta1: { label: "View Projects", link: "#projects" },
        cta2: { label: "Contact", link: "#contact" }
    },

    // Projects Section
    projects: [
        {
            title: "Churn Prediction (Streamlit)",
            description: "Churn risk segmentation + explainable drivers + business actions.",
            tags: ["ML", "Retention", "Python", "Streamlit"],
            buttons: [
                { label: "Live Demo", url: "#" },
                { label: "Read More", url: "#" },
                { label: "GitHub", url: "#" }
            ]
        },
        {
            title: "Genie Space (Executive Decision Support)",
            description: "GenAI assistant over curated KPIs and governed SQL views.",
            tags: ["GenAI", "Databricks", "SQL", "BI"],
            buttons: [
                { label: "Read More", url: "#" }
            ]
        },
        {
            title: "Analytics Foundation Project",
            description: "Metric definitions, governed datasets, and scalable reporting assets.",
            tags: ["Data Modeling", "BI", "Governance"],
            buttons: [
                { label: "Read More", url: "#" }
            ]
        },
        {
            title: "Healthcare AI Agent",
            description: "Agentic workflows for healthcare ops insights and automation.",
            tags: ["Agents", "LLMs", "Automation"],
            buttons: [
                { label: "GitHub", url: "#" }
            ]
        }
    ],

    // // Learning Paths Section
    // learningPaths: [
    //     { title: "Animated Websites", description: "Learn to build immersive parallax experiences.", thumbnail: null },
    //     { title: "AI Website Builders", description: "Accelerate development with AI tooling.", thumbnail: null },
    //     { title: "Internal AI Tools", description: "Build assistants that scale your ops.", thumbnail: null },
    //     { title: "AI App Development", description: "End-to-end full-stack AI integrations.", thumbnail: null },
    //     { title: "Vibecoding for Hobbyists", description: "Casual coding powered by GenAI.", thumbnail: null }
    // ],

    // Certifications Section
    certifications: [
        { title: "Bachelor's", issuer: "Norfolk State University", year: "2018", outcome: "Applied Mathematics", image: null },
        { title: "Master's", issuer: "Norfolk State University", year: "2020", outcome: "Computer Science", image: null },
        { title: "Professional Agile Leadership I (PAL-I)", issuer: "Scrum.org", year: "2023", outcome: "Leadership & Agile Practices", image: null },
        { title: "Lean Six Sigma Green Belt", issuer: "FM2S", year: "2022", outcome: "Process Optimization", image: null },
        { title: "Data Analyst Bootcamp", issuer: "2U / Netflix", year: "2022", outcome: "Advanced Analytics", image: null }
    ],

    socialLinks: [
        { platform: "YouTube", url: "https://youtube.com", icon: "youtube" },
        { platform: "Instagram", url: "https://instagram.com", icon: "instagram" },
        { platform: "X", url: "https://x.com", icon: "twitter" }
    ]
};
