import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import AnimatedText from '../AnimatedText';
import MagneticButton from '../MagneticButton';
import { assetPath } from '@/lib/assets';

export default function HeroSection() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="text-blue-600 dark:text-blue-400 text-lg font-medium tracking-wide transition-colors duration-300">
            Hello, I'm
          </span>
        </motion.div>

        <AnimatedText
          text="Saideep Arikontham"
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-white transition-colors duration-300"
          delay={0.3}
        />

        <AnimatedText
          text="Data Scientist"
          className="text-3xl md:text-4xl lg:text-5xl font-semibold text-zinc-600 dark:text-zinc-400 tracking-tight mb-12 transition-colors duration-300"
          delay={0.6}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-16 transition-colors duration-300"
        >
          Crafting exceptional digital experiences through innovative design and cutting-edge technology
        </motion.p>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
      >
        <MagneticButton
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-300"
        >
          <span className="text-sm font-medium tracking-wide">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </MagneticButton>
      </motion.div>
    </section>
  );
}
