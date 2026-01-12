const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-zinc-950">
            <div className="container mx-auto px-4">
                <h2 className="text-5xl md:text-6xl font-black font-mono text-white text-center mb-16">
                    CONNECT WITH ME<span className="text-neo-cyan">.</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <div className="p-8 md:p-12 bg-black border-4 border-neo-green shadow-[16px_16px_0px_0px_#22c55e]">
                        <h3 className="text-2xl font-bold font-mono mb-6">GET IN TOUCH</h3>
                        <p className="text-white/50 font-mono mb-4 leading-relaxed">
                            Ready to bring your ideas to life? Let's discuss your next project and create something amazing together.
                        </p>
                        <p className="font-mono flex items-center gap-2">
                            <i className="bi bi-envelope-fill text-neo-green"></i>
                            msfalif404workspace@gmail.com
                        </p>
                    </div>

                    <div className="p-8 md:p-12 bg-black border-4 border-neo-yellow shadow-[16px_16px_0px_0px_#eab308]">
                        <h3 className="text-2xl font-bold font-mono mb-6">FOLLOW ME</h3>
                        <div className="flex flex-col gap-4">
                            <a href="https://github.com/msfalif404" className="text-white font-bold hover:text-neo-yellow transition-colors flex items-center gap-2">
                                <i className="bi bi-github"></i> GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/msfalif/" className="text-white font-bold hover:text-neo-yellow transition-colors flex items-center gap-2">
                                <i className="bi bi-linkedin"></i> LinkedIn
                            </a>
                            <a href="https://www.instagram.com/falifabulous/" className="text-white font-bold hover:text-neo-yellow transition-colors flex items-center gap-2">
                                <i className="bi bi-instagram"></i> Instagram
                            </a>
                            <a href="https://medium.com/@falifabulous" className="text-white font-bold hover:text-neo-yellow transition-colors flex items-center gap-2">
                                <i className="bi bi-medium"></i> Medium
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
