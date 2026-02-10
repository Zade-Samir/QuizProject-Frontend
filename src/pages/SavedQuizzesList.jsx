import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SavedQuizCard from '../components/SavedQuizCard';
import {
    Atom,
    Calculator,
    FlaskConical,
    Dna,
    Newspaper,
    Globe,
    ArrowRight
} from 'lucide-react';

const SavedQuizzesList = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
            <Navbar />

            <div className="px-12 pt-8 pb-20 container mx-auto flex-grow h-full">
                <h1 className="text-5xl font-bold mb-16 text-white text-center">Saved Quizzes</h1>

                {/* Grid of SavedQuizCard */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 mb-16 items-start">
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

                {/* Next Button */}
                <div className="flex justify-end mt-auto">
                    <button className="bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-bold py-3 px-10 rounded-full transition-colors text-lg flex items-center gap-2 shadow-lg shadow-purple-900/20">
                        Next <ArrowRight size={18} />
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default SavedQuizzesList;
