import ScrollReveal from '../ScrollReveal';
import { assetPath } from '@/lib/assets';
import { motion } from 'framer-motion';

export default function EducationSection() {
  const education = [
    {
      degree: 'Master of Science in Computer Science',
      university: 'Northeastern University',
      year: '2023 - 2025',
      logo: assetPath('neu.svg'),
      description: 'Specialized in Artificial Intelligence and Software Engineering'
    },
    {
      degree: 'Bachelor of Technology in Computer Science',
      university: 'Vardhaman College of Engineering',
      year: '2019 - 2023',
      logo: assetPath('vardhaman.webp'),
      description: 'Focus on Data Structures, Algorithms, and Web Development'
    }
  ];

  return (
    <section id="education" className="py-32 px-6">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-20 text-zinc-900 dark:text-white transition-colors duration-300">
            Education
          </h2>
        </ScrollReveal>

        <div className="max-w-6xl mx-auto space-y-24">
          {education.map((edu, index) => (
            <ScrollReveal key={index} delay={index * 0.2}>
              <div className="flex flex-col md:flex-row gap-12 items-center group">
                {/* Massive Circular Emblem */}
                <motion.div
                  className="flex-shrink-0"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-48 h-48 rounded-full bg-white p-2 shadow-2xl border-4 border-zinc-100 dark:border-zinc-700 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:border-blue-200 dark:group-hover:border-blue-900/50">
                    <img
                      src={edu.logo}
                      alt={edu.university}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </motion.div>

                {/* Details */}
                <div className="flex-1 text-center md:text-left space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-zinc-900 dark:text-white mb-3 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-2xl text-zinc-500 dark:text-zinc-400 font-medium">
                      <span className="text-blue-600 dark:text-blue-400">{edu.university}</span>
                      <span className="hidden md:inline w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                      <span>{edu.year}</span>
                    </div>
                  </div>

                  <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
                    {edu.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}