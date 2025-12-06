import { motion } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';
import { assetPath } from '@/lib/assets';

export default function CertificationsSection() {
  const certifications = [
    {
      name: 'AWS Certified Machine Learning - Specialty',
      issuer: 'Amazon Web Services',
      date: '2023',
      logo: assetPath('aws-ml-specialty.png'),
      color: 'from-orange-400 to-yellow-500' // Custom glow for AWS
    },
    {
      name: 'Microsoft Certified: Azure Fundamentals',
      issuer: 'Microsoft Azure',
      date: '2022',
      logo: assetPath('az-900.png'),
      color: 'from-blue-500 to-cyan-400' // Custom glow for Azure
    },
    {
      name: 'Microsoft Fabric Analytics Engineer Associate',
      issuer: 'Microsoft',
      date: '2023',
      logo: assetPath('fabric.png'),
      color: 'from-teal-400 to-emerald-500' // Custom glow for Fabric
    }
  ];

  return (
    <section id="certifications" className="py-32 px-6 overflow-hidden">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-20 text-zinc-900 dark:text-white transition-colors duration-300">
            Certifications
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                className="group relative bg-white dark:bg-[#0a0a0a] border border-zinc-200 dark:border-zinc-800 rounded-[32px] p-8 flex flex-col items-center text-center h-full hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-300 shadow-sm dark:shadow-none"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Glow Effect on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 rounded-[32px] transition-opacity duration-500`} />

                {/* Badge Image */}
                <div className="w-48 h-48 mb-6 relative z-10">
                  <img
                    src={cert.logo}
                    alt={cert.issuer}
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-8 relative z-10 leading-snug">
                  {cert.name}
                </h3>

                {/* Button */}
                <div className="mt-auto relative z-10">
                  <button className="bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-[10px] font-bold tracking-widest px-6 py-2.5 rounded transition-colors duration-300 uppercase">
                    View Certificate
                  </button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
