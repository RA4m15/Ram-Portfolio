import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ExternalLink,
    Github,
    Code2,
    Globe,
    Cpu,
    Database,
    Layers,
    Filter,
} from 'lucide-react';

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const categories = ['All', 'Web', 'IoT', 'AI/ML', 'Other'];

const projects = [
    {
        title: 'Portfolio Website',
        description:
            'A modern, animated portfolio built with React, Tailwind CSS, and Framer Motion. Features a login system, responsive design, and dynamic page transitions.',
        tags: ['React', 'Tailwind CSS', 'Framer Motion'],
        category: 'Web',
        icon: Globe,
        color: 'from-blue-500 to-cyan-500',
        accent: 'text-blue-400',
        github: '#',
        live: '#',
        featured: true,
    },
    {
        title: 'RESTful API Server',
        description:
            'A Node.js and Express backend with MySQL database integration. Features JWT authentication, CRUD operations, and input validation with error handling.',
        tags: ['Node.js', 'Express', 'MySQL', 'REST API'],
        category: 'Web',
        icon: Database,
        color: 'from-green-500 to-emerald-500',
        accent: 'text-green-400',
        github: '#',
        live: null,
        featured: true,
    },
    {
        title: 'Smart Room Monitor',
        description:
            'An IoT project using ESP32 and sensors (DHT11, PIR, LDR) to monitor room temperature, humidity, motion, and light. Data streamed to a web dashboard in real-time.',
        tags: ['ESP32', 'Arduino', 'Sensors', 'Web Dashboard'],
        category: 'IoT',
        icon: Cpu,
        color: 'from-yellow-500 to-orange-500',
        accent: 'text-yellow-400',
        github: '#',
        live: null,
        featured: true,
    },
    {
        title: 'Image Classifier',
        description:
            'A convolutional neural network (CNN) model for classifying images using TensorFlow and Keras. Trained on custom dataset with data augmentation techniques.',
        tags: ['Python', 'TensorFlow', 'CNN', 'Keras'],
        category: 'AI/ML',
        icon: Layers,
        color: 'from-purple-500 to-pink-500',
        accent: 'text-purple-400',
        github: '#',
        live: null,
        featured: false,
    },
    {
        title: 'Student Management System',
        description:
            'A full-stack CRUD application for managing student records with search, filter, and pagination. Built with React frontend and Node.js/MySQL backend.',
        tags: ['React', 'Node.js', 'MySQL', 'Full Stack'],
        category: 'Web',
        icon: Code2,
        color: 'from-indigo-500 to-blue-500',
        accent: 'text-indigo-400',
        github: '#',
        live: null,
        featured: false,
    },
    {
        title: 'Automated Plant Watering',
        description:
            'An Arduino-based automated irrigation system using soil moisture sensors. Features an LCD display and configurable thresholds for different plant types.',
        tags: ['Arduino', 'C++', 'Sensors', 'LCD'],
        category: 'IoT',
        icon: Cpu,
        color: 'from-teal-500 to-green-500',
        accent: 'text-teal-400',
        github: '#',
        live: null,
        featured: false,
    },
];

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProjects =
        activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

    return (
        <div className="w-full min-h-screen bg-gray-900 text-white pt-24 pb-20 px-4 overflow-hidden">
            <div className="max-w-screen-xl mx-auto">
                {/* ═══ Header ═══ */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="text-center mb-12"
                >
                    <motion.span
                        variants={fadeUp}
                        className="inline-block text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3"
                    >
                        My Work
                    </motion.span>
                    <motion.h1
                        variants={fadeUp}
                        className="text-4xl md:text-5xl font-bold"
                    >
                        Curated{' '}
                        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Work Samples
                        </span>
                    </motion.h1>
                    <motion.p
                        variants={fadeUp}
                        className="text-gray-400 mt-4 max-w-2xl mx-auto"
                    >
                        A collection of projects that showcase my skills across web development,
                        IoT, and machine learning. Each project represents a problem I enjoyed solving.
                    </motion.p>
                </motion.div>

                {/* ═══ Filter Tabs ═══ */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((cat) => (
                        <motion.button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${activeFilter === cat
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                                : 'bg-gray-800 text-gray-300 border border-gray-600 hover:text-white hover:border-gray-500'
                                }`}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </motion.div>

                {/* ═══ Projects Grid ═══ */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                whileHover={{ y: -8 }}
                                className="group relative bg-gray-800 border border-gray-600 rounded-2xl overflow-hidden hover:border-blue-400 transition-all duration-300"
                            >
                                {/* Gradient Top Bar */}
                                <div className={`h-1 bg-gradient-to-r ${project.color}`} />

                                {/* Featured badge */}
                                {project.featured && (
                                    <div className="absolute top-4 right-4">
                                        <span className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-1 rounded-full font-medium">
                                            ★ Featured
                                        </span>
                                    </div>
                                )}

                                <div className="p-6">
                                    {/* Icon */}
                                    <div className={`w-12 h-12 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                                        <project.icon className="w-6 h-6 text-white" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </h3>

                                    {/* Category */}
                                    <span className={`text-xs font-medium ${project.accent} uppercase tracking-wider`}>
                                        {project.category}
                                    </span>

                                    {/* Description */}
                                    <p className="text-gray-300 text-sm leading-relaxed mt-3 mb-4">
                                        {project.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-5">
                                        {project.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="text-xs px-2.5 py-1 bg-gray-700 text-gray-200 rounded-md border border-gray-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Links */}
                                    <div className="flex gap-3 pt-4 border-t border-gray-600">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                                            >
                                                <Github className="w-4 h-4" />
                                                Source Code
                                            </a>
                                        )}
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors ml-auto"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* ═══ More Projects CTA ═══ */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <p className="text-gray-500 mb-4">Want to see more? Check out my GitHub:</p>
                    <motion.a
                        href="https://github.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl font-semibold transition-all"
                    >
                        <Github className="w-5 h-5" />
                        View All Repositories
                    </motion.a>
                </motion.div>
            </div>
        </div>
    );
};

export default Portfolio;
