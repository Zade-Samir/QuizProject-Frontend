import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import AccountPopup from './AccountPopup';

const Navbar = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isAccountPopupOpen, setIsAccountPopupOpen] = useState(false);
    const navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
        setIsSidebarOpen(false);
    };

    return (
        <>
            <nav className="flex items-center justify-between py-6 px-12 bg-black text-white relative z-40">
                <div
                    className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setIsSidebarOpen(true)}
                >
                    <span className="text-2xl font-serif italic text-white/90">App</span>
                    <span className="text-2xl font-bold tracking-tight text-white">name</span>
                    <div className="bg-white/20 rounded-full p-1 ml-2">
                        <ChevronDown size={16} className="text-white" />
                    </div>
                </div>
                <div
                    className="bg-green-600 rounded-full h-10 w-10 flex items-center justify-center text-white font-bold text-lg cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setIsAccountPopupOpen(true)}
                >
                    A
                </div>
            </nav>

            {/* Account Popup */}
            {isAccountPopupOpen && (
                <AccountPopup onClose={() => setIsAccountPopupOpen(false)} />
            )}

            {/* Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col px-12 py-6 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between mb-12">
                        <div
                            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <span className="text-2xl font-serif italic text-white/90">App</span>
                            <span className="text-2xl font-bold tracking-tight text-white">name</span>
                            <div className="bg-white/20 rounded-full p-1 ml-2">
                                <ChevronUp size={16} className="text-white" />
                            </div>
                        </div>
                        {/* Avatar is hidden/blurred behind overlay as per design implication, or we can leave top right empty */}
                    </div>

                    <div className="flex flex-col gap-6 pl-1">
                        <Link
                            to="/library"
                            className="text-xl font-medium text-white cursor-pointer hover:text-white/80 transition-colors block"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            Learning Library
                        </Link>
                        <Link
                            to="/saved-quizzes"
                            className="text-xl font-medium text-white/90 cursor-pointer hover:text-white transition-colors block"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            Saved Quizzes
                        </Link>
                        <Link
                            to="/test-history"
                            className="text-xl font-medium text-white/90 cursor-pointer hover:text-white transition-colors block"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            Test History
                        </Link>
                        <Link
                            to="/performances"
                            className="text-xl font-medium text-white/90 cursor-pointer hover:text-white transition-colors block"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            Performances
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
