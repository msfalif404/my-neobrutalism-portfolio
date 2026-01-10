import { useEffect } from 'react';
import { achievementsData, achievementColorMap } from '../data/achievements';
import { Link } from 'react-router-dom';

const AchievementCard = ({ item }) => {
    const styles = achievementColorMap[item.color];

    return (
        <div className={`group bg-zinc-900 border-4 ${styles.border} ${styles.shadow} ${styles.hoverShadow} transition-all duration-300 flex flex-col h-full`}>
            <div className="relative bg-zinc-900 h-48 flex items-center justify-center border-b-4 border-white overflow-hidden">
                {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                    <i className={`bi bi-award-fill text-6xl ${styles.text}`}></i>
                )}
                <div className={`absolute top-0 right-0 m-2 ${styles.bgBadge} text-black font-bold px-2 py-1 text-sm z-10`}>
                    {item.date}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="mb-3 flex flex-wrap gap-2">
                    <span className={`${styles.bgBadge} text-black font-bold px-2 py-1 text-sm flex items-center gap-1`}>
                        <i className={`bi ${item.icon}`}></i> {item.award}
                    </span>
                    <span className="bg-zinc-800 text-white px-2 py-1 text-sm font-bold">
                        {item.type}
                    </span>
                </div>
                <h3 className="text-xl font-bold font-mono text-white mb-2">{item.title}</h3>
                <p className="text-white/50 font-mono text-sm mb-6 flex-grow">
                    {item.desc}
                </p>
                <Link to={`/achievements/${item.id}`} className="w-full block text-center bg-white text-black font-bold font-mono px-4 py-3 border-4 border-black hover:bg-gray-200 transition-colors mt-auto">
                    SEE MORE
                </Link>
            </div>
        </div>
    );
};

const AllAchievements = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-24 relative min-h-screen">
            <div className="absolute inset-0 z-[-1] opacity-20"
                style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 10px)'
                }}>
            </div>

            <div className="container mx-auto px-4">
                <div className="mb-12">
                    <Link to="/" className="inline-block mb-8 text-white font-mono font-bold hover:text-neo-pink transition-colors">
                        &larr; BACK TO HOME
                    </Link>
                    <h2 className="text-5xl md:text-6xl font-black font-mono text-white">
                        ALL ACHIEVEMENTS<span className="text-neo-pink">.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {achievementsData.map((item) => (
                        <AchievementCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AllAchievements;
