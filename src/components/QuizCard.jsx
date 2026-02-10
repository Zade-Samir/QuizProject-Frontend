import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const QuizCard = ({ title, subtitle, color, buttonColor = 'black' }) => {
    return (
        <div className={`p-6 rounded-2xl flex flex-col justify-between h-64 w-full ${color} transition-transform hover:scale-105 duration-200`}>
            <div>
                <h2 className="text-4xl font-light text-black mb-2">{title}</h2>
                <p className="text-black/70 text-sm font-medium">{subtitle}</p>
            </div>
            <button className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider w-fit ${buttonColor === 'black' ? 'bg-black text-white' : 'bg-white text-black'}`}>
                Launch Quiz
                <ArrowUpRight size={16} />
            </button>
        </div>
    );
};

export default QuizCard;
