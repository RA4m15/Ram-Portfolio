import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, ArrowRight, Sparkles, Code2, Zap, Loader2 } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [focusedField, setFocusedField] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (trimmedName.length < 2) {
            setError('Name must be at least 2 characters');
            return;
        }
        if (!trimmedEmail || !trimmedEmail.includes('@')) {
            setError('Please enter a valid email address');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            // Save to database via Netlify function
            const response = await fetch('/api/save-user', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: trimmedName, email: trimmedEmail }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Something went wrong');
            }
        } catch (err) {
            // If API fails (e.g. running locally without Netlify), still allow login
            console.warn('API save failed (expected in local dev):', err.message);
        }

        // Save to localStorage and proceed regardless of API success
        localStorage.setItem('portfolio_user', trimmedName);
        localStorage.setItem('portfolio_email', trimmedEmail);
        setIsLoading(false);
        onLogin(trimmedName);
    };

    // Floating particles
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
    }));

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center relative overflow-hidden px-4">
            {/* Animated background particles */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-blue-500/20"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        opacity: [0, 0.6, 0],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Ambient glow orbs */}
            <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

            {/* Login Card */}
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="bg-gray-900/70 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/40">
                    {/* Logo */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                        className="flex justify-center mb-8"
                    >
                        <div className="relative">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 rotate-3">
                                <Code2 className="w-10 h-10 text-white" />
                            </div>
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                className="absolute -top-2 -right-2"
                            >
                                <Sparkles className="w-6 h-6 text-yellow-400" />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-center mb-8"
                    >
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome</h1>
                        <p className="text-gray-400">
                            Enter your details to explore{' '}
                            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-medium">
                                Raam's Portfolio
                            </span>
                        </p>
                    </motion.div>

                    {/* Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        onSubmit={handleSubmit}
                        className="space-y-4"
                    >
                        {/* Name Field */}
                        <div>
                            <label className="text-gray-500 text-xs uppercase tracking-wider mb-1.5 block ml-1">
                                Your Name
                            </label>
                            <div
                                className={`relative flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-300 ${focusedField === 'name'
                                        ? 'border-blue-500/60 bg-gray-800/60 shadow-lg shadow-blue-500/10'
                                        : 'border-gray-700/50 bg-gray-800/40'
                                    }`}
                            >
                                <User
                                    className={`w-5 h-5 transition-colors duration-300 shrink-0 ${focusedField === 'name' ? 'text-blue-400' : 'text-gray-500'
                                        }`}
                                />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        setError('');
                                    }}
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder="What's your name?"
                                    className="flex-1 bg-transparent text-white text-lg placeholder-gray-500 outline-none"
                                    autoFocus
                                    id="login-name-input"
                                />
                                <AnimatePresence>
                                    {name.trim().length >= 2 && (
                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                            <Zap className="w-5 h-5 text-green-400" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Email Field */}
                        <div>
                            <label className="text-gray-500 text-xs uppercase tracking-wider mb-1.5 block ml-1">
                                Your Email
                            </label>
                            <div
                                className={`relative flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-300 ${focusedField === 'email'
                                        ? 'border-purple-500/60 bg-gray-800/60 shadow-lg shadow-purple-500/10'
                                        : 'border-gray-700/50 bg-gray-800/40'
                                    }`}
                            >
                                <Mail
                                    className={`w-5 h-5 transition-colors duration-300 shrink-0 ${focusedField === 'email' ? 'text-purple-400' : 'text-gray-500'
                                        }`}
                                />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setError('');
                                    }}
                                    onFocus={() => setFocusedField('email')}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder="your.email@example.com"
                                    className="flex-1 bg-transparent text-white text-lg placeholder-gray-500 outline-none"
                                    id="login-email-input"
                                />
                                <AnimatePresence>
                                    {email.includes('@') && email.includes('.') && (
                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                            <Zap className="w-5 h-5 text-green-400" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Error message */}
                        <AnimatePresence>
                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="text-red-400 text-sm ml-1"
                                >
                                    {error}
                                </motion.p>
                            )}
                        </AnimatePresence>

                        {/* Submit button */}
                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={{ scale: isLoading ? 1 : 1.02 }}
                            whileTap={{ scale: isLoading ? 1 : 0.98 }}
                            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl font-semibold text-white text-lg transition-all flex items-center justify-center gap-3 group shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-6"
                            id="login-submit-btn"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Entering...
                                </>
                            ) : (
                                <>
                                    Enter Portfolio
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </motion.form>

                    {/* Footer hint */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-center text-gray-600 text-sm mt-6"
                    >
                        No password required — just your name & email ✨
                    </motion.p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
