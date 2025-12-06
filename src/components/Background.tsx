import { motion } from 'framer-motion';
import { assetPath } from '@/lib/assets';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Background() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const bgImage = mounted && theme === 'light'
        ? assetPath('light-hero-gradient-mesh.jpg')
        : assetPath('hero-gradient-mesh.jpg');

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-background transition-colors duration-500">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: theme === 'light' ? 0.1 : 0.2 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-transparent z-[1]"
            />
            <motion.img
                key={bgImage}
                src={bgImage}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2 }}
            />
        </div>
    );
}
