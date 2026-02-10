import React from 'react';
import { X, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AccountPopup = ({ onClose }) => {
    const navigate = useNavigate();

    // Mock User Data
    const user = {
        name: "Anurag Kavatlawar",
        email: "abc.xyz@gmail.com",
        initial: "A"
    };

    const handleNavigation = (path) => {
        navigate(path);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-end p-4 sm:p-8">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Popup Content */}
            <div className="relative w-full max-w-[400px] bg-[#1E1E1E] rounded-3xl shadow-2xl flex flex-col p-8 animate-slide-in border border-white/10 mt-16 mr-4">
                {/* Close Button - Top Right Absolute */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 bg-transparent border-2 border-white/20 rounded-lg hover:bg-white/10 text-white transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Header - App Name */}
                <div className="flex items-center justify-center gap-1 mb-10 mt-2">
                    <span className="text-3xl font-serif italic text-white font-light">App</span>
                    <span className="text-3xl font-light tracking-tight text-white/90 font-sans">.name</span>
                </div>

                {/* User Info */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-full bg-[#3d5a2b] flex items-center justify-center text-white text-2xl font-normal border border-[#547a3b]">
                        {user.initial}
                    </div>
                    <div>
                        <h2 className="text-white text-lg font-medium leading-tight">{user.name}</h2>
                        <p className="text-gray-400 text-xs">{user.email}</p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-4 mb-8">
                    <button
                        onClick={() => handleNavigation('/saved-quizzes')}
                        className="w-full py-3.5 bg-[#333333] hover:bg-[#444] rounded-full text-white font-medium flex items-center justify-center gap-2 transition-colors border border-white/5"
                    >
                        <BookOpen size={18} />
                        My library
                    </button>

                    <button
                        onClick={() => { }} // Placeholder for Account Settings
                        className="w-full py-3.5 bg-transparent border border-white/20 hover:border-white rounded-full text-white font-medium transition-colors"
                    >
                        Manage Account
                    </button>

                    <button
                        onClick={() => handleNavigation('/')}
                        className="w-full py-3.5 bg-transparent border border-white/20 hover:border-white rounded-full text-white font-medium transition-colors"
                    >
                        Sign out
                    </button>
                </div>

                {/* Footer */}
                <div className="mt-auto text-center border-t border-white/5 pt-6">
                    <div className="flex items-center justify-center gap-2 text-gray-500 text-[10px] mb-3">
                        <span className="hover:text-gray-300 cursor-pointer">Privacy</span>
                        <span>•</span>
                        <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
                        <span>•</span>
                        <span className="hover:text-gray-300 cursor-pointer">Licenses</span>
                    </div>

                    <div className="text-gray-600 text-[10px] font-mono leading-relaxed">
                        <p>Commit v-release-candidate-01-08-26-ca5dd5527</p>
                        <p>260112170819 | 12/01/2026, 22:47:15</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPopup;
