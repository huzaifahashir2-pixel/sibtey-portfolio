'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const contactInfo = [
  {
    icon: HiOutlineMail,
    label: 'Email',
    value: 'sibte.hassan@email.com',
    link: 'mailto:sibte.hassan@email.com',
    color: '#00d4ff',
  },
  {
    icon: HiOutlinePhone,
    label: 'Phone',
    value: '+92 (300) 1234567',
    link: 'tel:+923001234567',
    color: '#a855f7',
  },
];

const socialLinks = [
  {
    icon: FaGithub,
    url: 'https://github.com',
    label: 'GitHub',
    color: '#ffffff',
  },
  {
    icon: FaLinkedin,
    url: 'https://linkedin.com',
    label: 'LinkedIn',
    color: '#0a66c2',
  },
  {
    icon: FaTwitter,
    url: 'https://twitter.com',
    label: 'Twitter',
    color: '#1da1f2',
  },
  {
    icon: FaInstagram,
    url: 'https://instagram.com',
    label: 'Instagram',
    color: '#e4405f',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute top-0 -right-40 w-[600px] h-[600px] bg-[#22d3ee]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/2 -left-40 w-[500px] h-[500px] bg-[#a855f7]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-[#22d3ee]/20 text-[#22d3ee]/80 bg-[#22d3ee]/5 mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Create Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Have a project in mind or just want to say hello? Feel free to reach out.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants} className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 focus:bg-white/[0.08] transition-all duration-300"
                  placeholder="Muhammad"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 focus:bg-white/[0.08] transition-all duration-300"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 focus:bg-white/[0.08] transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-xl btn-gradient text-white font-semibold text-sm tracking-wide flex items-center justify-center gap-2 group"
              >
                <span>Send Message</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            {/* Contact details */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Info</h3>
              {contactInfo.map((info, i) => (
                <motion.a
                  key={i}
                  href={info.link}
                  className="glass rounded-xl p-5 hover:bg-white/[0.06] transition-all duration-300 group flex items-start gap-4"
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${info.color}10`, border: `1px solid ${info.color}30` }}
                  >
                    <info.icon className="text-xl" style={{ color: info.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-gray-500 mb-1">
                      {info.label}
                    </p>
                    <p className="text-white font-medium hover:text-[#00d4ff] transition-colors">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Follow Me</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass rounded-xl p-4 flex items-center justify-center hover:bg-white/[0.06] transition-all duration-300 group"
                    whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                  >
                    <social.icon
                      className="text-2xl group-hover:scale-125 transition-transform"
                      style={{ color: social.color }}
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick response message */}
        <motion.div
          className="text-center glass rounded-xl p-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-gray-300 text-sm sm:text-base">
            💬 I usually respond within <span className="text-[#00d4ff] font-semibold">24 hours</span>. Looking forward to connecting with you!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
