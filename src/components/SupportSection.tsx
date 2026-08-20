import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Headphones, 
  Mail, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';

export const SupportSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const supportEmail = 'menuvvsupport@gmail.com';

  const openGmailComposer = (name: string, email: string, subject: string, message: string) => {
    const formattedSubject = encodeURIComponent(`[Menuvv Support] ${subject || 'Inquiry'}`);
    const formattedBody = encodeURIComponent(
      `Hello Menuvv Support Team,\n\n${message}\n\n---\nSender Details:\nName: ${name}\nEmail: ${email}\nDate: ${new Date().toLocaleString()}`
    );
    
    // Direct Gmail web composer URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${supportEmail}&su=${formattedSubject}&body=${formattedBody}`;
    
    // Fallback mailto URL
    const mailtoUrl = `mailto:${supportEmail}?subject=${formattedSubject}&body=${formattedBody}`;

    const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = mailtoUrl;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const webhookUrl = (import.meta as any).env?.VITE_SUPPORT_WEBHOOK_URL;

    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            recipient: supportEmail,
            timestamp: new Date().toISOString(),
          }),
        });

        if (response.ok) {
          setIsSubmitting(false);
          setIsSubmitted(true);
          return;
        }
      } catch (err) {
        console.warn('Webhook submission failed, opening email composer:', err);
      }
    }

    setTimeout(() => {
      openGmailComposer(formData.name, formData.email, formData.subject, formData.message);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  const helpTopics = [
    'Account and subscription questions',
    'Growth projection explanations',
    'App feature guidance',
    'Technical support',
    'Privacy and security concerns',
    'And anything else you need help with',
  ];

  return (
    <section 
      id="support" 
      className="py-16 sm:py-24 border-t border-white/[0.06] bg-[#000000] relative overflow-hidden text-slate-100 scroll-mt-12"
    >
      {/* Ambient soft glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[340px] bg-[#38B34A]/6 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Top Badge */}
        <div className="flex justify-center mb-4 sm:mb-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#38B34A]/10 border border-[#38B34A]/30 text-[#38B34A] text-xs font-semibold tracking-wide shadow-[0_0_15px_rgba(56,179,74,0.15)]"
          >
            <Headphones className="w-3.5 h-3.5 stroke-[2.2]" />
            <span>Support Center</span>
          </motion.div>
        </div>

        {/* Main Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight leading-[1.12]"
          >
            Need help? <br />
            <span className="text-[#38B34A]">We&apos;ve got your back.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="mt-3.5 sm:mt-4 text-xs sm:text-[14px] text-slate-300/80 font-normal font-body tracking-[-0.01em] max-w-xl mx-auto leading-relaxed"
          >
            Get answers to your questions, learn how to maximize your growth potential, and connect with our support team whenever you need assistance.
          </motion.p>
        </div>

        {/* Get in Touch Subheading */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading tracking-tight">
            Get in Touch
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-slate-400 font-normal font-body leading-normal">
            Have a specific question or need personalized help? We&apos;re here to support your growth journey.
          </p>
        </div>

        {/* Exact 2-Column Arrangement matching Reference Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start max-w-4xl mx-auto">
          
          {/* Left Column: Two Cards stacked */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            
            {/* Card 1: Email Support */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-[#0e1219] border border-white/[0.08] shadow-xl text-left"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#16291a] border border-[#2fa33f]/40 flex items-center justify-center text-[#38B34A] shrink-0">
                  <Mail className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-[17px] font-bold text-white font-heading tracking-tight leading-snug">
                    Email Support
                  </h4>
                  <p className="text-xs sm:text-[13px] text-slate-400 font-normal mt-0.5">
                    Get help within 24 hours
                  </p>
                </div>
              </div>

              <div>
                <a
                  href={`mailto:${supportEmail}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openGmailComposer('', '', 'Support Request', '');
                  }}
                  className="inline-flex items-center gap-2 text-xs sm:text-[13.5px] font-semibold text-[#38B34A] hover:text-[#45cd58] transition-colors group cursor-pointer"
                >
                  <span className="underline decoration-[#38B34A]/50 group-hover:decoration-[#38B34A] underline-offset-2">
                    {supportEmail}
                  </span>
                  <Mail className="w-3.5 h-3.5 text-[#38B34A] stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* Card 2: What we can help with: */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.06 }}
              className="p-6 rounded-2xl bg-[#0e1219] border border-white/[0.08] text-left shadow-xl"
            >
              <h4 className="text-base sm:text-[17px] font-bold text-white font-heading tracking-tight mb-4">
                What we can help with:
              </h4>

              <ul className="space-y-3">
                {helpTopics.map((topic, index) => (
                  <li key={index} className="flex items-center gap-3 text-xs sm:text-[13px] text-slate-300 font-normal leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38B34A] shrink-0" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>

          {/* Right Column: Send us a message */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="p-6 sm:p-7 rounded-2xl bg-[#0e1219] border border-white/[0.08] shadow-xl text-left"
            >
              <h4 className="text-lg sm:text-[20px] font-bold text-white font-heading tracking-tight mb-5">
                Send us a message
              </h4>

              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#38B34A]/20 border border-[#38B34A]/40 text-[#38B34A] flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h5 className="text-base sm:text-lg font-bold text-white font-heading">
                    Opening Your Email Client...
                  </h5>
                  <p className="text-xs sm:text-[13px] text-slate-300 mt-1.5 max-w-xs mx-auto leading-relaxed">
                    Your message details have been pre-filled addressed to <span className="text-[#38B34A] font-semibold">{supportEmail}</span>. Please click send in your email client.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openGmailComposer(formData.name, formData.email, formData.subject, formData.message)}
                      className="px-4 py-2 rounded-xl bg-[#38B34A] hover:bg-[#2fa33f] text-slate-950 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Re-open Email</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Write new message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Email side-by-side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-[12.5px] font-semibold text-white mb-1.5">
                        Name <span className="text-slate-100">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#070a0f] border border-white/[0.12] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-[#38B34A] focus:ring-1 focus:ring-[#38B34A] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-[12.5px] font-semibold text-white mb-1.5">
                        Email <span className="text-slate-100">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#070a0f] border border-white/[0.12] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-[#38B34A] focus:ring-1 focus:ring-[#38B34A] transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs sm:text-[12.5px] font-semibold text-white mb-1.5">
                      Subject <span className="text-slate-100">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="What can we help you with?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#070a0f] border border-white/[0.12] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-[#38B34A] focus:ring-1 focus:ring-[#38B34A] transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs sm:text-[12.5px] font-semibold text-white mb-1.5">
                      Message <span className="text-slate-100">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us more about your question or issue..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#070a0f] border border-white/[0.12] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-[#38B34A] focus:ring-1 focus:ring-[#38B34A] transition-all resize-y min-h-[110px]"
                    />
                  </div>

                  {/* Send Message Button: Solid vibrant brand green with black text and mail icon */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#38B34A] hover:bg-[#32a843] active:scale-[0.99] text-slate-950 font-bold text-xs sm:text-[13.5px] flex items-center justify-center gap-2 shadow-[0_4px_18px_rgba(56,179,74,0.25)] transition-all cursor-pointer disabled:opacity-50 min-h-[46px]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Mail className="w-4 h-4 stroke-[2.4]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
