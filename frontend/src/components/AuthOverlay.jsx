import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Sparkles, Wand2, ShieldCheck, ArrowRight } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const AuthOverlay = ({ onAuthSuccess }) => {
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
        if (success) onAuthSuccess();
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#050510]">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full hero-gradient pointer-events-none" />
                <motion.div
                    animate={{
                        opacity: [0.3, 0.5, 0.3],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/20 blur-[150px] rounded-full"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 w-full max-w-lg"
            >
                <div className="glass-premium-accent p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">

                    <div className="flex flex-col items-center mb-10 text-center">
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 5, repeat: Infinity }}
                            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold/20 to-purple-900/40 flex items-center justify-center border border-gold/20 mb-6"
                        >
                            {isLogin ? <ShieldCheck className="text-gold w-10 h-10" /> : <Wand2 className="text-gold w-10 h-10" />}
                        </motion.div>

                        <h2 className="font-cinzel text-4xl text-white mb-2 tracking-widest uppercase">
                            {isLogin ? 'Welcome Back' : 'Create Legacy'}
                        </h2>
                        <p className="font-inter text-gray-400 text-sm tracking-widest uppercase opacity-60">
                            {isLogin ? 'Sign in to continue your journey' : 'Enter the realm of legends'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-cinzel text-gold/60 uppercase tracking-[0.3em] ml-2">Identify Thyself</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-gold/40 focus:bg-black/60 transition-all text-lg font-light placeholder:text-gray-700"
                                    placeholder="Enter your email essence..."
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-cinzel text-gold/60 uppercase tracking-[0.3em] ml-2">The Secret Key</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-gold/40 focus:bg-black/60 transition-all text-lg font-light placeholder:text-gray-700"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-red-950/30 border border-red-900/50 p-4 rounded-xl text-red-400 text-sm text-center font-inter"
                            >
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full overflow-hidden rounded-2xl font-cinzel text-xl font-bold tracking-[0.3em] text-white py-5 transition-all"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-800 to-indigo-900 group-hover:from-purple-700 group-hover:to-indigo-800 transition-all duration-500" />

                            <span className="relative z-10 flex items-center justify-center gap-4">
                                {isLoading ? 'Channeling...' : isLogin ? 'Sign In' : 'Join Realm'}
                                {!isLoading && <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />}
                            </span>
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-white/5 text-center">
                        <p className="text-gray-500 text-sm font-inter">
                            {isLogin ? "New to these lands?" : "Already found your path?"}{' '}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-gold hover:text-gold-light transition-colors uppercase text-xs font-bold tracking-[0.2em] ml-3"
                            >
                                {isLogin ? 'Create Account' : 'Return to Login'}
                            </button>
                        </p>
                    </div>
                </div>

                <div className="mt-8 text-center flex items-center justify-center gap-2 text-gray-700 font-cinzel text-[10px] tracking-[0.4em] uppercase opacity-50">
                    <Sparkles size={12} />
                    Secured by Ancient Magic
                    <Sparkles size={12} />
                </div>
            </motion.div>
        </div>
    );
};

export default AuthOverlay;
