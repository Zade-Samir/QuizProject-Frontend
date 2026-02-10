import React from 'react';
import { useNavigate } from 'react-router-dom';
import SavedQuizCard from '../components/SavedQuizCard';
import SavedQuizzesHero from '../assets/Group 1000006738.svg';
import {
    Atom,
    Calculator,
    FlaskConical,
    Dna,
    Newspaper,
    Globe,
    ChevronDown,
    ChevronRight,
    Search
} from 'lucide-react';

const SavedQuizzesLanding = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">

            {/* Header / Top Bar */}
            <header className="flex items-center justify-between py-4 px-12 bg-black border-b border-white/5 relative z-50">
                {/* Left: App Name */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <span className="text-2xl font-serif italic text-white">App</span>
                    <span className="text-2xl font-bold tracking-tight text-white">name</span>
                    <div className="bg-[#333] rounded-full p-1 ml-2">
                        <ChevronDown size={14} className="text-white" />
                    </div>
                </div>

                {/* Center: Search Bar */}
                <div className="flex-1 max-w-2xl mx-12">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-white transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-[#1E1E1E] text-white pl-12 pr-4 py-3 rounded-full border border-white/10 focus:outline-none focus:border-white/30 focus:bg-[#252525] placeholder:text-gray-500 transition-all font-medium"
                        />
                    </div>
                </div>

                {/* Right: User Avatar */}
                <div className="bg-[#1A3C20] border border-[#2D5A36] rounded-full h-10 w-10 flex items-center justify-center text-[#4ADE80] font-bold text-lg select-none">
                    A
                </div>
            </header>

            {/* Main Hero Section */}
            <div className="flex-grow flex flex-col justify-center relative overflow-hidden">
                <div className="container mx-auto px-12 z-10 grid grid-cols-2 gap-12 items-center py-20">

                    {/* Left Side Content */}
                    <div>
                        <h1 className="text-5xl font-bold mb-6 text-white tracking-tight">
                            Saved Quizzes
                        </h1>
                        <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-lg font-medium">
                            Your personal treasure chest of quizzes you<br />
                            couldn’t finish... or couldn’t forget.<br />
                            Come back anytime and give them the<br />
                            dramatic comeback they deserve!
                        </p>
                        <button
                            onClick={() => navigate('/saved-quizzes/list')}
                            className="bg-[#1A9F56] hover:bg-[#168a4b] text-white font-bold py-3 px-10 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-900/20 text-lg tracking-wide"
                        >
                            Check
                        </button>
                    </div>

                    {/* Right Side Content - Decorative Illustration */}
                    <div className="relative flex justify-center items-center pointer-events-none select-none">
                        {/* Soft rounded shape background handled within SVG or CSS if needed, SVG has it */}
                        <img
                            src={SavedQuizzesHero}
                            alt="Saved Quizzes Bookshelf"
                            className="relative z-10 w-full max-w-xl h-auto object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-white/10" />

            {/* Quiz Category Cards Section */}
            <section className="bg-black py-16 px-12">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
                        <SavedQuizCard
                            title="Science & Tech"
                            description="Test your knowledge in science & tech with our challenging quizzes"
                            color="bg-[#F4D03F]"
                            icon={Atom}
                        />
                        <SavedQuizCard
                            title="Mathematics"
                            description="Test your knowledge in mathematics with our challenging quizzes"
                            color="bg-[#AED6F1]"
                            icon={Calculator}
                        />
                        <SavedQuizCard
                            title="Chemistry"
                            description="Test your knowledge in chemistry with our challenging quizzes"
                            color="bg-[#9CA3F8]"
                            icon={FlaskConical}
                        />
                        <SavedQuizCard
                            title="Biology"
                            description="Test your knowledge in biology with our challenging quizzes"
                            color="bg-[#F5B7B1]"
                            icon={Dna}
                        />
                        <SavedQuizCard
                            title="Current Affairs"
                            description="Test your knowledge in current affairs with our challenging quizzes"
                            color="bg-[#48C9B0]"
                            icon={Newspaper}
                        />
                        <SavedQuizCard
                            title="General Knowledge"
                            description="Test your knowledge in general knowledge with our challenging quizzes"
                            color="bg-[#F0A8E0]"
                            icon={Globe}
                        />
                    </div>

                    {/* Navigation Button */}
                    <div className="flex justify-end mt-12">
                        <button
                            onClick={() => navigate('/saved-quizzes/list')}
                            className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-purple-900/20"
                        >
                            Next <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="px-12 py-8 bg-black text-white/40 text-xs font-medium border-t border-white/5 flex justify-between items-center">
                <p>Copyright © 2026 QuizName</p>
                <div className="flex gap-4">
                    <span>All Rights Reserved</span>
                    <span className="text-white/20">|</span>
                    <a href="#" className="hover:text-white/60 transition-colors">Terms and Conditions</a>
                    <span className="text-white/20">|</span>
                    <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
                </div>
            </footer>
        </div>
    );
};

export default SavedQuizzesLanding;
