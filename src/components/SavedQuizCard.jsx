import React from 'react';
import { ArrowRight } from 'lucide-react';

const SavedQuizCard = ({ icon: Icon, title, description, color }) => {
    return (
        <div className="relative mt-8 group cursor-pointer">
            {/* Floating Icon */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1A1A1A] rounded-full p-4 z-10 border-4 border-black group-hover:scale-110 transition-transform duration-300">
                <Icon className="text-white" size={28} strokeWidth={1.5} />
            </div>

            {/* Card Content */}
            <div className={`${color} rounded-2xl pt-12 pb-6 px-6 h-64 flex flex-col items-center justify-between text-center transition-transform duration-300 hover:-translate-y-2`}>
                <div className="mt-4">
                    <h3 className="text-black font-extrabold text-xl mb-3 leading-tight tracking-tight">
                        {title}
                    </h3>
                    <p className="text-black/70 text-xs font-medium leading-relaxed px-2">
                        {description}
                    </p>
                </div>

                <div className="flex items-center gap-2 text-[#C2185B] font-bold text-sm tracking-wide uppercase group-hover:gap-3 transition-all">
                    Explore Quizzes <ArrowRight size={16} />
                </div>
            </div>
        </div>
    );
};

export default SavedQuizCard;
