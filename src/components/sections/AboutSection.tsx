import ScrollReveal from '../ScrollReveal';
import { assetPath } from '@/lib/assets';

export default function AboutSection() {
  const portrait = assetPath('my-image.png');

  return (
    <section id="about" className="py-32 px-6">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-20 text-zinc-900 dark:text-white transition-colors duration-300">
            About Me
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-[5fr_7fr] gap-16 items-center">
          {/* Image */}
          <ScrollReveal delay={0.2}>
            <div className="relative max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
              <img
                src={portrait}
                alt="Portrait"
                className="relative w-full aspect-square object-cover rounded-full border border-zinc-200 dark:border-[#27272a] transition-colors duration-300"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="space-y-8">
            <ScrollReveal delay={0.3}>
              <p className="text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed transition-colors duration-300">
                I'm a passionate creative developer with over 8 years of experience building
                beautiful, performant web applications. I specialize in creating seamless user
                experiences that blend cutting-edge technology with thoughtful design.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-300">
                My journey in tech started with a curiosity about how things work, which evolved
                into a deep passion for crafting digital products that make a difference. I thrive
                in collaborative environments where innovation meets execution.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-300">
                When I'm not coding, you'll find me exploring new design trends, contributing to
                open-source projects, or sharing knowledge with the developer community through
                writing and speaking engagements.
              </p>
            </ScrollReveal>

          </div>
        </div>
      </div>
    </section>
  );
}
