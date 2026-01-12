import { useParams, Link } from 'react-router-dom';
import { achievementsData, achievementColorMap } from '../data/achievements';
import { useEffect } from 'react';

const AchievementDetail = () => {
    const { id } = useParams();
    const item = achievementsData.find(a => a.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!item) {
        return <div className="text-white text-center py-20">Achievement not found</div>;
    }

    const styles = achievementColorMap[item.color];

    return (
        <section className="py-24 bg-zinc-950 min-h-screen relative">
            <div className="absolute inset-0 z-[-1] opacity-20"
                style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 10px)'
                }}>
            </div>

            <div className="container mx-auto px-4">
                <Link to="/achievements" className={`inline-block mb-8 ${styles.text} font-mono font-bold hover:underline`}>
                    &larr; BACK TO ACHIEVEMENTS
                </Link>

                <div className="max-w-3xl mx-auto">
                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-black font-mono text-white mb-6 leading-tight">
                        {item.title}
                    </h1>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-4 mb-8 border-b border-white/20 pb-8 items-center">
                        <span className={`${styles.bgBadge} text-black font-bold px-3 py-1 flex items-center gap-2`}>
                            <i className={`bi ${item.icon}`}></i> {item.award}
                        </span>
                        <span className="bg-zinc-800 text-white px-3 py-1 font-bold">
                            {item.type}
                        </span>
                        <span className="text-white/60 font-mono font-bold ml-auto">
                            {item.date}
                        </span>
                    </div>

                    {/* Image Area */}
                    <div className={`w-full h-80 bg-zinc-900 border-4 ${styles.border} ${styles.shadow} flex items-center justify-center mb-10 overflow-hidden`}>
                        {item.image ? (
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                            <i className={`bi bi-award-fill text-9xl ${styles.text}`}></i>
                        )}
                    </div>

                    {/* Secondary Image Area (Event Photo) */}
                    {item.secondaryImage && (
                        <div className={`w-full h-80 bg-zinc-900 border-4 ${styles.border} ${styles.shadow} flex items-center justify-center mb-10 overflow-hidden`}>
                            <img src={item.secondaryImage} alt={`${item.title} Event`} className="w-full h-full object-cover" />
                        </div>
                    )}

                    {/* Description */}
                    <article className="prose prose-invert prose-lg max-w-none font-mono">
                        <p className="text-white text-lg leading-relaxed whitespace-pre-line">
                            {item.detailedDesc || item.desc}
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default AchievementDetail;
