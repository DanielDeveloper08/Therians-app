import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface BioCardProps {
    bio?: string;
}

export function BioCard({ bio }: BioCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-wild"
        >
            <h3 className="text-lg font-bold text-nature-900 mb-3 flex items-center gap-2">
                <Sparkles size={18} className="text-nature-500" /> Sobre mí
            </h3>
            <p className="text-sm text-nature-600 leading-relaxed">
                {bio || 'Este miembro aún no ha escrito su bio. ¡El misterio lo rodea!'}
            </p>
        </motion.div>
    );
}
