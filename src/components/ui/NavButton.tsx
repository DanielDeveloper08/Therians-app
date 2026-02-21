import React from 'react';
import { cn } from '@/lib/utils';

interface NavButtonProps {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
}

export function NavButton({ active, onClick, icon, label }: NavButtonProps) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex flex-col items-center gap-1 transition-colors",
                active ? "text-nature-600" : "text-nature-400"
            )}
        >
            {icon}
            <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
        </button>
    );
}
