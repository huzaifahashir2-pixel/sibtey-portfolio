'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineCheckCircle, HiOutlineArrowRight } from 'react-icons/hi';

const journeyItems = [
  {
    phase: 'Phase 1',
    title: 'Started Learning Tech',
    desc: 'Discovered my passion for technology and web development. Learning HTML, CSS, and JavaScript fundamentals.',
    status: 'completed',
    icon: '🚀',
  },
  {
    phase: 'Phase 2',
    title: 'Exploring Web Development',
    desc: 'Diving deep into React, Next.js, and modern frameworks. Mastering responsive design and UI/UX principles.',
    status: 'completed',
    icon: '⚡',
  },
  {
    phase: 'Phase 3',
    title: 'Building Projects',
    desc: 'Creating real-world projects and portfolios. Learning design thinking and full-stack development practices.',
    status: 'in-progress',
    icon: '🎯',
  },
  {
    phase: 'Phase 4',
    title: 'Becoming Full-Stack Beast',
    desc: 'Mastering backend development, databases, and deployment. Ready to build production-level applications.',
    status: 'upcoming',
    icon: '👑',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Journey() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#a855f7]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#00d4ff]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-[#a855f7]/20 text-[#a855f7]/80 bg-[#a855f7]/5 mb-4">
            My Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Growth Path</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Follow my journey from a curious learner to becoming a future full-stack developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {journeyItems.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="relative"
            >
              {/* Timeline line */}
              {i !== journeyItems.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-12 bg-gradient-to-b from-[#a855f7]/50 to-transparent" />
              )}

              {/* Timeline item */}
              <div className="flex gap-6">
                {/* Timeline dot */}
                <div className="relative flex flex-col items-center">
                  <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 0.7, delay: i * 0.15 }}
                    style={{
                      backgroundColor:
                        item.status === 'completed'
                          ? 'rgba(0, 212, 255, 0.1)'
                          : item.status === 'in-progress'
                          ? 'rgba(168, 85, 247, 0.1)'
                          : 'rgba(148, 163, 184, 0.1)',
                      border: `2px solid ${
                        item.status === 'completed'
                          ? '#00d4ff'
                          : item.status === 'in-progress'
                          ? '#a855f7'
                          : '#64748b'
                      }`,
                    }}
                  >
                    {item.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div
                  className="flex-1 glass rounded-xl p-6 hover:bg-white/[0.06] transition-all duration-300"
                  whileHover={{ x: 8, transition: { duration: 0.2 } }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-xs font-semibold tracking-wider uppercase text-[#a855f7]">
                        {item.phase}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-1">{item.title}</h3>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor:
                          item.status === 'completed'
                            ? 'rgba(0, 212, 255, 0.1)'
                            : item.status === 'in-progress'
                            ? 'rgba(168, 85, 247, 0.1)'
                            : 'rgba(148, 163, 184, 0.1)',
                        color:
                          item.status === 'completed'
                            ? '#00d4ff'
                            : item.status === 'in-progress'
                            ? '#a855f7'
                            : '#94a3b8',
                        border: `1px solid ${
                          item.status === 'completed'
                            ? '#00d4ff30'
                            : item.status === 'in-progress'
                            ? '#a855f730'
                            : '#64748b30'
                        }`,
                      }}
                    >
                      {item.status === 'completed' && '✓ Done'}
                      {item.status === 'in-progress' && '⚡ In Progress'}
                      {item.status === 'upcoming' && '→ Coming Soon'}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{item.desc}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-400 mb-6 text-base sm:text-lg">
            Excited about my journey? Let&apos;s connect and build something amazing together!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl btn-gradient text-white font-semibold text-sm tracking-wide"
          >
            Get In Touch
            <HiOutlineArrowRight className="text-lg" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
