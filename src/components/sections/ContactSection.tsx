import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Check } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';
import MagneticButton from '../MagneticButton';
import { toast } from 'sonner';
import SocialCard from '../ui/SocialCard';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [copied, setCopied] = useState(false);

  const handleSendMessage = () => {
    const { name, email, message } = formData;
    if (!name || !email || !message) {
      toast.error('Please fill in all fields');
      return;
    }

    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;

    window.location.href = `mailto:saideepreddy99@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    toast.success('Opening email client...');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('saideepreddy99@gmail.com');
    setCopied(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' }
  ];

  return (
    <section id="contact" className="py-32 px-6">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 text-zinc-900 dark:text-white transition-colors duration-300">
            Let's Work Together
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-20 max-w-2xl leading-relaxed transition-colors duration-300">
            I'm always open to discussing new projects, creative ideas, or opportunities
            to be part of your vision. Feel free to reach out!
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <ScrollReveal delay={0.3}>
            <div className="bg-white dark:bg-zinc-800/50 rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-zinc-100 dark:border-zinc-700/50">
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-zinc-900 dark:text-white">Get in Touch</h3>
                </div>

                <div className="space-y-6">
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border-0 rounded-full px-8 py-5 text-zinc-900 dark:text-white placeholder-zinc-400 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all duration-300 shadow-inner"
                      placeholder="Name"
                      id="name"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border-0 rounded-full px-8 py-5 text-zinc-900 dark:text-white placeholder-zinc-400 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all duration-300 shadow-inner"
                      placeholder="Email"
                      id="email"
                    />
                  </div>

                  <div className="relative">
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border-0 rounded-[2rem] px-8 py-5 text-zinc-900 dark:text-white placeholder-zinc-400 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none resize-none h-40 transition-all duration-300 shadow-inner"
                      placeholder="Message"
                      id="message"
                    />
                  </div>

                  <MagneticButton
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-5 rounded-full shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:-translate-y-1"
                    onClick={handleSendMessage}
                  >
                    Send Message
                  </MagneticButton>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.4} className="h-full">
            <SocialCard />
          </ScrollReveal>

          <ScrollReveal delay={0.7}>
            <div className="pt-8 border-t border-zinc-200 dark:border-[#27272a]">
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-300">
                Based in San Francisco, CA. Available for remote work and
                open to relocation for the right opportunity.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Footer */}
        <ScrollReveal delay={0.8}>
          <div className="mt-32 pt-8 border-t border-zinc-200 dark:border-[#27272a] text-center">
            <p className="text-zinc-500 transition-colors duration-300">
              © 2024 Saideep Arikontham. Crafted with passion and precision.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}