import React from 'react';
import { motion } from 'framer-motion';
import {
    User,
    MapPin,
    GraduationCap,
    Heart,
    Code2,
    Lightbulb,
    BookOpen,
    Cpu,
    Layers,
    ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const fadeLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const fadeRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const personalInfo = [
    { icon: User, label: 'Full Name', value: 'Raam Bhandarkar' },
    { icon: MapPin, label: 'Location', value: 'Bhopal, Madhya Pradesh, India' },
    { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE — UIT-RGPV' },
    { icon: BookOpen, label: 'Current Year', value: '2nd Year (2024 Batch)' },
];

const passions = [
    {
        icon: Code2,
        title: 'Web Development',
        desc: 'Building modern, responsive applications using React, Node.js, Express, and databases like MySQL.',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20',
    },
    {
        icon: Cpu,
        title: 'IoT & Embedded Systems',
        desc: 'Working with Arduino, ESP32, sensors, and creating real-time data-driven hardware projects.',
        color: 'text-yellow-400',
        bg: 'bg-yellow-500/10',
        border: 'border-yellow-500/20',
    },
    {
        icon: Lightbulb,
        title: 'AI & Machine Learning',
        desc: 'Exploring deep learning, NLP, and computer vision with Python, TensorFlow, and scikit-learn.',
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        border: 'border-purple-500/20',
    },
    {
        icon: Layers,
        title: 'UI/UX Design',
        desc: 'Crafting intuitive and visually appealing interfaces using design thinking and modern CSS frameworks.',
        color: 'text-pink-400',
        bg: 'bg-pink-500/10',
        border: 'border-pink-500/20',
    },
];

const education = [
    {
        degree: 'Bachelor of Technology (CSE)',
        institution: 'University Institute of Technology, RGPV',
        year: '2024 – Present',
        details: 'Studying core computer science, data structures, algorithms, DBMS, OS, and software engineering.',
    },
    {
        degree: '12th (CBSE)',
        institution: 'Excellence School, Bhopal',
        year: '2022 – 2024',
        details: 'Science stream with Mathematics, Physics, and Chemistry. Developed foundational programming skills.',
    },
    {
        degree: '10th (CBSE)',
        institution: 'Educare Public School',
        year: '2022',
        details: 'Strong academic foundation. Developed early interest in computers and technology.',
    },
];

const About = () => {
    return (
        <div className="w-full min-h-screen bg-gray-900 text-white pt-24 pb-20 px-4 overflow-hidden">
            <div className="max-w-screen-xl mx-auto">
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
                        Get To Know Me
                    </motion.span>
                    <motion.h1
                        variants={fadeUp}
                        className="text-4xl md:text-5xl font-bold"
                    >
                        About{' '}
                        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Me
                        </span>
                    </motion.h1>
                </motion.div>

                {/* ═══ Bio Section ═══ */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={stagger}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
                >
                    {/* Left - Photo + Quick Info */}
                    <motion.div variants={fadeLeft} className="flex flex-col items-center lg:items-start gap-8">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur-2xl" />
                            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-gray-700 shadow-2xl">
                                <img
                                    src="/image.png"
                                    alt="Raam Bhandarkar"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Quick Info Cards */}
                        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {personalInfo.map((info, i) => (
                                <motion.div
                                    key={i}
                                    variants={fadeUp}
                                    className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl border border-gray-700/50"
                                >
                                    <div className="p-2 bg-blue-500/10 rounded-lg">
                                        <info.icon className="w-4 h-4 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-xs uppercase tracking-wider">{info.label}</p>
                                        <p className="text-gray-200 text-sm font-medium">{info.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right - Bio Text */}
                    <motion.div variants={fadeRight} className="space-y-6">
                        <h2 className="text-2xl md:text-3xl font-bold">
                            A Passionate{' '}
                            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                                Developer
                            </span>{' '}
                            & Lifelong Learner
                        </h2>

                        <div className="space-y-4 text-gray-400 leading-relaxed">
                            <p>
                                Hello! I'm <span className="text-white font-medium">Raam Bhandarkar</span>, a B.Tech Computer Science
                                student at UIT-RGPV, Bhopal. I'm passionate about building things that live on the internet —
                                from interactive websites and web apps to full-stack solutions with clean, efficient code.
                            </p>
                            <p>
                                I specialize in both <span className="text-blue-400">front-end</span> and{' '}
                                <span className="text-green-400">back-end development</span>, using technologies like
                                React, Node.js, Express, and MySQL. I love turning complex problems into simple, beautiful,
                                and intuitive designs.
                            </p>
                            <p>
                                Beyond web development, I'm deeply interested in{' '}
                                <span className="text-yellow-400">IoT & embedded systems</span> and{' '}
                                <span className="text-purple-400">AI/Machine Learning</span>. I believe in learning by building,
                                and I'm always excited to pick up a new technology or framework. When I'm not coding, you'll
                                find me reading tech blogs, contributing to open-source, or experimenting with UI/UX design.
                            </p>
                            <p>
                                I'm also an <span className="text-pink-400">alumni of Satya Sai Seva Samiti</span>, which has
                                instilled strong values of service and community in me.
                            </p>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Link
                                to="/portfolio"
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all flex items-center gap-2 group shadow-lg shadow-blue-600/25"
                            >
                                See My Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/certifications"
                                className="px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg font-semibold transition-all"
                            >
                                Certifications
                            </Link>
                        </div>
                    </motion.div>
                </motion.section>

                {/* ═══ What Drives Me ═══ */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="mb-20"
                >
                    <motion.div variants={fadeUp} className="text-center mb-12">
                        <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">
                            My Passions
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mt-3">
                            What{' '}
                            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                                Drives
                            </span>{' '}
                            Me
                        </h3>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {passions.map((item, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                                className={`group p-6 bg-gray-800 rounded-2xl border border-gray-600 hover:${item.border} transition-all duration-300`}
                            >
                                <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-4`}>
                                    <item.icon className={`w-6 h-6 ${item.color}`} />
                                </div>
                                <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                                <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* ═══ Education Timeline ═══ */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                >
                    <motion.div variants={fadeUp} className="text-center mb-12">
                        <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">
                            Academic Background
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mt-3">
                            My{' '}
                            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                                Education
                            </span>
                        </h3>
                    </motion.div>

                    <div className="max-w-3xl mx-auto space-y-6">
                        {education.map((edu, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ x: 8, transition: { duration: 0.3 } }}
                                className="relative pl-8 border-l-2 border-gray-600 hover:border-blue-400 transition-colors"
                            >
                                {/* Dot */}
                                <div className="absolute left-0 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-900" />

                                <div className="p-5 bg-gray-800 rounded-xl border border-gray-600 hover:border-blue-400 transition-colors">
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                        <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                                        <span className="text-sm text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30">
                                            {edu.year}
                                        </span>
                                    </div>
                                    <p className="text-purple-400 text-sm font-medium mb-2">{edu.institution}</p>
                                    <p className="text-gray-300 text-sm leading-relaxed">{edu.details}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
};

export default About;
