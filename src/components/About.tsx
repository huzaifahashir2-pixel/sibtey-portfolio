'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineSparkles, HiOutlineLightningBolt, HiOutlineGlobe, HiOutlineHeart } from 'react-icons/hi';

const highlights = [
  {
    icon: HiOutlineSparkles,
    title: 'Student & Learner',
    desc: 'Currently a 10th class student with a deep passion for technology and innovation.',
    color: '#00d4ff',
  },
  {
    icon: HiOutlineLightningBolt,
    title: 'Web Development',
    desc: 'Learning website design & development, building modern and creative digital experiences.',
    color: '#a855f7',
  },
  {
    icon: HiOutlineGlobe,
    title: 'AI & Future Tech',
    desc: 'Deeply interested in AI, technology, and futuristic products that shape our world.',
    color: '#22d3ee',
  },
  {
    icon: HiOutlineHeart,
    title: 'Creative Vision',
    desc: 'Passionate about building creative digital experiences that inspire and impress.',
    color: '#f472b6',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#a855f7]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-[#a855f7]/20 text-[#a855f7]/80 bg-[#a855f7]/5 mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Who is <span className="gradient-text">Sibt e Hassan</span>?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            A 16-year-old tech enthusiast on a mission to become a full-stack web developer.
          </p>
        </motion.div>

        {/* Main about card */}
        <motion.div
          className="glass-strong rounded-2xl p-8 sm:p-10 mb-12 max-w-3xl mx-auto gradient-border"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
            I&apos;m <span className="text-[#00d4ff] font-semibold">Muhammad Sibt e Hassan</span>, a young and ambitious tech enthusiast from Pakistan. 
            Currently studying in 10th class, I&apos;ve discovered my passion for building things on the web. 
            Every day, I&apos;m diving deeper into the world of web development, exploring frameworks, 
            mastering design principles, and pushing my creative boundaries.
          </p>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
            My journey is fueled by curiosity and an unstoppable desire to learn. From HTML to React, 
            from basic layouts to modern UI/UX — I&apos;m committed to mastering it all.
          </p>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-[#00d4ff]/5 to-[#a855f7]/5 border border-[#00d4ff]/10">
            <HiOutlineLightningBolt className="text-2xl text-[#00d4ff] flex-shrink-0" />
            <p className="text-[#00d4ff]/90 font-medium text-sm sm:text-base italic">
              &ldquo;Within a year, I&apos;ll become a web beast InshaAllah.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group glass rounded-xl p-6 hover:bg-white/[0.06] transition-all duration-300 cursor-default"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                style={{ backgroundColor: `${item.color}10`, border: `1px solid ${item.color}20` }}
              >
                <item.icon className="text-xl" style={{ color: item.color }} />
              </div>
              <h3 className="text-white font-semibold mb-2 text-sm">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
