import { Crown, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { PackMember } from '@/types';

interface MemberCardProps {
    member: PackMember;
    index: number;
    onSelect: (member: PackMember) => void;
}

export function MemberCard({ member, index, onSelect }: MemberCardProps) {
    return (
        <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            onClick={() => onSelect(member)}
            className="w-full text-left group"
        >
            <div className="card-wild flex items-center gap-4 group-hover:border-nature-300 group-hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                {/* Decorative gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-nature-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Avatar */}
                <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-nature-100 group-hover:border-nature-300 transition-colors">
                        <img
                            src={member.avatar}
                            alt={member.username}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {member.role === 'leader' && (
                        <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                            <Crown size={12} className="text-amber-800" />
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 relative z-10">
                    <div className="flex items-center gap-2">
                        <h3 className="font-bold text-nature-900 truncate text-sm">{member.username}</h3>
                        {member.role === 'leader' && (
                            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                                Líder
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-nature-500 font-serif italic truncate">{member.theriotype}</p>
                    {member.location && (
                        <p className="text-[11px] text-nature-400 flex items-center gap-1 mt-0.5">
                            <MapPin size={10} /> {member.location}
                        </p>
                    )}
                </div>

                {/* Arrow indicator */}
                <div className="text-nature-300 group-hover:text-nature-500 transition-colors group-hover:translate-x-0.5 transform duration-200 relative z-10">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6" />
                    </svg>
                </div>
            </div>
        </motion.button>
    );
}
