import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Loader, CheckCircle, AlertCircle, Linkedin, Github } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: '✓ Message sent successfully! I\'ll get back to you soon.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to connect to the server. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Section Typo */}
      <div className="absolute top-12 left-6 text-faded-bg text-[10vw] font-black opacity-[0.02] pointer-events-none select-none z-0">
        CONNECT
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-4xl w-full relative z-10"
      >
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <motion.p variants={itemVariants} className="badge mb-4">Inquiries</motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black font-heading text-white"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-sm md:text-base mt-4 max-w-xl mx-auto leading-relaxed"
          >
            Whether you have a question, want to discuss an internship, freelance project, or just say hello, feel free to drop a message.
          </motion.p>
        </div>

        {/* Info & Form Container Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column - Contact Channels */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <motion.a
              variants={itemVariants}
              href="mailto:vegesnahasini@gmail.com"
              className="glass-card p-6 flex flex-col justify-center items-center text-center hover:border-[#7c3aed]/40 hover:shadow-[0_8px_24px_rgba(124,58,237,0.1)] transition-all duration-300 group cursor-pointer h-full"
            >
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] group-hover:border-[#7c3aed]/30 mb-4 transition-colors">
                <Mail className="w-5 h-5 text-[#c084fc]" />
              </div>
              <h3 className="font-bold text-white text-sm tracking-wide mb-1">Email</h3>
              <p className="text-gray-400 text-xs truncate max-w-full">vegesnahasini@gmail.com</p>
            </motion.a>

            <motion.a
              variants={itemVariants}
              href="https://www.linkedin.com/in/hasini-vegesna"
              target="_blank"
              rel="noreferrer"
              className="glass-card p-6 flex flex-col justify-center items-center text-center hover:border-[#7c3aed]/40 hover:shadow-[0_8px_24px_rgba(124,58,237,0.1)] transition-all duration-300 group cursor-pointer h-full"
            >
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] group-hover:border-[#7c3aed]/30 mb-4 transition-colors">
                <Linkedin className="w-5 h-5 text-[#c084fc]" />
              </div>
              <h3 className="font-bold text-white text-sm tracking-wide mb-1">LinkedIn</h3>
              <p className="text-gray-400 text-xs">Hasini Vegesna</p>
            </motion.a>

            <motion.a
              variants={itemVariants}
              href="https://github.com/V-HASINI17"
              target="_blank"
              rel="noreferrer"
              className="glass-card p-6 flex flex-col justify-center items-center text-center hover:border-[#7c3aed]/40 hover:shadow-[0_8px_24px_rgba(124,58,237,0.1)] transition-all duration-300 group cursor-pointer h-full"
            >
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] group-hover:border-[#7c3aed]/30 mb-4 transition-colors">
                <Github className="w-5 h-5 text-[#c084fc]" />
              </div>
              <h3 className="font-bold text-white text-sm tracking-wide mb-1">GitHub</h3>
              <p className="text-gray-400 text-xs">@V-HASINI17</p>
            </motion.a>
          </div>

          {/* Right Column - Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-8 glass p-8 md:p-10 rounded-2xl border border-white/[0.05] flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-white/[0.02] border border-white/[0.08] text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]/30 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-white/[0.02] border border-white/[0.08] text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]/30 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full bg-white/[0.02] border border-white/[0.08] text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]/30 transition-all duration-300 resize-none"
                ></textarea>
              </div>

              {/* Status Message */}
              {status.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3.5 rounded-xl flex items-center gap-3 text-sm ${
                    status.type === 'success'
                      ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                      : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle size={18} className="flex-shrink-0" />
                  ) : (
                    <AlertCircle size={18} className="flex-shrink-0" />
                  )}
                  <span>{status.message}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Mail size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactForm;
