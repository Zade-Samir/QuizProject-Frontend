import React from 'react';

const TestimonialCard = ({ name, feedback, avatar, color }) => {
    return (
        <div className={`p-6 rounded-xl flex gap-4 h-full items-center ${color}`}>
            <div className="bg-black rounded-full h-16 w-16 flex items-center justify-center shrink-0 border-4 border-white/20">
                {/* Placeholder for avatar based on design icons */}
                <div className="text-white text-2xl">
                    {avatar}
                </div>
            </div>
            <div>
                <h4 className="font-bold text-black text-lg mb-1">{name}</h4>
                <p className="text-black/70 text-xs leading-relaxed">"{feedback}"</p>
            </div>
        </div>
    );
};

export default TestimonialCard;
