import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, Filter, MoreVertical, BookOpen } from 'lucide-react';

const TestHistoryList = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All Quizzes');

    const quizzes = [
        {
            id: 'intro-bio',
            title: 'Introduction to Biology',
            description: 'Basic concepts of biology for beginners',
            color: 'bg-purple-900/20 text-purple-400'
        },
        {
            id: 'adv-math',
            title: 'Advanced Mathematics',
            description: 'Complex algebra and calculus problems',
            color: 'bg-blue-900/20 text-blue-400'
        },
        {
            id: 'chem-fund',
            title: 'Chemistry Fundamentals',
            description: 'Understanding atoms, molecules, and reactions',
            color: 'bg-green-900/20 text-green-400'
        }
    ];

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
            <Navbar />

            <div className="container mx-auto px-12 py-8 flex-grow">
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-4 w-10 h-10 bg-[#1A1A1A] rounded-lg flex items-center justify-center hover:bg-[#252525] transition-colors"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                    <h1 className="text-4xl font-bold mb-2">Quizzes</h1>
                    <p className="text-gray-400">Learn and analyze your quizzes</p>
                </div>

                {/* Main Content Area */}
                <div className="bg-[#111] rounded-2xl p-6 border border-white/5">
                    <h2 className="text-xl font-bold mb-2">Quiz Library</h2>
                    <p className="text-xs text-gray-500 mb-6">Browse and manage all your quizzes</p>

                    {/* Toolbar */}
                    <div className="flex justify-between items-center mb-8 gap-4">
                        {/* Tabs */}
                        <div className="flex bg-[#0A0A0A] rounded-lg p-1 border border-white/5">
                            {['All Quizzes', 'Favourites', 'Collaboration'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab
                                            ? 'bg-[#1A1A1A] text-white shadow-sm'
                                            : 'text-gray-500 hover:text-white/70'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Search & Filter */}
                        <div className="flex gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search quizzes..."
                                    className="bg-[#0A0A0A] text-white pl-10 pr-4 py-2 rounded-lg border border-white/5 focus:outline-none focus:border-white/20 text-sm w-64 placeholder:text-gray-600"
                                />
                            </div>
                            <button className="flex items-center gap-2 bg-[#1A1A1A] text-white px-4 py-2 rounded-lg border border-white/5 hover:bg-[#252525] transition-colors text-sm font-medium">
                                <Filter size={16} />
                                All Categories
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Quiz List */}
                    <div className="space-y-4">
                        {quizzes.map((quiz) => (
                            <div key={quiz.id} className="bg-[#0A0A0A] border border-white/5 rounded-xl p-4 flex items-center justify-between hover:bg-[#111] transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${quiz.color}`}>
                                        <BookOpen size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-white mb-1 group-hover:text-purple-400 transition-colors">{quiz.title}</h3>
                                        <p className="text-xs text-gray-500">{quiz.description}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => navigate(`/test-history/${quiz.id}`)}
                                        className="bg-[#1A1A1A] hover:bg-white hover:text-black text-white px-6 py-2 rounded-lg border border-white/10 transition-all text-sm font-bold"
                                    >
                                        View
                                    </button>
                                    <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 text-gray-400 transition-colors">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default TestHistoryList;
