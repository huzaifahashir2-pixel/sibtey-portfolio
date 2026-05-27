'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiFigma } from 'react-icons/si';
import { HiOutlineSparkles } from 'react-icons/hi';

const skills = [
  { name: 'HTML', icon: FaHtml5, color: '#E34F26', level: 85 },
  { name: 'CSS', icon: FaCss3Alt, color: '#1572B6', level: 80 },
  { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', level: 65 },
  { name: 'React', icon: FaReact, color: '#61DAFB', level: 55 },
  { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', level: 45 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', level: 70 },
  { name: 'UI/UX Design', icon: SiFigma, color: '#A259FF', level: 60 },
  { name: 'AI Tools', icon: HiOutlineSparkles, color: '#00d4ff', level: 70 },
  { name: 'Git & GitHub', icon: FaGitAlt, color: '#F05032', level: 55 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute top-1/2 -left-64 w-[500px] h-[500px] bg-[#00d4ff]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#a855f7]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-[#00d4ff]/20 text-[#00d4ff]/80 bg-[#00d4ff]/5 mb-4">
            My Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Tools and technologies I&apos;m learning and working with to build amazing digital experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group glass rounded-xl p-6 hover:bg-white/[0.06] transition-all duration-300 cursor-default"
              whileHover={{
                y: -5,
                boxShadow: `0 0 30px ${skill.color}15`,
                transition: { duration: 0.2 },
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${skill.color}10`, border: `1px solid ${skill.color}20` }}
                >
                  <skill.icon className="text-xl" style={{ color: skill.color }} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">{skill.name}</h3>
                  <p className="text-gray-500 text-xs">Learning</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                />
              </div>
              <p className="text-right text-xs text-gray-500 mt-1">{skill.level}%</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
