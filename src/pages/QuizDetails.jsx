import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const QuizDetails = () => {
    const navigate = useNavigate();
    const { quizId } = useParams();

    // Mock Data based on the user's image "Introduction to Biology"
    const quizTitle = "Introduction to Biology";
    const totalPoints = 10;

    const questions = [
        {
            id: 1,
            text: "Which of the following is NOT a renewable energy source?",
            userOption: "Solar Power",
            userOptionColor: "bg-pink-500", // Red/Pink dot
            correctOption: "Natural Gas",
            correctOptionColor: "bg-green-500", // Green dot
            points: 0
        },
        {
            id: 2,
            text: "Which of the following is NOT a renewable energy source?",
            userOption: "Solar Power",
            userOptionColor: "bg-green-500",
            correctOption: "Natural Gas",
            correctOptionColor: "bg-green-500",
            points: 1
        },
        {
            id: 3,
            text: "Which of the following is NOT a renewable energy source?",
            userOption: "Solar Power",
            userOptionColor: "bg-green-500",
            correctOption: "Natural Gas",
            correctOptionColor: "bg-green-500",
            points: 2
        }
    ];

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
            <Navbar />

            <div className="container mx-auto px-12 py-8 flex-grow">
                {/* Header with Back Button */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/test-history')}
                        className="w-10 h-10 bg-[#1A1A1A] rounded-lg flex items-center justify-center hover:bg-[#252525] transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold">Quizzes</h1>
                </div>

                {/* Quiz Content Container */}
                <div className="bg-[#111] rounded-2xl p-8 border border-white/5">
                    <h2 className="text-xl font-bold mb-8">{quizTitle}</h2>

                    {/* Questions Header */}
                    <div className="flex justify-between items-center mb-6 bg-[#0A0A0A] p-4 rounded-lg border border-white/5">
                        <span className="font-bold text-gray-200">Questions</span>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400 font-bold">Points:</span>
                            <span className="bg-[#1A1A1A] px-3 py-1 rounded text-sm font-mono border border-white/10">{totalPoints}</span>
                        </div>
                    </div>

                    {/* Questions List */}
                    <div className="space-y-6">
                        {questions.map((q, index) => (
                            <div key={q.id} className="bg-[#0A0A0A] p-6 rounded-xl border border-white/5">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-sm font-medium text-gray-400 mb-2">Question {index + 1}</h3>
                                    <span className="text-xs font-bold text-gray-400">Points: {q.points}</span>
                                </div>
                                <p className="text-md font-medium text-white mb-6">{q.text}</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* User Option */}
                                    <div>
                                        <p className="text-xs text-gray-500 mb-2 font-medium">Your Option</p>
                                        <div className="bg-[#151515] p-4 rounded-lg border border-white/5 flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full ${q.userOptionColor}`} />
                                            <span className="text-sm text-gray-300">{q.userOption}</span>
                                        </div>
                                    </div>

                                    {/* Correct Option */}
                                    <div>
                                        <p className="text-xs text-gray-500 mb-2 font-medium">Correct Option</p>
                                        <div className="bg-[#151515] p-4 rounded-lg border border-white/5 flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full ${q.correctOptionColor}`} />
                                            <span className="text-sm text-gray-300">{q.correctOption}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="flex justify-end gap-4 mt-8">
                    <button className="flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] text-gray-400 rounded-lg font-bold border border-white/10 hover:bg-[#252525] hover:text-white transition-colors">
                        <ChevronLeft size={18} /> Prev
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-[#8B5CF6] text-white rounded-lg font-bold hover:bg-[#7C3AED] transition-colors shadow-lg shadow-purple-900/20">
                        NEXT <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default QuizDetails;
