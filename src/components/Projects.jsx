import { Link } from 'react-router-dom';
import { projectsData, colorMap } from '../data/projects';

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

const Projects = ({ limit }) => {
    const displayedProjects = limit ? projectsData.slice(0, limit) : projectsData;

    return (
        <section id="projects" className="py-20 bg-zinc-950">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                    <h2 className="text-5xl md:text-6xl font-black font-mono text-white">
                        PROJECTS<span className="text-neo-yellow">.</span>
                    </h2>
                    <Link to="/projects" className="mt-6 md:mt-0 bg-neo-yellow text-black font-bold font-mono px-8 py-3 border-4 border-white shadow-[8px_8px_0px_0px_#ffffff] hover:shadow-[12px_12px_0px_0px_#ffffff] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all">
                        VIEW ALL PROJECTS
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayedProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
