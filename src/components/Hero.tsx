'use client';

import { motion } from 'framer-motion';
import { FaReact, FaGitAlt, FaJs, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si';
import { HiOutlineChevronDown, HiOutlineArrowRight, HiOutlineCode } from 'react-icons/hi';
import Link from 'next/link';

const floatingIcons = [
  { Icon: FaReact, x: '10%', y: '20%', delay: 0, size: 28, color: '#61DAFB' },
  { Icon: SiNextdotjs, x: '85%', y: '15%', delay: 1, size: 24, color: '#ffffff' },
  { Icon: SiTailwindcss, x: '75%', y: '75%', delay: 2, size: 26, color: '#38BDF8' },
  { Icon: FaJs, x: '15%', y: '70%', delay: 0.5, size: 22, color: '#F7DF1E' },
  { Icon: FaGitAlt, x: '90%', y: '50%', delay: 1.5, size: 24, color: '#F05032' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.4 },
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

const avatarVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, delay: 0.2 },
  },
  float: {
    y: [0, -20, 0],
    transition: { duration: 4, repeat: Infinity },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-0"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-[#00d4ff]/8 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-[#a855f7]/8 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#22d3ee]/5 rounded-full blur-[100px] animate-float-delayed" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, x, y, delay, size, color }, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ delay: delay + 1, duration: 1 }}
        >
          <div className="animate-float" style={{ animationDelay: `${delay}s` }}>
            <Icon size={size} color={color} />
          </div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left - Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-[#00d4ff]/20 text-[#00d4ff]/80 bg-[#00d4ff]/5 mb-6">
                Welcome to my universe
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              <span className="text-white">Muhammad</span>
              <br />
              <span className="gradient-text">Sibt e Hassan</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-[#00d4ff]/70 font-medium mb-4 tracking-wide"
            >
              Tech Enthusiast | Future Web Beast | Learning Web Development
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-gray-400 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              16-year-old passionate learner exploring web development, design,
              AI, and modern technologies.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#projects"
                className="group relative px-8 py-3.5 rounded-xl btn-gradient text-white font-semibold text-sm tracking-wide overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View Projects
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              <a
                href="#contact"
                className="group px-8 py-3.5 rounded-xl border border-[#a855f7]/30 text-[#a855f7] font-semibold text-sm tracking-wide hover:bg-[#a855f7]/10 hover:border-[#a855f7]/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Contact Me
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right - Avatar/Visual */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#00d4ff]/20 via-[#a855f7]/20 to-[#22d3ee]/20 blur-xl animate-pulse-glow" />
              
              {/* Main circle */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden">
                {/* Gradient border */}
                <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-br from-[#00d4ff] via-[#a855f7] to-[#22d3ee]">
                  <div className="w-full h-full rounded-full bg-[#0a0a0f] flex items-center justify-center">
                    {/* Inner content */}
                    <div className="relative flex flex-col items-center gap-3">
                      <HiOutlineCode className="text-5xl sm:text-6xl lg:text-7xl text-[#00d4ff]/60" />
                      <div className="flex gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#00d4ff]/40 animate-bounce" style={{ animationDelay: '0s' }} />
                        <span className="w-2 h-2 rounded-full bg-[#a855f7]/40 animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <span className="w-2 h-2 rounded-full bg-[#22d3ee]/40 animate-bounce" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                    {/* Orbiting elements */}
                    <div className="absolute inset-4 rounded-full border border-[#00d4ff]/5 animate-[spin_20s_linear_infinite]" />
                    <div className="absolute inset-10 rounded-full border border-[#a855f7]/5 animate-[spin_25s_linear_infinite_reverse]" />
                  </div>
                </div>
              </div>

              {/* Floating badges around avatar */}
              <motion.div
                className="absolute -top-2 -right-2 glass rounded-lg px-3 py-1.5 text-xs font-medium text-[#00d4ff]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                &lt;/&gt;
              </motion.div>
              <motion.div
                className="absolute -bottom-2 -left-2 glass rounded-lg px-3 py-1.5 text-xs font-medium text-[#a855f7]"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                React
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <HiOutlineChevronDown className="text-2xl text-[#00d4ff]/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
