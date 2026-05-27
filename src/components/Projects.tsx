'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineExternalLink, HiOutlineCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'AI Website UI',
    desc: 'A modern and futuristic website UI design concept powered by AI. Features glassmorphism, smooth animations, and cutting-edge design principles.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'AI'],
    color: '#00d4ff',
    icon: '🤖',
  },
  {
    id: 2,
    title: 'Modern Dashboard',
    desc: 'A sleek and professional dashboard for data analytics and management. Built with Next.js, featuring real-time updates and beautiful visualizations.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Charts'],
    color: '#a855f7',
    icon: '📊',
  },
  {
    id: 3,
    title: 'Portfolio Concept Design',
    desc: 'An experimental portfolio design showcasing creative direction and modern web practices. Built with cutting-edge technologies and premium animations.',
    tech: ['Next.js', 'TypeScript', 'Framer Motion', 'Design'],
    color: '#22d3ee',
    icon: '✨',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#22d3ee]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/2 -left-32 w-[400px] h-[400px] bg-[#00d4ff]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-[#22d3ee]/20 text-[#22d3ee]/80 bg-[#22d3ee]/5 mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            A collection of my best work showcasing my skills in web development and design.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group relative glass rounded-2xl overflow-hidden hover:bg-white/[0.06] transition-all duration-300"
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              {/* Gradient border effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-[#00d4ff]/30 via-[#a855f7]/30 to-[#22d3ee]/30" />
              </div>

              <div className="relative p-6 sm:p-8">
                {/* Icon and color dot */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{project.icon}</div>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.desc}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${project.color}10`,
                        color: project.color,
                        border: `1px solid ${project.color}30`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4 border-t border-white/5">
                  <a
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/5 transition-colors duration-300 group"
                  >
                    <HiOutlineExternalLink className="text-base group-hover:translate-x-1 transition-transform" />
                    <span className="hidden sm:inline">Live Demo</span>
                  </a>
                  <a
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/5 transition-colors duration-300 group"
                  >
                    <FaGithub className="text-base group-hover:scale-110 transition-transform" />
                    <span className="hidden sm:inline">Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all projects link */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#22d3ee]/30 text-[#22d3ee] font-semibold hover:bg-[#22d3ee]/10 hover:border-[#22d3ee]/50 transition-all duration-300"
          >
            View More Projects
            <HiOutlineCode className="text-lg" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
