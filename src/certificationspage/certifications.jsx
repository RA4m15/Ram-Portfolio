import React from 'react';
import { motion } from 'framer-motion';
import {
    Award,
    ExternalLink,
    Shield,
    Star,
    Trophy,
    BookOpen,
    Code2,
    Cpu,
    Target,
    CheckCircle,
} from 'lucide-react';

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const certifications = [
    {
        title: 'C++ Essentials 1',
        issuer: 'Cisco Networking Academy',
        date: '2023',
        description:
            'Comprehensive certification covering fundamentals of C++ programming including data types, control structures, functions, arrays, and object-oriented basics.',
        credentialUrl: 'https://www.netacad.com/profile?tab=badges',
        icon: Code2,
        color: 'from-blue-500 to-blue-600',
        badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    },
    {
        title: 'C++ Essentials 2',
        issuer: 'Cisco Networking Academy',
        date: '2023',
        description:
            'Advanced C++ certification covering object-oriented programming, inheritance, polymorphism, templates, STL containers, exception handling, and file I/O.',
        credentialUrl: 'https://www.netacad.com/profile?tab=badges',
        icon: Code2,
        color: 'from-indigo-500 to-indigo-600',
        badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    },
    {
        title: 'Introduction to Modern AI',
        issuer: 'Cisco Networking Academy',
        date: '2023',
        description:
            'Foundational certification in artificial intelligence concepts including machine learning, neural networks, NLP, computer vision, and ethical AI practices.',
        credentialUrl: 'https://www.netacad.com/profile?tab=badges',
        icon: Cpu,
        color: 'from-purple-500 to-purple-600',
        badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    },
];

const skills = [
    {
        category: 'Programming Languages',
        icon: Code2,
        color: 'text-blue-400',
        items: [
            { name: 'C++', level: 85 },
            { name: 'Python', level: 70 },
            { name: 'JavaScript', level: 80 },
            { name: 'HTML/CSS', level: 90 },
        ],
    },
    {
        category: 'Frameworks & Libraries',
        icon: BookOpen,
        color: 'text-green-400',
        items: [
            { name: 'React.js', level: 80 },
            { name: 'Node.js / Express', level: 70 },
            { name: 'Tailwind CSS', level: 85 },
            { name: 'Framer Motion', level: 65 },
        ],
    },
    {
        category: 'Tools & Platforms',
        icon: Target,
        color: 'text-yellow-400',
        items: [
            { name: 'Git & GitHub', level: 75 },
            { name: 'VS Code', level: 90 },
            { name: 'MySQL', level: 70 },
            { name: 'Arduino IDE', level: 75 },
        ],
    },
];

const achievements = [
    {
        icon: Trophy,
        title: 'Active Learner',
        desc: 'Completed 3 industry-recognized certifications within a single year.',
    },
    {
        icon: Star,
        title: 'Full Stack Builder',
        desc: 'Built multiple full-stack applications with React frontends and Node.js backends.',
    },
    {
        icon: Shield,
        title: 'Open Source Contributor',
        desc: 'Actively exploring and contributing to open-source projects on GitHub.',
    },
    {
        icon: Award,
        title: 'Community Member',
        desc: 'Alumni of Satya Sai Seva Samiti, committed to community service.',
    },
];

// Animated Skill Bar Component
const SkillBar = ({ name, level, delay = 0 }) => (
    <div className="space-y-1.5">
        <div className="flex justify-between">
            <span className="text-gray-300 text-sm font-medium">{name}</span>
            <span className="text-gray-400 text-sm">{level}%</span>
        </div>
        <div className="h-2.5 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: delay, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            />
        </div>
    </div>
);

const Certifications = () => {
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
                        className="inline-block text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3"
                    >
                        Recognition & Skills
                    </motion.span>
                    <motion.h1
                        variants={fadeUp}
                        className="text-4xl md:text-5xl font-bold"
                    >
                        Awards &{' '}
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                            Certifications
                        </span>
                    </motion.h1>
                    <motion.p
                        variants={fadeUp}
                        className="text-gray-400 mt-4 max-w-2xl mx-auto"
                    >
                        Industry-recognized certifications and skills that validate my expertise and continuous learning journey.
                    </motion.p>
                </motion.div>

                {/* ═══ Certifications Grid ═══ */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={stagger}
                    className="mb-20"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {certifications.map((cert, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                                className="group relative bg-gray-800 border border-gray-600 rounded-2xl overflow-hidden hover:border-yellow-400 transition-all duration-300"
                            >
                                {/* Gradient top */}
                                <div className={`h-1.5 bg-gradient-to-r ${cert.color}`} />

                                <div className="p-6">
                                    {/* Icon + Badge */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-14 h-14 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center shadow-lg`}>
                                            <cert.icon className="w-7 h-7 text-white" />
                                        </div>
                                        <span className={`text-xs px-3 py-1 border rounded-full font-medium ${cert.badge}`}>
                                            Certified
                                        </span>
                                    </div>

                                    {/* Info */}
                                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                                        {cert.title}
                                    </h3>
                                    <p className="text-sm text-blue-400 font-medium mb-1">{cert.issuer}</p>
                                    <p className="text-xs text-gray-500 mb-4">Completed: {cert.date}</p>

                                    <p className="text-gray-300 text-sm leading-relaxed mb-5">{cert.description}</p>

                                    {/* Verify Link */}
                                    <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 transition-colors group/link"
                                    >
                                        <CheckCircle className="w-4 h-4" />
                                        Verify Credential
                                        <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* ═══ Skills Section ═══ */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="mb-20"
                >
                    <motion.div variants={fadeUp} className="text-center mb-12">
                        <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
                            Proficiency
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mt-3">
                            Technical{' '}
                            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Skills
                            </span>
                        </h3>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {skills.map((group, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                className="p-6 bg-gray-800 border border-gray-600 rounded-2xl"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <group.icon className={`w-5 h-5 ${group.color}`} />
                                    <h4 className="text-lg font-bold text-white">{group.category}</h4>
                                </div>
                                <div className="space-y-4">
                                    {group.items.map((skill, j) => (
                                        <SkillBar
                                            key={j}
                                            name={skill.name}
                                            level={skill.level}
                                            delay={j * 0.15}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* ═══ Achievements ═══ */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                >
                    <motion.div variants={fadeUp} className="text-center mb-12">
                        <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">
                            Milestones
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mt-3">
                            Key{' '}
                            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Achievements
                            </span>
                        </h3>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {achievements.map((ach, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                                className="text-center p-6 bg-gray-800 border border-gray-600 rounded-2xl hover:border-green-400 transition-all"
                            >
                                <motion.div
                                    whileHover={{ rotate: 10 }}
                                    className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-yellow-500/20"
                                >
                                    <ach.icon className="w-7 h-7 text-white" />
                                </motion.div>
                                <h4 className="text-lg font-semibold text-white mb-2">{ach.title}</h4>
                                <p className="text-gray-300 text-sm leading-relaxed">{ach.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
};

export default Certifications;
