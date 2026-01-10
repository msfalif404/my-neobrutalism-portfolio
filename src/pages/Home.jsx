import Hero from '../components/Hero';
import Experiences from '../components/Experiences';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <main>
            <Hero />
            <Experiences />
            <Projects limit={3} />
            <Achievements limit={3} />
            <Contact />
        </main>
    );
};

export default Home;
