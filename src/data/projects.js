export const projectsData = [
    {
        id: 1,
        title: "AI Travel Assistant",
        badges: ["Python", "LangChain", "RAG"],
        desc: "An interactive travel assistant with a hybrid retrieval system using a local vector database and live web searches.",
        color: "cyan", // internal key
        icon: "bi-airplane-engines",
        detailedDesc: "This project leverages the power of Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) to provide personalized travel recommendations. It combines a local vector database for fast retrieval of static travel data with live web searches to fetch up-to-date information like flight schedules and weather forecasts. Built with Python and LangChain, it offers a seamless conversational interface for travelers."
    },
    {
        id: 2,
        title: "Natural Language to SQL Agent",
        badges: ["Python", "LangChain", "FAISS"],
        desc: "A conversational AI agent that translates natural language questions into executable SQL queries with advanced optimizations.",
        color: "pink",
        icon: "bi-database-fill-gear",
        detailedDesc: "Designed to bridge the gap between non-technical users and complex database systems, this agent allows users to ask questions in plain English. It translates these questions into optimized SQL queries using LangChain and executes them against a database. It features a semantic search layer using FAISS to understand context and schema, ensuring high accuracy in query generation."
    },
    {
        id: 3,
        title: "Gamified Language Learning App",
        badges: ["Django", "Bootstrap", "Python"],
        desc: "A foreign language learning application using a gamification approach to create an interactive and engaging experience.",
        color: "green",
        icon: "bi-joystick",
        detailedDesc: "Learning a new language can be daunting, but this app makes it fun! Built with Django and Bootstrap, it incorporates gamification elements like points, badges, and leaderboards to motivate learners. Users can track their progress, compete with friends, and unlock new levels as they master vocabulary and grammar."
    },
    {
        id: 4,
        title: "Election Tweet Analysis",
        badges: ["BERTopic", "NLP", "Python"],
        desc: "Performed multi-class text classification and dynamic topic modeling on election tweets for trend identification.",
        color: "yellow",
        icon: "bi-bar-chart-line-fill",
        detailedDesc: "This project analyzes social media sentiment during election periods. Using BERTopic for topic modeling and advanced NLP techniques for sentiment analysis, it processes vast amounts of tweet data to identify emerging trends and public opinion shifts. The insights are visualized to provide a clear picture of the political landscape."
    },
    {
        id: 5,
        title: "Open Music App REST API",
        badges: ["Node.js", "Redis", "RabbitMQ"],
        desc: "Developed a RESTful API for a music application, leveraging JWT for security, Redis for caching, and RabbitMQ for messaging.",
        color: "cyan",
        icon: "bi-music-note-beamed",
        detailedDesc: "A robust backend solution for a music streaming application. It provides secure user authentication with JWT, efficient data caching with Redis, and asynchronous task processing using RabbitMQ. The API supports features like playlist management, song streaming, and user collaboration."
    },
    {
        id: 6,
        title: "Food Ordering PWA",
        badges: ["Vanilla JS", "Workbox", "PWA"],
        desc: "A Single Page Application built from scratch and enhanced with Workbox for Progressive Web App capabilities.",
        color: "pink",
        icon: "bi-cup-straw",
        detailedDesc: "This food ordering app offers a native-app-like experience in the browser. Built as a Progressive Web App (PWA) using Vanilla JS and Workbox, it works offline, supports push notifications, and can be installed on the home screen. It focuses on performance and usability for a smooth ordering process."
    },
];

export const colorMap = {
    cyan: {
        border: "border-neo-cyan",
        text: "text-neo-cyan",
        shadow: "shadow-[8px_8px_0px_0px_#06b6d4]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#06b6d4]",
        badgeBorder: "border-neo-cyan",
    },
    pink: {
        border: "border-neo-pink",
        text: "text-neo-pink",
        shadow: "shadow-[8px_8px_0px_0px_#f472b6]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#f472b6]",
        badgeBorder: "border-neo-pink",
    },
    green: {
        border: "border-neo-green",
        text: "text-neo-green",
        shadow: "shadow-[8px_8px_0px_0px_#22c55e]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#22c55e]",
        badgeBorder: "border-neo-green",
    },
    yellow: {
        border: "border-neo-yellow",
        text: "text-neo-yellow",
        shadow: "shadow-[8px_8px_0px_0px_#eab308]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#eab308]",
        badgeBorder: "border-neo-yellow",
    },
};
