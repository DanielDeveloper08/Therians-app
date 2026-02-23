import { motion } from 'motion/react';
import { Camera, Shuffle } from 'lucide-react';

interface AvatarStepProps {
    avatar: string;
    onAvatarChange: (url: string) => void;
}

const AVATAR_SEEDS = [
    'felix', 'luna', 'shadow', 'storm', 'blaze', 'frost',
    'ember', 'sage', 'spirit', 'wild', 'ghost', 'midnight',
];

export function AvatarStep({ avatar, onAvatarChange }: AvatarStepProps) {
    const generateRandomAvatar = () => {
        const seed = AVATAR_SEEDS[Math.floor(Math.random() * AVATAR_SEEDS.length)] + '-' + Date.now();
        onAvatarChange(`https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`);
    };

    const selectPresetAvatar = (seed: string) => {
        onAvatarChange(`https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center px-6 py-8"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="relative mb-8"
            >
                <div className="w-36 h-36 rounded-full bg-gradient-to-br from-nature-200 to-nature-300 border-4 border-white shadow-xl overflow-hidden">
                    {avatar ? (
                        <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <Camera size={40} className="text-nature-400" />
                        </div>
                    )}
                </div>

                {/* Decorative ring */}
                <motion.div
                    className="absolute -inset-2 rounded-full border-2 border-dashed border-nature-300"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                {/* Random button */}
                <motion.button
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={generateRandomAvatar}
                    className="absolute -bottom-1 -right-1 w-10 h-10 bg-nature-600 text-white rounded-full flex items-center justify-center shadow-lg border-3 border-white"
                >
                    <Shuffle size={18} />
                </motion.button>
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-nature-900 font-serif mb-2"
            >
                Elige tu avatar
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-nature-500 text-sm mb-8 text-center max-w-xs"
            >
                Selecciona un avatar que represente tu espíritu animal o genera uno aleatorio
            </motion.p>

            {/* Avatar grid */}
            <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
                {AVATAR_SEEDS.map((seed, i) => (
                    <motion.button
                        key={seed}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.05 }}
                        whileHover={{ scale: 1.1, y: -4 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => selectPresetAvatar(seed)}
                        className={`
                            aspect-square rounded-2xl overflow-hidden border-3 transition-all duration-200
                            ${avatar.includes(seed) && !avatar.includes('-')
                                ? 'border-nature-600 shadow-lg shadow-nature-500/30 ring-2 ring-nature-400/50'
                                : 'border-nature-200 hover:border-nature-400'
                            }
                        `}
                    >
                        <img
                            src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`}
                            alt={seed}
                            className="w-full h-full object-cover bg-nature-50"
                        />
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}
