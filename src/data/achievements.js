import gemastikImg from '../assets/Sertifikat Juara 3_Gemastik Data Mining_Muhammad Sya\'bani Falif.jpg';
import satriaDataImg from '../assets/Sertifikat Finalis_BDC 2024_Muhammad Sya’bani Falif.jpg';
import bangkitImg from '../assets/Sertifikat Bangkit Academy Distinction Graduate_2025_Muhammad Sya\'bani Falif.jpg';
import arkavidiaImg from '../assets/Sertifikat Finalis Arkavidia_2024_Muhammad Sya\'bani Falif.jpg';
import ristekImg from '../assets/Sertifikat 9th Winner_Datathon 2024_Muhammad Sya\'bani Falif-1.jpg';
import icoabcdImg from '../assets/IcoABCD Presenter.jpg';
import gemastikEventImg from '../assets/gemastik_2024.jpg';
import satriaDataEventImg from '../assets/satria_data_2024.jpg';

export const achievementsData = [
    {
        id: 1,
        title: "GEMASTIK XVII – Data Mining",
        type: "National Competition",
        award: "3rd Place",
        icon: "bi-trophy-fill",
        date: "Oct 2024",
        desc: "Achieved 3rd place in the national data mining competition by the Indonesian Ministry of Education.",
        color: "pink",
        image: gemastikImg,
        secondaryImage: gemastikEventImg,
        detailedDesc: "GEMASTIK is one of the most prestigious IT competitions for students in Indonesia. Our team analyzed a large dataset to discover patterns and insights, ultimately building a predictive model that secured us the 3rd place podium finish."
    },
    {
        id: 2,
        title: "ICoABCD 2024",
        type: "International Conference",
        award: "Presenter",
        icon: "bi-person-video3",
        date: "Sep 2024",
        desc: "Presented research at the 2nd International Conference on AI, Blockchain, Cloud Computing & Data.",
        color: "cyan",
        image: icoabcdImg,
        detailedDesc: "I had the honor of presenting my research paper at ICoABCD 2024. The paper discussed novel approaches in data privacy within cloud environments. It was a great opportunity to network with international researchers and receive feedback."
    },
    {
        id: 3,
        title: "Satria Data Big Data Challenge",
        type: "Big Data Challenge",
        award: "Finalist",
        icon: "bi-check-circle-fill",
        date: "Aug 2024",
        desc: "Reached the finals against over 1,000 competitors in a national competition by the Indonesian Ministry of Education.",
        color: "green",
        image: satriaDataImg,
        secondaryImage: satriaDataEventImg,
        detailedDesc: "Satria Data challenges students to handle and analyze big data. Making it to the finals required processing massive datasets and deriving actionable business intelligence under strict time constraints."
    },
    {
        id: 4,
        title: "Bangkit Academy Top 10% Graduate 2024",
        type: "Machine Learning",
        award: "Top 10% Graduate",
        icon: "bi-star-fill",
        date: "July 2024",
        desc: "Graduated with distinction, placing in the top 10% of 10,000+ participants in the Machine Learning path.",
        color: "yellow",
        image: bangkitImg,
        detailedDesc: "Bangkit Academy, led by Google, Goto, and Traveloka, is a career readiness program. I specialized in Machine Learning, completing rigorous coursework and a capstone project, finishing in the top tier of graduates."
    },
    {
        id: 5,
        title: "Arkavidia Hackathon",
        type: "Hackathon",
        award: "Finalist",
        icon: "bi-check-circle-fill",
        date: "Feb 2024",
        desc: "Selected as a finalist in a competitive national hackathon hosted by Institut Teknologi Bandung (ITB).",
        color: "pink",
        image: arkavidiaImg,
        detailedDesc: "Arkavidia is a renowned hackathon. Our team developed a prototype for a smart city solution in 24 hours. Being selected as a finalist was a testament to our team's speed, innovation, and technical skills."
    },
    {
        id: 6,
        title: "RISTEK ML Competition",
        type: "Machine Learning",
        award: "8th Place",
        icon: "bi-trophy-fill",
        date: "Dec 2023",
        desc: "Secured 8th place out of 200+ competitors in a machine learning challenge organized by RISTEK FASILKOM UI.",
        color: "cyan",
        image: ristekImg,
        detailedDesc: "This competition tested our ability to build and tune machine learning models for high accuracy. Securing a top 10 finish among over 200 participants highlighted my proficiency in model optimization and feature engineering."
    },
];

export const achievementColorMap = {
    cyan: {
        border: "border-neo-cyan",
        bgBadge: "bg-neo-cyan",
        text: "text-neo-cyan",
        shadow: "shadow-[8px_8px_0px_0px_#06b6d4]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#06b6d4]",
    },
    pink: {
        border: "border-neo-pink",
        bgBadge: "bg-neo-pink",
        text: "text-neo-pink",
        shadow: "shadow-[8px_8px_0px_0px_#f472b6]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#f472b6]",
    },
    green: {
        border: "border-neo-green",
        bgBadge: "bg-neo-green",
        text: "text-neo-green",
        shadow: "shadow-[8px_8px_0px_0px_#22c55e]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#22c55e]",
    },
    yellow: {
        border: "border-neo-yellow",
        bgBadge: "bg-neo-yellow",
        text: "text-neo-yellow",
        shadow: "shadow-[8px_8px_0px_0px_#eab308]",
        hoverShadow: "group-hover:shadow-[12px_12px_0px_0px_#eab308]",
    },
};
