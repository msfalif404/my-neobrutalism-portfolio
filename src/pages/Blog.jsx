import { useEffect } from 'react';

const Blog = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-24 bg-zinc-950 min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-black font-mono text-white mb-4">
                    BLOG<span className="text-neo-cyan">.</span>
                </h1>
                <p className="text-xl text-white/70 font-mono">
                    Coming Soon...
                </p>
            </div>
        </section>
    );
};

export default Blog;
