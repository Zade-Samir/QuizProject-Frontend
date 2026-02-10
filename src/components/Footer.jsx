import React from 'react';
import { Mail, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white/60 py-16 px-12 text-sm border-t border-white/10">
            <div className="grid grid-cols-4 gap-12 mb-16">
                <div>
                    <div className="flex items-center gap-1 mb-4">
                        <span className="text-xl font-serif italic text-white/90">App</span>
                        <span className="text-xl font-bold text-white">Name</span>
                    </div>
                    <p className="mb-6 leading-relaxed">
                        The ultimate quiz platform for students and teachers. Learn, compete, and earn rewards.
                    </p>
                    <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors px-6 py-3 rounded-full text-white font-medium w-fit">
                        <div className="bg-white rounded-full p-1">
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                        </div>
                        Sign in with Google
                    </button>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">For Teachers</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Culture</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Contacts us</h4>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-purple-500" />
                            <span>contact@company.com</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-purple-500" />
                            <span>(414) 687 - 5892</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="flex justify-between items-center text-xs pt-8 border-t border-white/10">
                <p>Copyright © 2026 QuizName</p>
                <div className="flex gap-4">
                    <span>All Rights Reserved</span>
                    <a href="#" className="text-purple-400 hover:text-purple-300">Terms and Conditions</a>
                    <span>|</span>
                    <a href="#" className="text-purple-400 hover:text-purple-300">Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
