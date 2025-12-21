import { motion } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';
import {
    SiPython, SiCplusplus, SiPytorch, SiTensorflow, SiScikitlearn,
    SiOpencv, SiAmazon, SiDocker, SiApacheairflow, SiGit,
    SiDatabricks, SiApachespark, SiFastapi, SiHuggingface
} from 'react-icons/si';
import { FaJava, FaDatabase, FaMicrosoft } from 'react-icons/fa';
import { Brain, MessageSquareText, Network, Sparkles, Bot } from 'lucide-react';

export default function SkillsSection() {
    const skills = [
        // Languages
        { name: 'Python', icon: SiPython, color: '#3776AB' },
        { name: 'SQL', icon: FaDatabase, color: '#F29111' },
        { name: 'Java', icon: FaJava, color: '#007396' },
        { name: 'C++', icon: SiCplusplus, color: '#00599C' },

        // Core AI/ML
        { name: 'Machine Learning', icon: Network, color: '#FF6B6B' },
        { name: 'Deep Learning', icon: Brain, color: '#45B7D1' },
        { name: 'Generative AI', icon: Sparkles, color: '#96CEB4' },
        { name: 'LLMs', icon: Bot, color: '#FFEEAD' },
        { name: 'NLP', icon: MessageSquareText, color: '#4ECDC4' },

        // Frameworks
        { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
        { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
        { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
        { name: 'Transformers', icon: SiHuggingface, color: '#FFD21E' },
        { name: 'OpenCV', icon: SiOpencv, color: '#5C3EE8' },

        // Cloud & Data
        { name: 'AWS', icon: SiAmazon, color: '#FF9900' },
        { name: 'Azure', icon: FaMicrosoft, color: '#0078D4' },
        { name: 'Databricks', icon: SiDatabricks, color: '#FF3621' },
        { name: 'PySpark', icon: SiApachespark, color: '#E25A1C' },
        { name: 'Airflow', icon: SiApacheairflow, color: '#017CEE' },

        // Tools
        { name: 'Docker', icon: SiDocker, color: '#2496ED' },
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'FastAPI', icon: SiFastapi, color: '#009688' }
    ];

    return (
        <section id="skills" className="py-32 px-6 transition-colors duration-300 overflow-hidden">
            <style>{`
                .honeycomb-grid {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    margin: 0 auto;
                    padding-bottom: 50px;
                }
                
                .honeycomb-item {
                    width: 190px;
                    height: 200px;
                    margin: 0 10px;
                    margin-bottom: -30px; /* Adjusted for larger size */
                    position: relative;
                    flex-shrink: 0;
                }

                /* Mobile: 2 columns (2, 1 pattern) -> Cycle 3 */
                @media (max-width: 767px) {
                    .honeycomb-grid {
                        width: 420px; /* 2 * 210 */
                    }
                    .honeycomb-item:nth-child(3n) {
                        margin-left: 105px; /* Half of 210 */
                        margin-right: 105px; /* Force wrap */
                    }
                }

                /* Tablet: 4 columns (4, 3 pattern) -> Cycle 7 */
                @media (min-width: 768px) and (max-width: 1279px) {
                    .honeycomb-grid {
                        width: 840px; /* 4 * 210 */
                    }
                    .honeycomb-item:nth-child(7n + 5) {
                        margin-left: 105px; /* Indent start of even rows */
                    }
                    .honeycomb-item:nth-child(7n + 7) {
                        margin-right: 105px; /* Force wrap at end of even rows */
                    }
                }

                /* Desktop: 6 columns (6, 5 pattern) -> Cycle 11 */
                @media (min-width: 1280px) {
                    .honeycomb-grid {
                        width: 1260px; /* 6 * 210 */
                    }
                    .honeycomb-item:nth-child(11n + 7) {
                        margin-left: 105px; /* Indent start of even rows */
                    }
                    .honeycomb-item:nth-child(11n + 11) {
                        margin-right: 105px; /* Force wrap at end of even rows */
                    }
                }
            `}</style>

            <div className="container mx-auto">
                <ScrollReveal>
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-20 text-zinc-900 dark:text-white transition-colors duration-300">
                        Skills & Expertise
                    </h2>
                </ScrollReveal>

                <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
                    <defs>
                        <clipPath id="rounded-hexagon" clipPathUnits="objectBoundingBox">
                            <path d="M0.55 0.025 
                                     L0.95 0.225 
                                     Q1 0.25 1 0.3 
                                     L1 0.7 
                                     Q1 0.75 0.95 0.775 
                                     L0.55 0.975 
                                     Q0.5 1 0.45 0.975 
                                     L0.05 0.775 
                                     Q0 0.75 0 0.7 
                                     L0 0.3 
                                     Q0 0.25 0.05 0.225 
                                     L0.45 0.025 
                                     Q0.5 0 0.55 0.025 Z" />
                        </clipPath>
                    </defs>
                </svg>

                <div className="honeycomb-grid">
                    {skills.map((skill, index) => (
                        <ScrollReveal
                            key={skill.name}
                            delay={index * 0.05}
                            className="honeycomb-item bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800"
                            style={{
                                clipPath: 'url(#rounded-hexagon)',
                            }}
                            whileHover="hover"
                            variants={{
                                hover: { scale: 1.15, zIndex: 20 }
                            }}
                            transition={{
                                opacity: { duration: 0.6, delay: index * 0.05 },
                                y: { duration: 0.6, delay: index * 0.05 },
                                scale: { duration: 0.2, type: 'spring', stiffness: 300 }
                            }}
                        >
                            {/* Inner Content Hexagon */}
                            <div
                                className="absolute inset-[3px] bg-white dark:bg-zinc-900 flex flex-col items-center justify-center p-2 transition-colors duration-300"
                                style={{
                                    clipPath: 'url(#rounded-hexagon)',
                                }}
                            >
                                {/* Hover Overlay */}
                                <motion.div
                                    className="absolute inset-0 z-0"
                                    style={{ backgroundColor: skill.color }}
                                    initial={{ opacity: 0 }}
                                    variants={{
                                        hover: { opacity: 0.15 }
                                    }}
                                />

                                {/* Icon */}
                                <div
                                    className="relative z-10 text-5xl mb-3 transition-transform duration-300"
                                    style={{ color: skill.color }}
                                >
                                    <skill.icon />
                                </div>
                                {/* Name */}
                                <span className="relative z-10 text-xs font-bold text-center text-zinc-700 dark:text-zinc-300 uppercase tracking-wider leading-tight">
                                    {skill.name}
                                </span>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
