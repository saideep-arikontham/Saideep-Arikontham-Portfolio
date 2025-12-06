import ScrollReveal from '../ScrollReveal';
import ProjectCard from '../ProjectCard';
import { assetPath } from '@/lib/assets';

export default function ProjectsSection() {
  const projectImages = [
    assetPath('project-aurora.svg'),
    assetPath('project-lumen.svg'),
    assetPath('project-orbit.svg'),
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with real-time inventory management, payment processing, and analytics dashboard.',
      image: projectImages[0],
      tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL']
    },
    {
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication, instant transfers, and investment tracking.',
      image: projectImages[1],
      tags: ['React Native', 'Node.js', 'MongoDB', 'AWS']
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard for tracking business metrics with customizable widgets and data visualization.',
      image: projectImages[2],
      tags: ['React', 'D3.js', 'GraphQL', 'Redis']
    },
    {
      title: 'Social Media Platform',
      description: 'Modern social networking platform with real-time messaging, content sharing, and AI-powered recommendations.',
      image: projectImages[0],
      tags: ['Next.js', 'Socket.io', 'TensorFlow', 'Docker']
    },
    {
      title: 'Project Management Tool',
      description: 'Collaborative project management tool with kanban boards, time tracking, and team communication features.',
      image: projectImages[1],
      tags: ['Vue.js', 'Firebase', 'Tailwind', 'WebRTC']
    },
    {
      title: 'AI Content Generator',
      description: 'AI-powered content generation platform for creating marketing copy, blog posts, and social media content.',
      image: projectImages[2],
      tags: ['React', 'OpenAI', 'Python', 'FastAPI']
    }
  ];

  return (
    <section id="projects" className="py-32 px-6">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-20 text-zinc-900 dark:text-white transition-colors duration-300">
            Featured Projects
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <ProjectCard {...project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
