import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import QuizCard from '../components/QuizCard';
import CategoryCard from '../components/CategoryCard';
import TestimonialCard from '../components/TestimonialCard';
import {
    Atom,
    Calculator,
    FlaskConical,
    Dna,
    Newspaper,
    Globe,
    Cat,
    Dog,
    Rabbit,
    Bird,
    Rat
} from 'lucide-react';

const StudentDashboard = () => {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white pb-10">
            <Navbar />

            {/* Hero Section */}
            <section className="px-12 pt-12 pb-20">
                <p className="text-white/60 mb-2 font-medium">Smarter Quizzes for Smarter Decisions.</p>
                <h1 className="text-6xl font-light mb-16 text-white leading-tight">
                    Grow <span className="font-serif italic text-white">smarter.</span>
                </h1>

                <div className="grid grid-cols-4 gap-6">
                    <QuizCard
                        title="Java"
                        subtitle="Object-oriented language"
                        color="bg-[#F4D03F]"
                    />
                    <QuizCard
                        title="React"
                        subtitle="UI component library"
                        color="bg-[#AED6F1]"
                    />
                    <QuizCard
                        title="Spring"
                        subtitle="Java backend framework"
                        color="bg-[#9CA3F8]"
                    />
                    <QuizCard
                        title="Security"
                        subtitle="Access & protection"
                        color="bg-[#F5B7B1]"
                    />
                </div>
            </section>

            {/* Access Code Section */}
            <div className="mx-12 mb-24 relative overflow-hidden rounded-2xl">
                <div className="bg-gradient-to-r from-[#FDF2F8] via-[#E8DAEF] to-[#D6EAF8] py-16 px-12 flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-black mb-2">Here to take a test?</h2>
                        <p className="text-black/60 text-sm font-medium">No Login, No Problem. We Trust You... Kinda. Enter your access code and start.</p>
                    </div>
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Enter the access code"
                            className="bg-white px-6 py-3 rounded-lg w-80 text-black outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-black/5 shadow-sm"
                            disabled
                        />
                        <button className="bg-[#1A3C40] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#142e31] transition-colors shadow-lg">
                            Start your test
                        </button>
                    </div>
                </div>
            </div>

            {/* Categories Section */}
            <section className="px-12 mb-24 relative">
                <div className="flex justify-center mb-8">
                    <span className="bg-[#222] text-white/80 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 shadow-inner">
                        Categories
                    </span>
                </div>

                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-2">Explore <span className="text-[#C084FC]">Quiz Categories</span></h2>
                    <p className="text-white/50 text-[10px] font-bold tracking-widest uppercase">Pick a Quiz ... if You Dare</p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                    <CategoryCard
                        title="Science & Tech"
                        description="Test your knowledge in science & tech with our challenging quizzes"
                        color="bg-[#F9E79F]"
                        icon={Atom}
                        textColor="text-black"
                    />
                    <CategoryCard
                        title="Mathematics"
                        description="Test your knowledge in mathematics with our challenging quizzes"
                        color="bg-[#AED6F1]"
                        icon={Calculator}
                        textColor="text-black"
                    />
                    <CategoryCard
                        title="Chemistry"
                        description="Test your knowledge in chemistry with our challenging quizzes"
                        color="bg-[#9CA3F8]"
                        icon={FlaskConical}
                        textColor="text-black"
                    />
                    <CategoryCard
                        title="Biology"
                        description="Test your knowledge in biology with our challenging quizzes"
                        color="bg-[#F5B7B1]"
                        icon={Dna}
                        textColor="text-black"
                    />
                    <CategoryCard
                        title="Current Affairs"
                        description="Test your knowledge in current affairs with our challenging quizzes"
                        color="bg-[#48C9B0]"
                        icon={Newspaper}
                        textColor="text-black"
                    />
                    <CategoryCard
                        title="General Knowledge"
                        description="Test your knowledge in general knowledge with our challenging quizzes"
                        color="bg-[#D7BDE2]"
                        icon={Globe}
                        textColor="text-black"
                    />
                </div>
            </section>

            {/* Feedback Section */}
            <section className="px-12 mb-24 relative">
                <div className="flex justify-center mb-8">
                    <span className="bg-[#222] text-white/80 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 shadow-inner">
                        Features
                    </span>
                </div>
                <h2 className="text-4xl font-bold text-center mb-4">Feedback</h2>
                <p className="text-center text-white/50 text-sm mb-16 font-medium">Drop Your Feedback — We Promise Not to Cry (Much)</p>

                <div className="grid grid-cols-3 gap-6">
                    <TestimonialCard
                        name="Riya Sharma"
                        feedback="Super fun quizzes! I love that I could start instantly without any login. Perfect for short study breaks!!"
                        color="bg-[#F4D03F]"
                        avatar={<Cat size={32} className="text-white" />}
                    />
                    <TestimonialCard
                        name="Arjun Mehta"
                        feedback="Great variety of quiz categories! Some questions really made me think. Smooth and clean experience."
                        color="bg-[#AED6F1]"
                        avatar={<Dog size={32} className="text-white" />}
                    />
                    <TestimonialCard
                        name="Sofia Fernandes"
                        feedback="I'm addicted already! The interface is simple, fast, and the quizzes are actually entertaining."
                        color="bg-[#9CA3F8]"
                        avatar={<Rabbit size={32} className="text-white" />}
                    />
                    <TestimonialCard
                        name="Karan Patel"
                        feedback="Loved the humor and the whole quiz vibe. Also appreciate the no-registration feature—so convenient!"
                        color="bg-[#F5B7B1]"
                        avatar={<Cat size={32} className="text-white" />}
                    />
                    <TestimonialCard
                        name="Neha Verma"
                        feedback="Nice mix of easy and challenging questions. Keeps me coming back every day!"
                        color="bg-[#48C9B0]"
                        avatar={<Bird size={32} className="text-white" />}
                    />
                    <TestimonialCard
                        name="Jay Thakur"
                        feedback="Great time-pass! Random questions each time make it fun and unpredictable. Highly recommended!"
                        color="bg-[#D7BDE2]"
                        avatar={<Rat size={32} className="text-white" />}
                    />
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default StudentDashboard;
