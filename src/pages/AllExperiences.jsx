import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { experiencesData } from '../data/experiences';

const AllExperiences = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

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

                    {experiencesData.map((item, index) => (
                        <div key={item.id} className={`relative flex flex-col md:flex-row items-center mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}>
                            {/* Dot */}
                            <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-zinc-950 border-4 border-neo-green rounded-full z-10 transform -translate-x-1/2 flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>

                            {/* Space for Timeline Line (Mobile padding) */}
                            <div className="w-full md:w-1/2 pl-12 md:pl-0"></div>

                            {/* Content Card */}
                            <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                                }`}>
                                <div className="bg-zinc-900 border-4 border-white shadow-[8px_8px_0px_0px_#22c55e] p-6 hover:translate-y-[-4px] transition-transform">
                                    <span className="inline-block bg-neo-green text-black font-bold px-3 py-1 text-sm mb-4 border-2 border-black">
                                        {item.period}
                                    </span>
                                    <h3 className="text-2xl font-bold font-mono text-white mb-1">{item.company}</h3>
                                    <h4 className="text-lg font-bold font-mono text-neo-green mb-4">{item.role}</h4>
                                    <p className="text-white/70 font-mono">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AllExperiences;
