import { motion } from 'framer-motion';

interface SkillPillProps {
  skill: string;
  delay?: number;
}

export default function SkillPill({ skill, delay = 0 }: SkillPillProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="inline-block px-4 py-2 bg-white dark:bg-[#1a1a1a] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 rounded-full text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors cursor-default"
    >
      {skill}
    </motion.span>
  );
}