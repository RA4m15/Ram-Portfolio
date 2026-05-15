import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    Download,
    Code2,
    Database,
    Github,
    Linkedin,
    Mail,
    Globe,
    Layout,
    Server,
    Smartphone,
    Cpu,
    ChevronDown,
    ExternalLink,
    Briefcase,
    GraduationCap,
    Calendar,
} from 'lucide-react';
import { Link } from 'react-router-dom';

// ─── Typing Animation Hook ───────────────────────────────────────────
const useTypingEffect = (words, typingSpeed = 100, deletingSpeed = 60, pauseTime = 2000) => {
    const [displayText, setDisplayText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];
        let timeout;

        if (!isDeleting && displayText === currentWord) {
            timeout = setTimeout(() => setIsDeleting(true), pauseTime);
        } else if (isDeleting && displayText === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
        } else {
            timeout = setTimeout(
                () => {
                    setDisplayText(
                        isDeleting
                            ? currentWord.substring(0, displayText.length - 1)
                            : currentWord.substring(0, displayText.length + 1)
                    );
                },
                isDeleting ? deletingSpeed : typingSpeed
            );
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

    return displayText;
};

// ─── Animated Counter ─────────────────────────────────────────────────
const AnimatedCounter = ({ target, duration = 2, suffix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const increment = target / (duration * 60);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [target, duration]);

    return (
        <span>
            {count}
            {suffix}
        </span>
    );
};

// ─── Data ─────────────────────────────────────────────────────────────
const roles = ['Full Stack Developer', 'IoT Enthusiast', 'ML Explorer', 'C++ Programmer'];

const stats = [
    { label: 'Projects', value: 10, suffix: '+' },
    { label: 'Technologies', value: 8, suffix: '+' },
    { label: 'Certifications', value: 3, suffix: '' },
    { label: 'Years Learning', value: 2, suffix: '+' },
];

const services = [
    {
        icon: Layout,
        title: 'Frontend Development',
        description: 'Building responsive and dynamic UIs using React, Tailwind CSS, and modern JavaScript.',
        color: 'text-blue-400',
        borderColor: 'hover:border-blue-500/50',
        bgGlow: 'group-hover:bg-blue-500/5',
    },
    {
        icon: Server,
        title: 'Backend Development',
        description: 'Designing RESTful APIs and server-side logic with Node.js, Express, and SQL databases.',
        color: 'text-green-400',
        borderColor: 'hover:border-green-500/50',
        bgGlow: 'group-hover:bg-green-500/5',
    },
    {
        icon: Cpu,
        title: 'IoT & Embedded',
        description: 'Working with sensors, microcontrollers (Arduino, ESP32), and real-time data pipelines.',
        color: 'text-yellow-400',
        borderColor: 'hover:border-yellow-500/50',
        bgGlow: 'group-hover:bg-yellow-500/5',
    },
    {
        icon: Smartphone,
        title: 'AI & Machine Learning',
        description: 'Exploring deep learning, NLP, and computer vision with Python, TensorFlow & scikit-learn.',
        color: 'text-purple-400',
        borderColor: 'hover:border-purple-500/50',
        bgGlow: 'group-hover:bg-purple-500/5',
    },
];

const socialLinks = [
    { icon: Github, href: 'https://github.com/', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:r9807537@gmail.com', label: 'Email' },
];

const timeline = [
    {
        year: '2024 – Present',
        title: 'B.Tech in Computer Science & Engineering',
        subtitle: 'UIT-RGPV, Bhopal',
        icon: GraduationCap,
        description: 'Studying core CS fundamentals, data structures, algorithms, and hands-on project work.',
    },
    {
        year: '2023',
        title: 'Cisco Certifications',
        subtitle: 'C++ Essentials 1 & 2, Modern AI',
        icon: Briefcase,
        description: 'Completed industry-recognized certifications validating C++ proficiency and AI fundamentals.',
    },
    {
        year: '2022',
        title: 'Started Coding Journey',
        subtitle: 'Self-taught & School Projects',
        icon: Code2,
        description: 'Began learning Python and C++, built first automation scripts and small-scale projects.',
    },
];

// ─── Stagger Container ───────────────────────────────────────────────
const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// ─── Component ────────────────────────────────────────────────────────
const MidContents = () => {
    const typedRole = useTypingEffect(roles, 90, 50, 1800);

    return (
        <div className="w-full bg-gray-900 text-white overflow-hidden">
            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
                {/* Background ambient glow */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-screen-xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 relative z-10">
                    {/* Text Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center md:text-left space-y-6"
                    >
                        <div className="inline-block px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-400 font-medium text-sm mb-4">
                            🚀 Open to Internships & Collaborations
                        </div>

                        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                            Hi, I'm{' '}
                            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                Raam Bhandarkar
                            </span>
                        </h2>

                        {/* Typing Effect */}
                        <div className="h-10 flex items-center justify-center md:justify-start">
                            <span className="text-2xl md:text-3xl font-semibold text-gray-300">
                                {'> '}
                                <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                                    {typedRole}
                                </span>
                                <span className="animate-pulse text-blue-400 ml-0.5">|</span>
                            </span>
                        </div>

                        <p className="text-lg text-gray-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
                            A passionate B.Tech CSE student crafting seamless web experiences with modern
                            technologies. I love turning complex problems into elegant, user-friendly solutions.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                            <a href="#contact">
                                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all flex items-center gap-2 group shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 cursor-pointer">
                                    Contact Me{' '}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            <a
                                href="/Raam_Bhandarkar_CV.png"
                                download="Raam_Bhandarkar_CV.png"
                                className="px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg font-semibold transition-all flex items-center gap-2"
                            >
                                Download CV <Download className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex justify-center md:justify-start gap-4 pt-2">
                            {socialLinks.map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.15, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-3 bg-gray-800/60 hover:bg-gray-700/80 border border-gray-700 rounded-xl text-gray-400 hover:text-white transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>

                        {/* Tech Stack */}
                        <div className="pt-8">
                            <p className="text-gray-400 text-sm mb-4 font-semibold uppercase tracking-wider">
                                Tech Stack
                            </p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                {['ReactJS', 'Tailwind', 'Node.js', 'Express', 'C++', 'Python', 'MySQL', 'Arduino'].map(
                                    (skill, index) => (
                                        <motion.span
                                            key={index}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-300 text-sm hover:border-blue-400 hover:text-blue-400 transition-colors cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    )
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 flex justify-center relative"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gray-800 shadow-2xl">
                                <img
                                    src="/image.png"
                                    alt="Raam Bhandarkar"
                                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                                />
                            </div>

                            {/* Floating Badges */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                                className="absolute -top-4 -right-4 bg-gray-800 p-3 rounded-xl border border-gray-700 shadow-xl"
                            >
                                <Code2 className="w-6 h-6 text-blue-400" />
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                                className="absolute bottom-4 -left-4 bg-gray-800 p-3 rounded-xl border border-gray-700 shadow-xl"
                            >
                                <Database className="w-6 h-6 text-green-400" />
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, -12, 0] }}
                                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                                className="absolute -top-2 -left-2 bg-gray-800 p-3 rounded-xl border border-gray-700 shadow-xl"
                            >
                                <span className="font-bold text-yellow-400 text-sm">Py</span>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 12, 0] }}
                                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1.5 }}
                                className="absolute bottom-10 -right-8 bg-gray-800 p-3 rounded-xl border border-gray-700 shadow-xl"
                            >
                                <span className="font-bold text-blue-500 text-sm">C++</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <ChevronDown className="w-6 h-6 text-gray-500" />
                </motion.div>
            </section>

            {/* ═══════════════ STATS SECTION ═══════════════ */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
                className="py-16 px-4 border-y border-gray-800"
            >
                <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-gray-400 mt-2 text-sm uppercase tracking-wider">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* ═══════════════ WHAT I DO SECTION ═══════════════ */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
                className="py-20 px-4"
            >
                <div className="max-w-screen-xl mx-auto">
                    <motion.div variants={fadeUp} className="text-center mb-14">
                        <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
                            My Specialties
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mt-3">
                            What I{' '}
                            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                Do
                            </span>
                        </h3>
                        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                            I enjoy working across the full technology stack — from pixel-perfect frontends to
                            robust backends, and even hardware-level tinkering with IoT devices.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ y: -8 }}
                                className={`group relative p-6 bg-gray-800 border border-gray-600 rounded-2xl transition-all duration-300 ${service.borderColor}`}
                            >
                                <div className={`absolute inset-0 rounded-2xl transition-colors duration-300 ${service.bgGlow}`} />
                                <div className="relative z-10">
                                    <div className={`w-12 h-12 rounded-xl bg-gray-700 flex items-center justify-center mb-5 ${service.color}`}>
                                        <service.icon className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-lg font-semibold mb-2 text-white">{service.title}</h4>
                                    <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ═══════════════ JOURNEY / TIMELINE SECTION ═══════════════ */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
                className="py-20 px-4 border-t border-gray-800"
            >
                <div className="max-w-screen-xl mx-auto">
                    <motion.div variants={fadeUp} className="text-center mb-14">
                        <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">
                            My Journey
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mt-3">
                            Experience &{' '}
                            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                                Education
                            </span>
                        </h3>
                    </motion.div>

                    <div className="relative max-w-3xl mx-auto">
                        {/* Timeline Line */}
                        <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 opacity-60" />

                        {timeline.map((item, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                            >
                                {/* Dot */}
                                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-900 z-10" />

                                {/* Card */}
                                <div className={`ml-14 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                    <div className="p-5 bg-gray-800 rounded-xl border border-gray-600 hover:border-purple-400 transition-colors">
                                        <div className="flex items-center gap-2 text-purple-400 text-sm font-medium mb-2">
                                            <Calendar className="w-4 h-4" />
                                            {item.year}
                                        </div>
                                        <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                                        <p className="text-blue-400 text-sm mb-2">{item.subtitle}</p>
                                        <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ═══════════════ CALL-TO-ACTION BANNER ═══════════════ */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="py-20 px-4"
            >
                <div className="max-w-screen-lg mx-auto text-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-gray-600 rounded-2xl p-12">
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                        Let's Build Something{' '}
                        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Amazing
                        </span>{' '}
                        Together
                    </h3>
                    <p className="text-gray-400 max-w-xl mx-auto mb-8">
                        Whether it's a web app, an IoT prototype, or an AI experiment — I'm always excited
                        to collaborate on innovative projects.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="#contact">
                            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all flex items-center gap-2 group shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 cursor-pointer">
                                Get In Touch{' '}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>
                        <Link
                            to="/about"
                            className="px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg font-semibold transition-all flex items-center gap-2"
                        >
                            Learn More About Me <ExternalLink className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

export default MidContents;
