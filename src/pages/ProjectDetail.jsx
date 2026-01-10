import { useParams, Link } from 'react-router-dom';
import { projectsData, colorMap } from '../data/projects';
import { useEffect } from 'react';

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projectsData.find(p => p.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!project) {
        return <div className="text-white text-center py-20">Project not found</div>;
    }

    const styles = colorMap[project.color];

    return (
        <section className="py-24 bg-zinc-950 min-h-screen">
            <div className="container mx-auto px-4">
                <Link to="/projects" className={`inline-block mb-8 ${styles.text} font-mono font-bold hover:underline`}>
                    &larr; BACK TO PROJECTS
                </Link>

                <div className="max-w-3xl mx-auto">
                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-black font-mono text-white mb-6 leading-tight">
                        {project.title}
                    </h1>

                    {/* Metadata & Github Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-white/20 pb-8">
                        <div className="flex flex-wrap gap-2">
                            {project.badges.map((badge, idx) => (
                                <span key={idx} className={`badge border ${styles.badgeBorder} ${styles.text} px-3 py-1 font-bold text-sm`}>
                                    {badge}
                                </span>
                            ))}
                        </div>

                        <a href="#" className="bg-white text-black font-bold font-mono px-6 py-2 border-4 border-black hover:bg-gray-200 transition-colors flex items-center gap-2 self-start sm:self-auto">
                            <i className="bi bi-github text-lg"></i> GITHUB
                        </a>
                    </div>

                    {/* Image Area */}
                    <div className={`w-full h-80 bg-zinc-900 border-4 ${styles.border} ${styles.shadow} flex items-center justify-center mb-10`}>
                        <i className={`bi ${project.icon} text-9xl ${styles.text}`}></i>
                    </div>

                    {/* Description */}
                    <article className="prose prose-invert prose-lg max-w-none font-mono">
                        <p className="text-white text-lg leading-relaxed whitespace-pre-line">
                            {project.detailedDesc || project.desc}
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetail;
