import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail,
    MapPin,
    Phone,
    Send,
    Github,
    Linkedin,
    Instagram,
    MessageSquare,
    CheckCircle,
    Clock,
    Globe,
    Loader2,
} from 'lucide-react';

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const contactInfo = [
    {
        icon: Mail,
        label: 'Email',
        value: 'r9807537@gmail.com',
        href: 'mailto:r9807537@gmail.com',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
    },
    {
        icon: Phone,
        label: 'Phone',
        value: '+91 9131780785',
        href: 'tel:+919131780785',
        color: 'text-green-400',
        bg: 'bg-green-500/10',
    },
    {
        icon: MapPin,
        label: 'Location',
        value: 'Bhopal, Madhya Pradesh, India',
        href: null,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
    },
    {
        icon: Clock,
        label: 'Timezone',
        value: 'IST (UTC +5:30)',
        href: null,
        color: 'text-yellow-400',
        bg: 'bg-yellow-500/10',
    },
];

const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/', color: 'hover:text-white hover:border-gray-500' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/', color: 'hover:text-blue-500 hover:border-blue-500/50' },
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/', color: 'hover:text-pink-500 hover:border-pink-500/50' },
    { icon: Mail, label: 'Email', href: 'mailto:r9807537@gmail.com', color: 'hover:text-red-400 hover:border-red-400/50' },
];

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Save to database via Netlify function
            await fetch('/api/save-contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
        } catch (err) {
            console.warn('API save failed (expected in local dev):', err.message);
        }

        setIsLoading(false);
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 4000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const inputClasses = (field) =>
        `w-full bg-gray-800/50 border ${focusedField === field ? 'border-blue-500/60 shadow-lg shadow-blue-500/5' : 'border-gray-700/50'
        } rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-all duration-300`;

    return (
        <div id="contact" className="w-full min-h-screen bg-gray-900 text-white pt-24 pb-20 px-4 overflow-hidden">
            {/* Ambient glow */}
            <div className="fixed top-1/2 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-screen-xl mx-auto relative z-10">
                {/* ═══ Header ═══ */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="text-center mb-16"
                >
                    <motion.span
                        variants={fadeUp}
                        className="inline-block text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3"
                    >
                        Get In Touch
                    </motion.span>
                    <motion.h1
                        variants={fadeUp}
                        className="text-4xl md:text-5xl font-bold"
                    >
                        Contact{' '}
                        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Me
                        </span>
                    </motion.h1>
                    <motion.p
                        variants={fadeUp}
                        className="text-gray-400 mt-4 max-w-xl mx-auto"
                    >
                        I'm currently pursuing my B.Tech in Computer Science and Engineering.
                        Feel free to reach out for inquiries, collaborations, or just to say hello!
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* ═══ Left — Info Cards ═══ */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={stagger}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Contact Cards */}
                        {contactInfo.map((info, i) => (
                            <motion.a
                                key={i}
                                variants={fadeUp}
                                href={info.href}
                                target={info.href?.startsWith('http') ? '_blank' : undefined}
                                rel={info.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="flex items-center gap-4 p-4 bg-gray-800/40 backdrop-blur rounded-xl border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300 group block"
                            >
                                <div className={`p-3 ${info.bg} rounded-xl`}>
                                    <info.icon className={`w-5 h-5 ${info.color}`} />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase tracking-wider">{info.label}</p>
                                    <p className="text-gray-200 font-medium group-hover:text-white transition-colors">{info.value}</p>
                                </div>
                            </motion.a>
                        ))}

                        {/* Social Links */}
                        <motion.div variants={fadeUp} className="pt-4">
                            <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-4">
                                Follow Me
                            </p>
                            <div className="flex gap-3">
                                {socialLinks.map((social, i) => (
                                    <motion.a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`p-3 bg-gray-800/60 border border-gray-700/50 rounded-xl text-gray-400 transition-all duration-300 ${social.color}`}
                                        aria-label={social.label}
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Availability */}
                        <motion.div
                            variants={fadeUp}
                            className="p-4 bg-green-500/5 border border-green-500/20 rounded-xl"
                        >
                            <div className="flex items-center gap-2 text-green-400 mb-1">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                <span className="text-sm font-semibold">Available for opportunities</span>
                            </div>
                            <p className="text-gray-400 text-sm">
                                Currently looking for internships and freelance projects.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* ═══ Right — Contact Form ═══ */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={stagger}
                        className="lg:col-span-3"
                    >
                        <motion.div
                            variants={fadeUp}
                            className="p-6 md:p-8 bg-gray-800/30 backdrop-blur border border-gray-700/50 rounded-2xl"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-blue-500/10 rounded-lg">
                                    <MessageSquare className="w-5 h-5 text-blue-400" />
                                </div>
                                <h3 className="text-xl font-semibold">Send a Message</h3>
                            </div>

                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="flex flex-col items-center justify-center py-16 text-center"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', stiffness: 200 }}
                                        >
                                            <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                                        </motion.div>
                                        <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
                                        <p className="text-gray-400">Thank you for reaching out. I'll get back to you soon!</p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-5"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="text-gray-400 text-sm mb-2 block">Your Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField('name')}
                                                    onBlur={() => setFocusedField(null)}
                                                    placeholder="John Doe"
                                                    className={inputClasses('name')}
                                                    required
                                                    id="contact-name-input"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-gray-400 text-sm mb-2 block">Your Email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField(null)}
                                                    placeholder="john@example.com"
                                                    className={inputClasses('email')}
                                                    required
                                                    id="contact-email-input"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-gray-400 text-sm mb-2 block">Subject</label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                onFocus={() => setFocusedField('subject')}
                                                onBlur={() => setFocusedField(null)}
                                                placeholder="What's this about?"
                                                className={inputClasses('subject')}
                                                required
                                                id="contact-subject-input"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-gray-400 text-sm mb-2 block">Message</label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                onFocus={() => setFocusedField('message')}
                                                onBlur={() => setFocusedField(null)}
                                                placeholder="Tell me about your project or idea..."
                                                rows={5}
                                                className={`${inputClasses('message')} resize-none`}
                                                required
                                                id="contact-message-input"
                                            />
                                        </div>

                                        <motion.button
                                            type="submit"
                                            disabled={isLoading}
                                            whileHover={{ scale: isLoading ? 1 : 1.02 }}
                                            whileTap={{ scale: isLoading ? 1 : 0.98 }}
                                            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl font-semibold text-white text-lg transition-all flex items-center justify-center gap-3 group shadow-lg shadow-blue-600/25 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                                            id="contact-submit-btn"
                                        >
                                            {isLoading ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                </div>

                {/* ═══ Footer ═══ */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm"
                >
                    <p>&copy; {new Date().getFullYear()} Raam Bhandarkar. All rights reserved.</p>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;