import heroImg from '../assets/favicon_and_hero.png';

const SkillCard = ({ icon, title, colorClass }) => (
    <div className="p-4 bg-zinc-900 border-4 border-white shadow-brutal shadow-brutal-cyan hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#06b6d4] transition-all duration-300">
        <i className={`bi ${icon} text-4xl mb-2 ${colorClass}`}></i>
        <h3 className="text-lg font-bold font-mono mt-2">{title}</h3>
    </div>
);

const Hero = () => {
    return (
        <section id="about" className="py-20 md:py-32">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Profile Image */}
                    <div className="flex justify-center">
                        <div className="w-80 h-80 border-8 border-white shadow-[16px_16px_0px_0px_#eab308] bg-zinc-900 rounded-full overflow-hidden flex items-center justify-center">
                            <img src={heroImg} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <h1 className="text-6xl md:text-8xl font-black font-mono leading-tight mb-2">
                            HELLO<span className="text-neo-cyan">.</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-bold font-mono text-neo-yellow mb-6">
                            I'M A PASSIONATE AI & SOFTWARE ENGINEER
                        </h2>
                        <p className="text-xl font-mono text-white/50 mb-8 leading-relaxed">
                            I specialize in crafting intelligent systems and robust software solutions. My
                            passion lies in leveraging cutting-edge AI to solve complex problems and build
                            innovative applications that drive progress.
                        </p>

                        {/* Skills Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <SkillCard icon="bi-graph-up" title="DATA SCIENCE" colorClass="text-neo-cyan" />
                            <SkillCard icon="bi-hdd-stack-fill" title="BACKEND DEVELOPMENT" colorClass="text-neo-green" />
                            <SkillCard icon="bi-robot" title="AI DEVELOPMENT" colorClass="text-neo-yellow" />
                            <SkillCard icon="bi-lightning-charge-fill" title="PERFORMANCE OPTIMIZATION" colorClass="text-neo-pink" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
