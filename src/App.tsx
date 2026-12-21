import { OrumigScrollBackground } from './components/OrumigScrollBackground';
import { OrumigNavbar } from './components/OrumigNavbar';
import { OrumigHero } from './components/OrumigHero';
import { OrumigEducation } from './components/OrumigEducation';
import { OrumigExperience } from './components/OrumigExperience';
import { OrumigFunFacts } from './components/OrumigFunFacts';
import { OrumigSpecialProjects } from './components/OrumigSpecialProjects';
import { OrumigContact } from './components/OrumigContact';
import { OrumigFooter } from './components/OrumigFooter';
import { OrumigMatrixIntro } from './components/OrumigMatrixIntro';
import { COLOR_THEMES, ColorTheme } from './theme/colorThemes';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const currentTheme: ColorTheme = COLOR_THEMES.sky;

  return (
    <div className={`min-h-screen bg-black text-slate-100 ${currentTheme.selection} transition-colors duration-300 font-sans relative`}>
      {/* Blue Matrix code-rain intro (plays on every load) */}
      <OrumigMatrixIntro />

      {/* Scroll-Driven Dynamic Background Animation */}
      <OrumigScrollBackground currentTheme={currentTheme} />

      {/* Navbar with brand and links */}
      <OrumigNavbar currentTheme={currentTheme} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <OrumigHero currentTheme={currentTheme} />

        {/* Fun Facts Section */}
        <OrumigFunFacts currentTheme={currentTheme} />

        {/* Education Section */}
        <OrumigEducation currentTheme={currentTheme} />

        {/* Career & Experience */}
        <OrumigExperience currentTheme={currentTheme} />

        {/* Special Projects Section */}
        <OrumigSpecialProjects currentTheme={currentTheme} />

        {/* Direct Connect & Inquiries */}
        <OrumigContact currentTheme={currentTheme} />
      </main>

      {/* Footer */}
      <OrumigFooter currentTheme={currentTheme} />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
