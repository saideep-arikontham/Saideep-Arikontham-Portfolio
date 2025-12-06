import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const isDark = theme === 'dark';

    return (
        <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`relative w-16 h-8 rounded-full p-1 transition-colors duration-500 focus:outline-none overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-sky-400'
                }`}
            aria-label="Toggle theme"
        >
            {/* Cloud decoration for light mode */}
            <motion.div
                initial={false}
                animate={{
                    y: isDark ? 20 : 0,
                    opacity: isDark ? 0 : 1
                }}
                transition={{ duration: 0.4 }}
                className="absolute left-1.5 bottom-0.5 z-10"
            >
                <div className="relative w-8 h-8">
                    <div className="w-3 h-3 bg-white rounded-full absolute bottom-1 left-0" />
                    <div className="w-4 h-4 bg-white rounded-full absolute bottom-0 left-2" />
                    <div className="w-3 h-3 bg-white rounded-full absolute bottom-0 left-5" />
                </div>
            </motion.div>

            {/* Stars decoration for dark mode */}
            <motion.div
                initial={false}
                animate={{
                    y: isDark ? 0 : -20,
                    opacity: isDark ? 1 : 0
                }}
                transition={{ duration: 0.4 }}
                className="absolute right-2 top-2 flex gap-1 z-10"
            >
                <div className="w-0.5 h-0.5 bg-white rounded-full" />
                <div className="w-1 h-1 bg-white rounded-full mt-1.5" />
                <div className="w-0.5 h-0.5 bg-white rounded-full" />
            </motion.div>

            {/* Knob Container */}
            <motion.div
                className="w-6 h-6 rounded-full z-20 relative shadow-sm"
                initial={false}
                animate={{
                    x: isDark ? 0 : 32,
                    rotate: isDark ? -15 : 0
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
                {/* Sun Icon */}
                <motion.div
                    className="absolute inset-0 rounded-full bg-[#fcd34d]"
                    initial={false}
                    animate={{
                        opacity: isDark ? 0 : 1,
                        scale: isDark ? 0.5 : 1
                    }}
                    transition={{ duration: 0.25 }}
                />

                {/* Moon Icon */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ boxShadow: 'inset 8px -3px 0 0 #ffffff' }}
                    initial={false}
                    animate={{
                        opacity: isDark ? 1 : 0,
                        scale: isDark ? 1 : 0.5
                    }}
                    transition={{ duration: 0.25 }}
                />
            </motion.div>
        </button>
    );
}
