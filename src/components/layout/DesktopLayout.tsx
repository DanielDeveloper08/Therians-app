import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './Sidebar';
import { DesktopHeader } from './DesktopHeader';
import type { TabId, Pack } from '@/types';

interface DesktopLayoutProps {
    activeTab: TabId;
    onTabChange: (tab: TabId) => void;
    packsCount: number;
    eventsCount: number;
    selectedPack: Pack | null;
    children: React.ReactNode;
}

export function DesktopLayout({ activeTab, onTabChange, packsCount, eventsCount, selectedPack, children }: DesktopLayoutProps) {
    return (
        <div className="min-h-screen bg-nature-50 flex">
            <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

            <div className="desktop-main-area flex-1 flex flex-col min-h-screen">
                <DesktopHeader
                    activeTab={activeTab}
                    packsCount={packsCount}
                    eventsCount={eventsCount}
                    selectedPack={selectedPack}
                    onTabChange={onTabChange}
                />

                <main className="flex-1 overflow-y-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.25 }}
                            className="p-8"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}
