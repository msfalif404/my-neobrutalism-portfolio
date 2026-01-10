import { useEffect } from 'react';
import { projectsData, colorMap } from '../data/projects';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
    const styles = colorMap[project.color];

    return (
        <div className={`group bg-zinc-900 border-4 ${styles.border} ${styles.shadow} ${styles.hoverShadow} transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] flex flex-col h-full`}>
            <div className="relative">
                <div className="h-48 bg-zinc-950 flex items-center justify-center">
                    <i className={`bi ${project.icon} text-5xl ${styles.text}`}></i>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-mono text-white mb-2">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.badges.map((badge, idx) => (
                        <span key={idx} className={`badge border ${styles.badgeBorder} ${styles.text} px-2 py-1 text-sm font-bold`}>
                            {badge}
                        </span>
                    ))}
                </div>
                <p className="text-white/50 font-mono text-sm mb-6 flex-grow">
                    {project.desc}
                </p>
                <Link to={`/projects/${project.id}`} className="w-full block text-center bg-white text-black font-bold font-mono px-4 py-3 border-4 border-black hover:bg-gray-200 transition-colors mt-auto">
                    SEE MORE
                </Link>
            </div>
        </div>
    );
};

const AllProjects = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-24 bg-zinc-950 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="mb-12">
                    <Link to="/" className="inline-block mb-8 text-white font-mono font-bold hover:text-neo-yellow transition-colors">
                        &larr; BACK TO HOME
                    </Link>
                    <h2 className="text-5xl md:text-6xl font-black font-mono text-white">
                        ALL PROJECTS<span className="text-neo-yellow">.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AllProjects;
