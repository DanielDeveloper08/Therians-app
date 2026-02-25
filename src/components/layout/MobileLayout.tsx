import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MobileHeader } from './MobileHeader';
import { MobileNav } from './MobileNav';
import type { TabId } from '@/types';

interface MobileLayoutProps {
    activeTab: TabId;
    onTabChange: (tab: TabId) => void;
    children: React.ReactNode;
}

export function MobileLayout({ activeTab, onTabChange, children }: MobileLayoutProps) {
    return (
        <div className="mobile-container">
            <MobileHeader onTabChange={onTabChange} />

            <main className="flex-1 overflow-y-auto pb-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="p-6"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>

            <MobileNav activeTab={activeTab} onTabChange={onTabChange} />
        </div>
    );
}
