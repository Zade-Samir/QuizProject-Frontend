import React from 'react';
import { ArrowRight } from 'lucide-react';

const CategoryCard = ({ icon: Icon, title, description, color, textColor = 'text-black' }) => {
    return (
        <div className={`p-6 rounded-xl flex flex-col justify-between h-40 ${color} transition-transform hover:-translate-y-1 duration-200`}>
            <div className="flex gap-4">
                <div className="bg-black/80 p-2 rounded-lg h-10 w-10 flex items-center justify-center shrink-0">
                    <Icon className="text-white" size={20} />
                </div>
                <div>
                    <h3 className={`font-bold text-lg leading-tight mb-1 ${textColor}`}>{title}</h3>
                    <p className={`${textColor} opacity-70 text-xs leading-relaxed`}>{description}</p>
                </div>
            </div>
            <button className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wide mt-auto ${textColor} hover:underline`}>
                Explore Quizzes
                <ArrowRight size={14} />
            </button>
        </div>
    );
};

export default CategoryCard;
