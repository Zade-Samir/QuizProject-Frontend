import React from 'react';
import { Trophy, Medal, Crown, Cat, User, Dog } from 'lucide-react';

const LeaderboardTab = () => {
    // Mock Data based on image
    const leaders = [
        {
            rank: 2,
            name: "Michael Clark",
            category: "React",
            score: 980,
            avatar: Dog,
            badgeColor: "text-slate-300", // Silver/Bronze-ish in image, but rank 3 is bronze
            cardGradient: "from-slate-900/80 to-slate-800/20",
            badgeText: "BRONZE", // Image shows rank 3 as bronze, wait. Image shows Michael Clark as Bronze (3), Alex John as Gold (1), Emma Watson as Silver (2).
            // Let's re-read image.
            // Left card: Michael Clark, React, 980, Bronze badge (3).
            // Center card: Alex John, Java, 950, Gold badge (1). Wait, 950 < 980. The image scores might be arbitrary or I'm misreading.
            // Let's follow image VISUALS roughly.
            // Center is biggest (Gold). Left/Right are smaller.
            // Let's just hardcode the visual hierarchy.
            position: "translate-y-12",
            height: "h-[400px]"
        },
        {
            rank: 1,
            name: "Alex John",
            category: "Java",
            score: 950, // This is weird if he is rank 1. Let's make him 1050 to be logical? Or just follow image text 950.
            avatar: Cat,
            badgeColor: "text-yellow-400",
            cardGradient: "from-yellow-900/40 to-yellow-800/10",
            badgeText: "GOLD",
            position: "z-10 scale-110",
            height: "h-[450px]"
        },
        {
            rank: 3, // Image says Emma Watson Silver (2) -> 920.
            name: "Emma Watson",
            category: "SpringBoot",
            score: 920,
            avatar: Cat, // Another cat or similar
            badgeColor: "text-gray-300", // Silver
            cardGradient: "from-gray-900/80 to-gray-800/20",
            badgeText: "SILVER",
            position: "translate-y-12",
            height: "h-[400px]"
        }
    ];

    // Re-ordering for display: Bronze (Left), Gold (Center), Silver (Right)
    const displayOrder = [
        { ...leaders[0], rankBadge: 3, badgeTitle: "BRONZE", color: "border-orange-700/50 text-orange-500" },
        { ...leaders[1], rankBadge: 1, badgeTitle: "GOLD", color: "border-yellow-500/50 text-yellow-400" },
        { ...leaders[2], rankBadge: 2, badgeTitle: "SILVER", color: "border-gray-400/50 text-gray-300" }
    ];

    return (
        <div className="flex justify-center items-end gap-6 h-full pb-12 pt-8">
            {displayOrder.map((leader, index) => (
                <div
                    key={index}
                    className={`relative w-64 ${leader.height} ${leader.position} flex flex-col items-center bg-gradient-to-b ${leader.cardGradient} border border-white/10 rounded-t-2xl rounded-b-lg backdrop-blur-sm transition-all hover:brightness-110`}
                >
                    {/* Header Decoration */}
                    <div className="absolute -top-10 flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center border-4 border-black z-20 overflow-hidden">
                            <leader.avatar size={40} className="text-black" />
                        </div>
                    </div>

                    <div className="mt-14 text-center">
                        <h3 className="text-xl font-bold text-white">{leader.name}</h3>
                        <p className="text-sm text-gray-400 mb-2">{leader.category}</p>
                        <div className={`flex items-center justify-center gap-1 font-bold text-xl ${leader.color}`}>
                            <Medal size={20} />
                            {leader.score}
                        </div>
                    </div>

                    {/* Badge Section at Bottom */}
                    <div className="mt-auto mb-8 relative">
                        {/* Hexagon Shape Mockup */}
                        <div className="relative flex items-center justify-center">
                            <div className={`w-24 h-24 ${leader.color.replace('text-', 'border-')} border-4 rotate-45 transform bg-black/50 flex items-center justify-center`}>
                                <div className="-rotate-45 flex flex-col items-center">
                                    <Trophy size={24} className={leader.color} />
                                    <span className={`text-[10px] font-bold tracking-wider mt-1 ${leader.color}`}>{leader.badgeTitle}</span>
                                    <div className={`w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold mt-1 text-white border border-gray-600`}>
                                        {leader.rankBadge}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LeaderboardTab;
