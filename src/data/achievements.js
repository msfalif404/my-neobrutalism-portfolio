import gemastikImg from '../assets/Sertifikat Juara 3_Gemastik Data Mining_Muhammad Sya\'bani Falif.jpg';
import satriaDataImg from '../assets/Sertifikat Finalis_BDC 2024_Muhammad Sya’bani Falif.jpg';
import bangkitImg from '../assets/Sertifikat Bangkit Academy Distinction Graduate_2025_Muhammad Sya\'bani Falif.jpg';
import arkavidiaImg from '../assets/Sertifikat Finalis Arkavidia_2024_Muhammad Sya\'bani Falif.jpg';
import ristekImg from '../assets/Sertifikat 9th Winner_Datathon 2024_Muhammad Sya\'bani Falif-1.jpg';
import icoabcdImg from '../assets/IcoABCD Presenter.jpg';
import gemastikEventImg from '../assets/gemastik_2024.jpg';
import satriaDataEventImg from '../assets/satria_data_2024.jpg';
import dataSlayerImg from '../assets/Sertifikat Finalis_Data Slayer MLC 2024_Muhammad Sya’bani Falif.jpg';
import outstandingGradImg from '../assets/Telkom University Outstanding Graduate 2025.jpg';

export const achievementsData = [
    {
        id: 1,
        title: "GEMASTIK XVII – Data Mining",
        type: "National Competition",
        award: "3rd Place",
        icon: "bi-trophy-fill",
        date: "Sep 2024",
        desc: "Achieved 3rd place in the national data mining competition by the Indonesian Ministry of Education.",
        color: "pink",
        image: gemastikImg,
        secondaryImage: gemastikEventImg,
        detailedDesc: "GEMASTIK is one of the most prestigious IT competitions for students in Indonesia. In the elimination round of the GEMASTIK XVII 2024 Data Mining competition, our team, Barudak Bojongsoang, was tasked with writing a paper on the theme Public Services for a Prosperous Indonesia. \n\nWe presented “Analysis of Regional Damage Based on Satellite Imagery using ViT-S16 and BiT-M”, which placed us among the top 20 papers nationally out of more than 500 registered teams. In the final round, we participated in a 5-hour hackathon to analyze and develop a machine learning model using a student tuition dataset. Submissions were evaluated through a Kaggle leaderboard, where our model ranked 4th out of 20 finalists. We ultimately secured 3rd place nationally in the competition."
    },
    {
        id: 2,
        title: "Satria Data Big Data Challenge",
        type: "National Competition",
        award: "Finalist",
        icon: "bi-check-circle-fill",
        date: "Aug 2024",
        desc: "Reached the finals against over 500 competitors in a national competition by the Indonesian Ministry of Education.",
        color: "green",
        image: satriaDataImg,
        secondaryImage: satriaDataEventImg,
        detailedDesc: "Satria Data Big Data Challenge is a competition where students are given data problems and challenges to provide the best solution to solve the problem correctly. \n\nIn the elimination round of the 2024 competition, our team, Barudak Bojongsoang, was tasked with classifying tweets into six categories. We developed a lexicon-based model by first extracting important keywords using TF-IDF and then constructing a custom dictionary with weighted scoring. This approach placed us among the top 22 teams nationally out of more than 500 registered teams, advancing to the semifinal. \n\nIn the semifinal, we analyzed a larger dataset of tweets related to the 2024 presidential election. Our work focused on community detection, which revealed three main clusters aligned with presidential candidates, and dynamic topic modeling to track how themes evolved over time. From this stage, 12 teams advanced to the final. \n\nIn the final round, Barudak Bojongsoang presented our findings before the jury, building upon our previous analyses."
    },
    {
        id: 3,
        title: "Bangkit Academy 2024 - Top 10% Graduate",
        type: "Academic Award",
        award: "Top 10% Graduate",
        icon: "bi-star-fill",
        date: "Jan 2025",
        desc: "Awarded to the top 10% of graduates out of 4,500+ participants for outstanding performance in coursework, capstone project, and active participation throughout the program.",
        color: "yellow",
        image: bangkitImg,
        detailedDesc: "Bangkit Academy, led by Google, Goto, and Traveloka, is a career readiness program. I specialized in Cloud Computing, completing rigorous coursework and a capstone project, finishing in the top tier of graduates and successfuly earn Associate Cloud Engineer certified by Google Cloud."
    },
    {
        id: 4,
        title: "ICoABCD 2024",
        type: "International Conference",
        award: "Presenter",
        icon: "bi-person-video3",
        date: "Sep 2024",
        desc: "Presented research at the 2nd International Conference on AI, Blockchain, Cloud Computing & Data.",
        color: "cyan",
        image: icoabcdImg,
        detailedDesc: "Presented the paper titled \"Identifying Language Anxiety among Foreign Language Learners Using GRU\" at the 2nd International Conference on AI, Blockchain, Cloud Computing & Data Analytics (ICoABCD 2024)"
    },
    {
        id: 5,
        title: "Arkavidia Hackathon",
        type: "Hackathon",
        award: "Finalist",
        icon: "bi-check-circle-fill",
        date: "May 2025",
        desc: "Selected as a finalist in a competitive national hackathon hosted by Institut Teknologi Bandung (ITB).",
        color: "pink",
        image: arkavidiaImg,
        detailedDesc: "Arkavidia is a renowned hackathon hosted by Institut Teknologi Bandung (ITB). Developed an application that automates comment replies based on user sentiment using Large Language Models (LLMs). Built with Next.js (frontend) and FastAPI (backend), and deployed on Google Cloud Run for scalable serverless operations. Achieved Top 10 Finalist placement out of 50+ teams in the competition."
    },
    {
        id: 6,
        title: "RISTEK ML Competition",
        type: "Machine Learning",
        award: "9th Place",
        icon: "bi-trophy-fill",
        date: "Jul 2024",
        desc: "Secured 9th place out of 200+ competitors in a machine learning challenge organized by RISTEK FASILKOM UI.",
        color: "cyan",
        image: ristekImg,
        detailedDesc: "Our team, Barudak Bojongsoang, was given a fintech fraud dataset and developed classification models using XGBoost, CatBoost, and LightGBM. We ultimately secured 9th place out of 223 teams."
    },
    {
        id: 7,
        title: "Data Slayer 1.0 ML Competition",
        type: "Machine Learning",
        award: "8th Place",
        icon: "bi-trophy-fill",
        date: "Dec 2023",
        desc: "Secured 8th place out of 100+ competitors in a machine learning challenge organized by IT Telkom Purwokerto.",
        color: "pink",
        image: dataSlayerImg,
        detailedDesc: "Our team, Barudak Bojongsoang, was given a dataset on air pollution caused by motor vehicles. We began with exploratory data analysis (EDA) to uncover key patterns and insights, then developed ensemble machine learning models such as XGBoost, CatBoost, and LightGBM to address the problem, ultimately ranking 8th among 107 teams."
    },
    {
        id: 8,
        title: "Outstanding Graduate - Telkom University",
        type: "Academic Award",
        award: "Top Graduate",
        icon: "bi-star-fill",
        date: "Dec 2023",
        desc: "Recognized as one of the outstanding graduates at the 2025 Telkom University Graduation Ceremony.",
        color: "green",
        image: outstandingGradImg,
        detailedDesc: "Recognized as one of the outstanding graduates at the 2025 Telkom University Graduation Ceremony. This award was given for my dedication to academic excellence and achievements in several national competitions during my studies."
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
