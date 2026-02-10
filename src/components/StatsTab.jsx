import React from 'react';
import { BookOpen, Calendar, Users, BarChart2 } from 'lucide-react';

const StatsTab = () => {
    // Mock Data
    const summaryCards = [
        { title: "Total Completions", value: "28", icon: BookOpen, color: "text-purple-400", bg: "bg-purple-900/20" },
        { title: "Completion Time", value: "12:45", icon: Calendar, color: "text-green-400", bg: "bg-green-900/20" },
        { title: "Average Score", value: "78.5%", icon: Users, color: "text-blue-400", bg: "bg-blue-900/20" },
        { title: "Top Score", value: "95%", icon: BarChart2, color: "text-orange-400", bg: "bg-orange-900/20" }
    ];

    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const activityData = [40, 60, 30, 80, 100, 50, 70]; // Percentages

    return (
        <div className="flex flex-col gap-6 pb-20">
            {/* Top Row: Summary Cards */}
            <div className="grid grid-cols-4 gap-6">
                {summaryCards.map((card, idx) => (
                    <div key={idx} className="bg-[#111] border border-white/5 rounded-2xl p-6 flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-xs font-bold mb-1">{card.title}</p>
                            <h3 className="text-3xl font-bold text-white">{card.value}</h3>
                        </div>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${card.bg}`}>
                            <card.icon className={card.color} size={24} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Middle Row: Activity & Progress */}
            <div className="grid grid-cols-3 gap-6 h-80">
                {/* Activity Chart */}
                <div className="col-span-1 bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-white font-bold text-lg">Activity</h3>
                            <div className="flex items-baseline gap-2 mt-1">
                                <span className="text-3xl font-bold">24.9</span>
                                <span className="text-gray-500 text-xs">Hours spent</span>
                            </div>
                        </div>
                        <div className="bg-[#1A1A1A] px-2 py-1 rounded text-xs text-gray-400 flex items-center gap-1">
                            <Calendar size={12} /> last 7 days
                        </div>
                    </div>

                    {/* Simple Bar Chart */}
                    <div className="flex-grow flex items-end justify-between gap-2 px-2">
                        {activityData.map((height, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2 w-full">
                                <div className="w-full bg-[#1A1A1A] rounded-t-md relative h-32 flex items-end">
                                    <div
                                        style={{ height: `${height}%` }}
                                        className={`w-full rounded-t-md ${height === 100 ? 'bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.5)]' : 'bg-purple-300'}`}
                                    />
                                </div>
                                <span className="text-[10px] text-gray-500">{weekDays[idx]}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progress Statistics */}
                <div className="col-span-1 bg-[#111] border border-white/5 rounded-2xl p-6">
                    <h3 className="text-white font-bold text-lg mb-1">Progress statistics</h3>
                    <div className="flex items-baseline gap-2 mb-6">
                        <span className="text-4xl font-bold">56%</span>
                        <span className="text-gray-500 text-xs">Total activity</span>
                    </div>

                    {/* Progress Bars */}
                    <div className="flex h-2 mb-2 rounded-full overflow-hidden">
                        <div className="w-[30%] bg-purple-600" />
                        <div className="w-[40%] bg-green-500" />
                        <div className="w-[30%] bg-orange-500" />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-8">
                        <span>20%</span><span>40%</span><span>40%</span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-[#1A1A1A] rounded-xl p-4 flex flex-col items-center justify-center text-center">
                            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mb-2 text-white text-xs font-bold">
                                <BookOpen size={14} />
                            </div>
                            <span className="text-xl font-bold text-white">8</span>
                            <span className="text-[10px] text-gray-400">In progress</span>
                        </div>
                        <div className="bg-[#1A1A1A] rounded-xl p-4 flex flex-col items-center justify-center text-center">
                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mb-2 text-white text-xs font-bold">
                                <BookOpen size={14} />
                            </div>
                            <span className="text-xl font-bold text-white">26</span>
                            <span className="text-[10px] text-gray-400">Completed</span>
                        </div>
                        <div className="bg-[#1A1A1A] rounded-xl p-4 flex flex-col items-center justify-center text-center">
                            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center mb-2 text-white text-xs font-bold">
                                <BookOpen size={14} />
                            </div>
                            <span className="text-xl font-bold text-white">16</span>
                            <span className="text-[10px] text-gray-400">Upcoming</span>
                        </div>
                    </div>
                </div>

                {/* Continue Quiz Card */}
                <div className="col-span-1 bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex gap-2 mb-4">
                            <span className="bg-[#1A1A1A] text-green-500 px-2 py-1 rounded text-[10px] font-bold">Group Quiz</span>
                            <span className="bg-[#1A1A1A] text-purple-400 px-2 py-1 rounded text-[10px] font-bold">Medium</span>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Java Advance</h3>
                        <p className="text-gray-500 text-xs leading-relaxed mb-6">Punctuation-learn the basics without the pain. People will never laugh at your punctuation again.</p>

                        <div className="flex justify-between items-end">
                            <div>
                                <span className="text-[10px] text-gray-400 block mb-1">Participants</span>
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#111]" />
                                    ))}
                                </div>
                            </div>
                            <div className="w-1/2">
                                <span className="text-[10px] text-gray-400 block mb-1">progress</span>
                                <div className="h-6 w-full bg-[#1A1A1A] rounded-md overflow-hidden relative">
                                    <div className="absolute top-0 left-0 h-full bg-yellow-400 w-[87%] flex items-center pl-2">
                                        <span className="text-[10px] font-bold text-black">87%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button className="w-full bg-white text-black font-bold py-3 rounded-lg mt-4 hover:bg-gray-200 transition-colors">
                        Continue Quiz
                    </button>
                </div>
            </div>

            {/* Bottom Row: Lists */}
            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-1 bg-[#111] border border-white/5 rounded-2xl p-6 h-64 overflow-hidden relative">
                    <h3 className="text-white font-bold text-lg mb-4">Quizzes taken</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center group cursor-pointer">
                            <div>
                                <p className="text-[10px] text-gray-500 mb-1">8 Quizzes</p>
                                <h4 className="text-white text-sm font-bold group-hover:text-purple-400 transition-colors">Java Professionals</h4>
                            </div>
                            <span className="text-white font-bold text-sm">10<span className="text-[10px] text-gray-500">h</span></span>
                        </div>
                        <div className="flex justify-between items-center group cursor-pointer">
                            <div>
                                <p className="text-[10px] text-gray-500 mb-1">2 Quizzes</p>
                                <h4 className="text-white text-sm font-bold group-hover:text-purple-400 transition-colors">React Advance</h4>
                            </div>
                            <span className="text-white font-bold text-sm">6<span className="text-[10px] text-gray-500">h</span></span>
                        </div>
                        <div className="flex justify-between items-center group cursor-pointer">
                            <div>
                                <p className="text-[10px] text-gray-500 mb-1">4 Quizzes</p>
                                <h4 className="text-white text-sm font-bold group-hover:text-purple-400 transition-colors">Cloud Computing</h4>
                            </div>
                            <span className="text-white font-bold text-sm">4<span className="text-[10px] text-gray-500">h</span></span>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#111] to-transparent pointer-events-none" />
                </div>

                <div className="col-span-2 bg-[#111] border border-white/5 rounded-2xl p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-white font-bold text-lg">My schedule</h3>
                        <div className="flex gap-2 text-gray-500">
                            <button className="bg-[#1A1A1A] p-1 rounded hover:text-white"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg></button>
                            <span className="text-xs font-bold pt-1">Today</span>
                            <button className="bg-[#1A1A1A] p-1 rounded hover:text-white"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg></button>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {/* Schedule Card 1 */}
                        <div className="bg-[#1A1A1A] p-4 rounded-xl border border-white/5">
                            <span className="text-[10px] text-gray-500 block mb-2">10:30-12:00</span>
                            <h4 className="text-white text-xs font-bold mb-4">Technical English for Beginners</h4>
                            <span className="bg-[#2A2A2A] text-green-500 text-[10px] px-2 py-1 rounded">Beginner</span>
                            <div className="mt-4 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-500" />
                                <div>
                                    <p className="text-white text-[10px] font-bold">@duozhuamiao</p>
                                    <p className="text-gray-500 text-[8px]">Designer</p>
                                </div>
                            </div>
                        </div>
                        {/* Schedule Card 2 */}
                        <div className="bg-purple-600 p-4 rounded-xl border border-white/5 relative overflow-hidden">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] text-white/70 block">10:30-12:00</span>
                                <span className="bg-orange-500 text-white text-[10px] px-2 py-1 rounded font-bold">Now</span>
                            </div>
                            <h4 className="text-white text-xs font-bold mb-4">SpringBoot for Beginners</h4>
                            <span className="bg-purple-800 text-white text-[10px] px-2 py-1 rounded">Beginner</span>
                            <div className="mt-4 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-red-500" />
                                <div>
                                    <p className="text-white text-[10px] font-bold">Annette Black</p>
                                    <p className="text-white/70 text-[8px]">Designer</p>
                                </div>
                            </div>
                        </div>
                        {/* Schedule Card 3 */}
                        <div className="bg-[#1A1A1A] p-4 rounded-xl border border-white/5">
                            <span className="text-[10px] text-gray-500 block mb-2">10:30-12:00</span>
                            <h4 className="text-white text-xs font-bold mb-4">Dev Ops</h4>
                            <span className="bg-[#2A2A2A] text-green-500 text-[10px] px-2 py-1 rounded">Beginner</span>
                            <div className="mt-4 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-pink-500" />
                                <div>
                                    <p className="text-white text-[10px] font-bold">Darrell Steward</p>
                                    <p className="text-gray-500 text-[8px]">Designer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsTab;
