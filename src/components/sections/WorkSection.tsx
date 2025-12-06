import { motion } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';

interface WorkItem {
  company: string;
  role: string;
  date: string;
  location: string;
  description: string;
  responsibilities: string[];
}

export default function WorkSection() {
  const workExperience: WorkItem[] = [
    {
      company: 'TechCorp Inc.',
      role: 'Senior Frontend Developer',
      date: 'Dec 2021 - Present',
      location: 'San Francisco, CA',
      description: 'Leading frontend development for enterprise-scale applications',
      responsibilities: [
        'Architected and implemented a design system used across 15+ products',
        'Led a team of 6 developers in building a real-time collaboration platform',
        'Improved application performance by 60% through optimization techniques',
        'Mentored junior developers and conducted code reviews'
      ]
    },
    {
      company: 'Digital Innovations',
      role: 'Full Stack Developer',
      date: 'Jan 2019 - Nov 2021',
      location: 'New York, NY',
      description: 'Developed and maintained multiple client-facing web applications',
      responsibilities: [
        'Built RESTful APIs serving 100k+ daily active users',
        'Implemented CI/CD pipelines reducing deployment time by 70%',
        'Collaborated with designers to create pixel-perfect responsive interfaces',
        'Integrated third-party services including payment gateways and analytics'
      ]
    }
  ];

  return (
    <section id="work" className="py-32 px-6">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-20 text-zinc-900 dark:text-white transition-colors duration-300">
            Work Experience
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {workExperience.map((work, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                className="relative group"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Gradient Glow (Blur) */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500" />

                {/* Gradient Border (Sharp) */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Card Container */}
                <div className="relative bg-white dark:bg-black rounded-2xl h-full flex flex-col overflow-hidden transition-colors duration-300">

                  {/* Top Section (Blue) */}
                  <div className="h-40 bg-blue-50 dark:bg-blue-950/50 relative flex items-center justify-center border-b border-blue-100 dark:border-blue-900/30 transition-colors duration-300">
                    <div className="absolute inset-0 bg-blue-600/5" />
                    <h3 className="text-2xl font-bold tracking-wider text-blue-900 dark:text-white uppercase z-10 transition-colors duration-300">
                      {work.company}
                    </h3>
                  </div>

                  {/* Logo (Overlapping) */}
                  <div className="absolute top-28 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="w-24 h-24 bg-blue-600 rounded-full border-4 border-white dark:border-[#0f172a] flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-500">
                      <span className="text-4xl font-bold text-white">
                        {work.company.charAt(0)}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="pt-20 pb-12 px-8 flex-1 flex flex-col items-center text-center">
                    <h4 className="text-3xl font-bold text-zinc-900 dark:text-white mb-3 transition-colors duration-300">
                      {work.role}
                    </h4>

                    <div className="text-zinc-600 dark:text-zinc-400 text-lg font-medium mb-2 transition-colors duration-300">
                      {work.date}
                    </div>

                    <div className="text-zinc-500 mb-8 transition-colors duration-300">
                      {work.location}
                    </div>

                    {/* Always Visible Content */}
                    <div className="w-full pt-4 border-t border-blue-100 dark:border-blue-900/30 transition-colors duration-300">
                      <p className="text-zinc-700 dark:text-zinc-300 text-lg mb-6 text-center italic leading-relaxed transition-colors duration-300">
                        "{work.description}"
                      </p>
                      <ul className="space-y-3 text-left">
                        {work.responsibilities.map((resp, idx) => (
                          <li key={idx} className="text-zinc-600 dark:text-zinc-400 flex items-start text-base transition-colors duration-300">
                            <span className="text-blue-500 mr-3 mt-1.5">•</span>
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}