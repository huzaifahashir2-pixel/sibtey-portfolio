'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-[#00d4ff]/5 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-[#a855f7]/5 rounded-full blur-[120px] animate-float-slow" />
      </div>

      <motion.div
        className="text-center px-6 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-9xl sm:text-[120px] font-black gradient-text leading-none">404</h1>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Page Not Found
        </motion.h2>

        <motion.p
          className="text-gray-400 text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Oops! It looks like the page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </motion.p>

        <motion.div
          className="flex gap-4 justify-center flex-col sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            href="/"
            className="group relative px-8 py-3.5 rounded-xl btn-gradient text-white font-semibold text-sm tracking-wide overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Back to Home
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
          <a
            href="#contact"
            className="group px-8 py-3.5 rounded-xl border border-[#a855f7]/30 text-[#a855f7] font-semibold text-sm tracking-wide hover:bg-[#a855f7]/10 hover:border-[#a855f7]/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300"
          >
            Contact Support
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}
