import HeroSection from '@/components/hero-section';
import TechStackSection from '@/components/tech-stack-section';
import ProjectsSection from '@/components/projects-section';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TechStackSection />
      <ProjectsSection />
    </div>
  );
}