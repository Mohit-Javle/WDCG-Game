import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, UserPlus, LogIn } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const LoginModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, register, error, isLoading } = useAuthStore();

    const handleSubmit = async (e) => {
        e.preventDefault();
        let success;
        if (isLogin) {
            success = await login(email, password);
        } else {
            success = await register(email, password);
        }
        if (success) onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                <motion.div
                    className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                />

                <motion.div
                    className="relative w-full max-w-md bg-secondary-dark rounded-2xl border border-white/10 p-8 shadow-2xl z-10"
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                >
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>

                    <h2 className="font-cinzel text-3xl text-gold mb-8 text-center uppercase tracking-widest">
                        {isLogin ? 'Enter The Realm' : 'Claim Your Legacy'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-cinzel text-gray-500 uppercase tracking-widest">Email Essence</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-gold/50 transition-all"
                                    placeholder="your@essence.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-cinzel text-gray-500 uppercase tracking-widest">Password Key</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-gold/50 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="text-red-500 text-sm text-center font-inter animate-shake">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-purple-900 to-black border border-gold/40 py-4 rounded-lg font-cinzel text-white uppercase tracking-widest hover:border-gold/80 transition-all disabled:opacity-50"
                        >
                            {isLoading ? 'Channelling...' : isLogin ? 'Login' : 'Register'}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-500 text-sm font-inter">
                            {isLogin ? "No legacy yet?" : "Already a legend?"}{' '}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-gold hover:text-yellow-400 transition-colors uppercase text-xs font-bold tracking-widest ml-2"
                            >
                                {isLogin ? 'Join Us' : 'Login'}
                            </button>
                        </p>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default LoginModal;
