import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { experiencesData } from '../data/experiences';

const ExperienceCard = ({ item }) => {
    return (
        <div className="min-w-[300px] md:min-w-[600px] bg-zinc-900 border-4 border-white shadow-[8px_8px_0px_0px_#ffffff] p-8 mx-6 relative flex flex-col h-full hover:translate-y-[-4px] transition-transform">
            <div className="absolute top-0 right-0 bg-neo-yellow text-black font-bold px-4 py-2 text-sm border-l-4 border-b-4 border-white">
                {item.period}
            </div>
            <div className="mt-8 mb-6">
                <h3 className="text-2xl font-bold font-mono text-neo-cyan mb-2">{item.company}</h3>
                <h4 className="text-xl font-bold font-mono text-white mb-2">{item.role}</h4>
            </div>
            <p className="text-white/60 font-mono text-base leading-relaxed mb-6 flex-grow">
                {item.description}
            </p>
        </div>
    );
};

const Experiences = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === 'left' ? -600 : 600;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section id="experiences" className="py-20 bg-zinc-900 border-b border-zinc-900/50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                    <h2 className="text-5xl md:text-6xl font-black font-mono text-white">
                        EXPERIENCES<span className="text-neo-green">.</span>
                    </h2>
                    <Link to="/experiences" className="mt-6 md:mt-0 bg-neo-green text-black font-bold font-mono px-8 py-3 border-4 border-white shadow-[8px_8px_0px_0px_#ffffff] hover:shadow-[12px_12px_0px_0px_#ffffff] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all">
                        VIEW TIMELINE
                    </Link>
                </div>

                <div className="relative max-w-7xl mx-auto px-12 md:px-16">
                    {/* Scroll Buttons */}
                    <button
                        onClick={() => scroll('left')}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black text-white p-4 border-4 border-white hover:bg-neo-green hover:text-black transition-colors hidden md:block rounded-full"
                    >
                        <i className="bi bi-chevron-left text-2xl"></i>
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black text-white p-4 border-4 border-white hover:bg-neo-green hover:text-black transition-colors hidden md:block rounded-full"
                    >
                        <i className="bi bi-chevron-right text-2xl"></i>
                    </button>

                    {/* Horizontal Scroll Container */}
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto pb-12 pt-4 hide-scrollbar snap-x snap-mandatory -mx-4"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {experiencesData.map((item) => (
                            <div key={item.id} className="snap-center px-4">
                                <ExperienceCard item={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experiences;
