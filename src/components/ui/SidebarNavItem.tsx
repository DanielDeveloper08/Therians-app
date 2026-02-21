import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SidebarNavItemProps {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
}

export function SidebarNavItem({ active, onClick, icon, label }: SidebarNavItemProps) {
    return (
        <button
            onClick={onClick}
            className={cn("sidebar-nav-item w-full relative", active && "active")}
        >
            {active && (
                <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-nature-600 rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}
            {icon}
            <span>{label}</span>
        </button>
    );
}
