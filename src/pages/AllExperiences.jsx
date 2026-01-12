import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { experiencesData } from '../data/experiences';

const AllExperiences = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const colorStyles = {
        "neo-cyan": {
            border: "border-neo-cyan",
            text: "text-neo-cyan",
            bg: "bg-neo-cyan",
            shadow: "shadow-[8px_8px_0px_0px_#06b6d4]",
            dotBorder: "border-neo-cyan"
        },
        "neo-green": {
            border: "border-neo-green",
            text: "text-neo-green",
            bg: "bg-neo-green",
            shadow: "shadow-[8px_8px_0px_0px_#22c55e]",
            dotBorder: "border-neo-green"
        },
        "neo-pink": {
            border: "border-neo-pink",
            text: "text-neo-pink",
            bg: "bg-neo-pink",
            shadow: "shadow-[8px_8px_0px_0px_#f472b6]",
            dotBorder: "border-neo-pink"
        },
        "neo-yellow": {
            border: "border-neo-yellow",
            text: "text-neo-yellow",
            bg: "bg-neo-yellow",
            shadow: "shadow-[8px_8px_0px_0px_#eab308]",
            dotBorder: "border-neo-yellow"
        }
    };

    return (
        <section className="py-24 bg-zinc-950 min-h-screen relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-neo-green rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-neo-pink rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="mb-16 text-center">
                    <Link to="/" className="inline-block mb-8 text-white font-mono font-bold hover:text-neo-green transition-colors">
                        &larr; BACK TO HOME
                    </Link>
                    <h2 className="text-5xl md:text-6xl font-black font-mono text-white mb-4">
                        MY JOURNEY<span className="text-neo-green">.</span>
                    </h2>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-white/20 transform md:-translate-x-1/2"></div>

                    {experiencesData.map((item, index) => {
                        const style = colorStyles[item.color] || colorStyles["neo-green"];

                        return (
                            <div key={item.id} className={`relative flex flex-col md:flex-row items-center mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}>
                                {/* Dot */}
                                <div className={`absolute left-4 md:left-1/2 w-8 h-8 bg-zinc-950 border-4 ${style.dotBorder} rounded-full z-10 transform -translate-x-1/2 flex items-center justify-center`}>
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>

                                {/* Space for Timeline Line (Mobile padding) */}
                                <div className="w-full md:w-1/2 pl-12 md:pl-0"></div>

                                {/* Content Card */}
                                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                                    }`}>
                                    <div className={`bg-zinc-900 border-4 border-white ${style.shadow} p-6 hover:translate-y-[-4px] transition-transform group`}>
                                        <div className={`flex flex-wrap gap-2 mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                                            <span className={`inline-block ${style.bg} text-black font-bold px-3 py-1 text-sm border-2 border-black`}>
                                                {item.period}
                                            </span>
                                            <span className="inline-block bg-white text-black font-bold px-3 py-1 text-sm border-2 border-black uppercase">
                                                {item.type}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-bold font-mono text-white mb-1">{item.company}</h3>
                                        <h4 className={`text-lg font-bold font-mono ${style.text} mb-4`}>{item.role}</h4>
                                        <p className="text-white/70 font-mono text-justify leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default AllExperiences;
