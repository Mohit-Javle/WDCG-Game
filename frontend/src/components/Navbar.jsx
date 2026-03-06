import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, LogOut, LogIn, Sparkles } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import LoginModal from './LoginModal';

const Navbar = () => {
    const { user, logout } = useAuthStore();
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-[100] px-4 md:px-6 py-3 md:py-4 flex justify-between items-center pointer-events-auto bg-[#050510]/80 backdrop-blur-md border-b border-white/5">
                <div className="flex items-center gap-2">
                    <Sparkles className="text-gold animate-pulse" size={24} />
                    <span className="font-cinzel text-xl text-white tracking-widest hidden md:block">WDCG</span>
                </div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                            <div className="flex items-center gap-2">
                                <User size={16} className="text-gold" />
                                <span className="text-xs font-cinzel text-gray-300 truncate max-w-[120px]">
                                    {user.email}
                                </span>
                            </div>
                            <button
                                onClick={logout}
                                className="text-gray-500 hover:text-red-400 transition-colors p-1"
                                title="Logout"
                            >
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsLoginModalOpen(true)}
                            className="bg-gold/10 hover:bg-gold/20 border border-gold/40 text-gold px-6 py-2 rounded-full font-cinzel text-xs uppercase tracking-widest transition-all flex items-center gap-2"
                        >
                            <LogIn size={14} />
                            Login
                        </button>
                    )}
                </div>
            </nav>

            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
            />
        </>
    );
};

export default Navbar;
