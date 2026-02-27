import React from 'react';
import { siteConfig } from './config';
import Loader from './components/Loader';
import ThemeSwitcher from './components/ThemeSwitcher';
import VerticalNav from './components/VerticalNav';
import HeroParallax from './components/HeroParallax';
import About from './components/About';
import ProjectsGrid from './components/ProjectsGrid';
// import LearningPaths from './components/LearningPaths';
import Certifications from './components/Certifications';
import Footer from './components/Footer';

export default function App() {
    const [progress, setProgress] = React.useState(0);
    const [activeTheme, setActiveTheme] = React.useState(siteConfig.defaultTheme);
    const [activeSection, setActiveSection] = React.useState('hero');

    const themesPreview = [siteConfig.defaultTheme, "Focus Data Mode"];

    React.useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'about', 'projects', 'learning-paths', 'certifications'];
            let current = '';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
                        current = section;
                        break;
                    }
                }
            }
            if (current && current !== activeSection) {
                setActiveSection(current);
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [activeSection]);

    const navSections = [
        { id: 'hero', label: 'Intro' },
        { id: 'about', label: 'About' },
        { id: 'projects', label: 'Projects' },
        // { id: 'learning-paths', label: 'Learning' },
        { id: 'certifications', label: 'Credentials' }
    ];

    return (
        <div className="relative bg-black transition-colors duration-1000 min-h-screen">
            <Loader progress={progress} />

            <ThemeSwitcher
                currentTheme={activeTheme}
                onThemeChange={setActiveTheme}
                themes={themesPreview}
            />

            <VerticalNav sections={navSections} activeSection={activeSection} />

            <main>
                <HeroParallax config={siteConfig} setProgress={setProgress} />
                <About config={siteConfig} />
                <ProjectsGrid config={siteConfig} />
                {/* <LearningPaths config={siteConfig} /> */}
                <Certifications config={siteConfig} />
            </main>

            <Footer config={siteConfig} />
        </div>
    );
}
