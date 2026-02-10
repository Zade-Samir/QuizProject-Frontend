import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LibraryHero from '../assets/Mask group.svg';

const LibraryLanding = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
            <Navbar />

            <div className="flex-grow flex items-center justify-center relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 via-black to-black z-0 pointer-events-none" />

                <div className="container mx-auto px-12 z-10 grid grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <h1 className="text-6xl font-bold mb-6 leading-tight">
                            Learning <br /> Library
                        </h1>
                        <p className="text-white/60 text-lg mb-8 leading-relaxed max-w-md">
                            Welcome to the Student Library — the only place where your quizzes quietly wait for their next rematch.<br />
                            Take quizzes, check your scores, and revisit your saved ones like a detective reviewing old cases.<br />
                            Study optional. Winning recommended. 😉
                        </p>
                        <button
                            onClick={() => navigate('/library/list')}
                            className="bg-[#1A9F56] hover:bg-[#168a4b] text-white font-bold py-3 px-8 rounded-full transition-colors text-lg"
                        >
                            Check
                        </button>
                    </div>

                    {/* Right Content - Bookshelf Illustration */}
                    <div className="relative flex justify-center items-center">
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            {/* Decorative background glow */}
                            <div className="absolute right-0 top-10 w-3/4 h-64 bg-gradient-to-l from-purple-900/40 to-transparent rounded-l-full blur-3xl" />

                            {/* Image */}
                            <img
                                src={LibraryHero}
                                alt="Learning Library Bookshelf"
                                className="relative z-10 w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 ease-in-out"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default LibraryLanding;
