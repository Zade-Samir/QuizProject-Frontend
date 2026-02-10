import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, MoreVertical, LayoutGrid, List, ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const QuizListItem = ({ title, subtitle, completion, color }) => {
    return (
        <div className="bg-[#111] border border-white/10 rounded-xl p-6 mb-4 flex items-center justify-between hover:border-white/20 transition-colors">
            <div className="flex items-center gap-6">
                <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
                    <LayoutGrid size={20} className="text-white" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
                    <p className="text-white/50 text-sm">{subtitle}</p>

                    <div className="flex items-center gap-4 mt-4 w-96">
                        <span className="text-[10px] font-bold text-white/70 uppercase tracking-wider">Completion Rate</span>
                        <div className="flex-grow bg-white/10 h-1 rounded-full overflow-hidden">
                            <div className={`h-full bg-purple-600 rounded-full`} style={{ width: `${completion}%` }} />
                        </div>
                        <span className="text-xs font-bold text-white">{completion}%</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="px-6 py-2 border border-white/20 rounded-lg text-white font-bold text-sm hover:bg-white/10 transition-colors">
                    View
                </button>
                <button className="text-white/50 hover:text-white transition-colors">
                    <MoreVertical size={20} />
                </button>
            </div>
        </div>
    );
};

const LearningLibrary = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white pb-20">
            <Navbar />

            <div className="container mx-auto px-12 pt-8">
                {/* Search Bar */}
                <div className="relative mb-12">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full bg-[#111] border border-white/10 rounded-full py-3 pl-12 pr-6 text-white placeholder:text-white/50 focus:outline-none focus:border-white/30"
                    />
                </div>

                {/* Back & Title */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/library')}
                        className="w-12 h-12 bg-[#1A1A1A] rounded-lg flex items-center justify-center hover:bg-[#252525] transition-colors"
                    >
                        <ArrowLeft size={24} className="text-white" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-white">Quizzes</h1>
                        <p className="text-white/50 text-sm">Learn and analyze your quizzes</p>
                    </div>
                </div>

                {/* Library Container */}
                <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-8">
                    <div className="mb-0">
                        <h2 className="text-xl font-bold text-white mb-1">Quiz Library</h2>
                        <p className="text-white/50 text-xs mb-8">Browse and manage all your quizzes</p>
                    </div>

                    {/* Toolbar */}
                    <div className="flex justify-between items-center mb-8">
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-[#1A1A1A] rounded-lg text-xs font-bold text-white border border-white/10">All Quizzes</button>
                            <button className="px-4 py-2 bg-transparent rounded-lg text-xs font-bold text-white/50 hover:text-white transition-colors">Favourites</button>
                            <button className="px-4 py-2 bg-transparent rounded-lg text-xs font-bold text-white/50 hover:text-white transition-colors">Collaboration</button>
                        </div>

                        <div className="flex gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={14} />
                                <input
                                    type="text"
                                    placeholder="Search quizzes..."
                                    className="bg-[#111] border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white focus:outline-none w-48"
                                />
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] border border-white/10 rounded-lg text-xs text-white">
                                <Filter size={14} />
                                All Categories
                                <ChevronDown size={14} className="ml-1" />
                            </button>
                        </div>
                    </div>

                    {/* List */}
                    <div>
                        <QuizListItem
                            title="Introduction to Biology"
                            subtitle="Basic concepts of biology for beginners"
                            completion={75}
                            color="bg-purple-900/30 text-purple-400"
                        />
                        <QuizListItem
                            title="Advanced Mathematics"
                            subtitle="Basic concepts of biology for beginners"
                            completion={30}
                            color="bg-purple-900/30 text-purple-400"
                        />
                        <QuizListItem
                            title="Chemistry Fundamentals"
                            subtitle="Basic concepts of biology for beginners"
                            completion={80}
                            color="bg-purple-900/30 text-purple-400"
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};



export default LearningLibrary;
