import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AllProjects from './pages/AllProjects';
import AllAchievements from './pages/AllAchievements';
import AllExperiences from './pages/AllExperiences';
import ProjectDetail from './pages/ProjectDetail';
import AchievementDetail from './pages/AchievementDetail';
import Blog from './pages/Blog';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/achievements" element={<AllAchievements />} />
        <Route path="/achievements/:id" element={<AchievementDetail />} />
        <Route path="/experiences" element={<AllExperiences />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </div>
  );
}

export default App;
