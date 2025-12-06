import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export default function ProjectCard({ title, description, image, tags }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-[#27272a] rounded-2xl overflow-hidden cursor-pointer transition-colors duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#1a1a1a] via-transparent to-transparent opacity-60 transition-colors duration-300" />
      </div>

      <div className="p-8">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {title}
          </h3>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="text-blue-600 dark:text-blue-400"
          >
            <ArrowUpRight className="w-6 h-6" />
          </motion.div>
        </div>

        <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed transition-colors duration-300">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 rounded-full hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute inset-0 border-2 border-blue-500/0 rounded-2xl pointer-events-none"
        whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}