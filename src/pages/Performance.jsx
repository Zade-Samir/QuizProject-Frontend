import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LeaderboardTab from '../components/LeaderboardTab';
import StatsTab from '../components/StatsTab';

const Performance = () => {
    const [activeTab, setActiveTab] = useState('LEADERBOARD');

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
            <Navbar />

            <div className="container mx-auto px-12 py-8 flex-grow flex flex-col items-center">
                {/* Header Title (Only for Leaderboard usually, but let's keep it consistent if needed) */}
                {activeTab === 'LEADERBOARD' && (
                    <h1 className="text-4xl font-bold mb-12 text-center tracking-wider">LEADERBOARD</h1>
                )}
                {activeTab === 'STATS' && (
                    <h1 className="text-4xl font-bold mb-12 text-center tracking-wider">PERFORMANCE</h1>
                )}

                {/* Main Content Area */}
                <div className="w-full max-w-6xl flex-grow relative">
                    {/* Background Glow Effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none" />

                    <div className="relative z-10 w-full">
                        {activeTab === 'LEADERBOARD' && <LeaderboardTab />}
                        {activeTab === 'STATS' && <StatsTab />}
                        {/* DETAILS tab implementation is not defined in depth, usually specific to a quiz. We'll leave it as a placeholder or reuse Stats if clicked */}
                    </div>
                </div>

                {/* Bottom Navigation Tabs */}
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#0A0A0A]/90 backdrop-blur-md p-2 rounded-2xl border border-white/10 flex items-center gap-2 z-30 shadow-2xl">
                    <button
                        onClick={() => setActiveTab('STATS')}
                        className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'STATS'
                                ? 'bg-[#1F2937] text-white shadow-inner'
                                : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        STATS
                    </button>
                    <button
                        onClick={() => setActiveTab('LEADERBOARD')}
                        className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 border-2 ${activeTab === 'LEADERBOARD'
                                ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] transform scale-105'
                                : 'border-transparent text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        LEADERBOARD
                    </button>
                    <button
                        onClick={() => setActiveTab('DETAILS')}
                        className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'DETAILS'
                                ? 'bg-[#1F2937] text-white shadow-inner'
                                : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        DETAILS
                    </button>
                </div>
            </div>

            {/* Adjust footer to not be hidden by fixed bottom nav if content is long, though stats is long. 
                Maybe padding-bottom is needed on the main div.
            */}
            <div className="h-20" /> {/* Spacer for fixed nav */}
            <Footer />
        </div>
    );
};

export default Performance;
