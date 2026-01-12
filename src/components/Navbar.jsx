import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY >= 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'ABOUT', path: '/' }, // Redirect to home for About (Hero section)
        { name: 'EXPERIENCES', path: '/experiences' },
        { name: 'ACHIEVEMENTS', path: '/achievements' },
        { name: 'PROJECTS', path: '/projects' },
        { name: 'BLOG', path: 'https://medium.com/@falifabulous', isExternal: true },
        // { name: 'CONNECT', path: '#contact' }, // Special handling for anchor
    ];

    // Helper to determine if link is active
    const isActive = (path) => {
        if (path.startsWith('http')) return false;
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    const handleConnectClick = (e) => {
        e.preventDefault();
        setIsOpen(false);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById('contact');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            const element = document.getElementById('contact');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-sm border-b-4 border-neo-cyan' : 'bg-transparent'
            }`}>
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    <Link to="/" className="text-2xl font-bold font-mono text-neo-cyan hover:text-white transition-colors">
                        &lt;FALIF/&gt;
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <i className="bi bi-list text-3xl"></i>
                    </button>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            link.isExternal ? (
                                <a
                                    key={link.name}
                                    href={link.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono font-bold transition-colors border-2 px-3 py-1 text-white border-transparent hover:text-neo-cyan hover:border-neo-cyan flex items-center gap-1"
                                >
                                    {link.name} <i className="bi bi-box-arrow-up-right text-xs"></i>
                                </a>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`font-mono font-bold transition-colors border-2 px-3 py-1 ${isActive(link.path)
                                        ? 'text-neo-cyan border-neo-cyan'
                                        : 'text-white border-transparent hover:text-neo-cyan hover:border-neo-cyan'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            )
                        ))}
                        <button
                            onClick={handleConnectClick}
                            className="bg-white text-black font-mono font-bold px-4 py-1 border-2 border-transparent hover:bg-neo-cyan hover:text-black transition-colors"
                        >
                            CONNECT
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden mt-4 pb-4">
                        <div className="flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                link.isExternal ? (
                                    <a
                                        key={link.name}
                                        href={link.path}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-white font-mono font-bold hover:text-neo-cyan transition-colors px-3 py-1 flex items-center gap-2"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name} <i className="bi bi-box-arrow-up-right text-xs"></i>
                                    </a>
                                ) : (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className="text-white font-mono font-bold hover:text-neo-cyan transition-colors px-3 py-1"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                            <button
                                onClick={handleConnectClick}
                                className="text-white font-mono font-bold hover:text-neo-cyan transition-colors px-3 py-1 text-left"
                            >
                                CONNECT
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
