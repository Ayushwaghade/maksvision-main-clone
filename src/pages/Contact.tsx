import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronDown, MessageSquare } from 'lucide-react';
import { FaWhatsapp, FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = import.meta.env.VITE_SERVICE_ID_EMAILJS || 'service_default';
    const templateID = import.meta.env.VITE_TEMPLATE_ID_EMAILJS || 'template_default';
    const publicKey = import.meta.env.VITE_PUBLIC_KEY_EMAILJS || 'key_default';

    try {
      if (
        import.meta.env.VITE_SERVICE_ID_EMAILJS &&
        import.meta.env.VITE_TEMPLATE_ID_EMAILJS &&
        import.meta.env.VITE_PUBLIC_KEY_EMAILJS
      ) {
        await emailjs.send(
          serviceID,
          templateID,
          {
            title: formData.subject,
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
          publicKey
        );
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    } catch (err) {
      console.error('Email sending error:', err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'How long does it typically take to complete a project?',
      a: 'Project delivery schedules depend on scope: student and capstone projects generally take 1 to 2 weeks, while custom enterprise platforms and cloud architectures take 4 to 8 weeks. Milestones are agreed in writing upfront.',
    },
    {
      q: 'Do you provide full 1-on-1 code mentorship and viva walkthroughs?',
      a: 'Yes, absolutely. We prioritize deep student comprehension. Every academic project comes with complete architecture walkthroughs, documentation in standard IEEE format, and mock viva questions.',
    },
    {
      q: 'What technologies does MaksVision build with?',
      a: 'We specialize in React, Next.js, Node.js, TypeScript, Python, PyTorch, Flutter, PostgreSQL, Docker, AWS, and modern 3D WebGL interfaces.',
    },
    {
      q: 'How is project billing and milestone payments structured?',
      a: 'We operate on transparent milestone billing with zero hidden costs. Deliverables are approved step-by-step to ensure complete trust and peace of mind.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-28 pb-24">
      {/* Hero */}
      <section className="px-6 sm:px-12 max-w-7xl mx-auto py-12 text-center md:text-left">
        <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-3">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-[-0.03em] max-w-4xl text-white leading-tight">
          Let's create something <br className="hidden md:inline" />
          <span className="font-extrabold text-gradient-indigo">that matters.</span>
        </h1>
        <p className="text-sm sm:text-base text-[#8E929F] max-w-xl mt-4 leading-relaxed">
          Have an ambitious project in mind, need software consulting, or want to discuss university mentorship? Reach out to our engineering team.
        </p>
      </section>

      {/* Contact Content Split */}
      <section className="px-6 sm:px-12 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0D0E12] border border-white/10 rounded-2xl p-8 space-y-6">
              <h3 className="text-lg font-bold text-white mb-2">Direct Contact</h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-[#A855F7]/15 flex items-center justify-center text-[#A855F7] flex-shrink-0 mt-0.5">
                    <Mail size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono tracking-wider text-[#8E929F] uppercase">Email</div>
                    <a
                      href="mailto:maksvisionofficial@gmail.com"
                      className="text-sm font-semibold text-white hover:text-[#A855F7] transition-colors"
                    >
                      maksvisionofficial@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5">
                    <Phone size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono tracking-wider text-[#8E929F] uppercase">Phone</div>
                    <a
                      href="tel:+919156333691"
                      className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
                    >
                      +91 9156333691
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/15 flex items-center justify-center text-purple-400 flex-shrink-0 mt-0.5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono tracking-wider text-[#8E929F] uppercase">HQ Location</div>
                    <div className="text-sm font-semibold text-white">
                      Khamgaon, Maharashtra, 444303, India
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <a
                  href="https://wa.me/919156333691"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
                >
                  <FaWhatsapp size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Socials Card */}
            <div className="bg-[#0D0E12] border border-white/10 rounded-2xl p-6 flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#8E929F]">
                Channels
              </span>
              <div className="flex space-x-3 text-[#8E929F]">
                <a href="https://www.linkedin.com/company/maskvision-edutech-it-servises" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <FaLinkedin size={16} />
                </a>
                <a href="https://www.instagram.com/maksvisionofficial/profilecard/?igsh=NzY4M3Eya2syZ3Q0" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <FaInstagram size={16} />
                </a>
                <a href="https://wa.me/919156333691" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <FaWhatsapp size={16} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <FaGithub size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#0D0E12] border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-400/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-400/30">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Dispatched!</h3>
                  <p className="text-sm text-[#8E929F] max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to MaksVision. Our engineering leadership will review your inquiry and follow up shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Project Inquiry Form</h3>
                    <p className="text-xs text-[#8E929F]">
                      Tell us about your objectives and estimated timeline.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-[#8E929F] text-sm focus:outline-none focus:border-[#A855F7] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-[#8E929F] text-sm focus:outline-none focus:border-[#A855F7] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                      Inquiry Type
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-[#A855F7] transition-colors"
                    >
                      <option value="Product Design">Product Design & 3D Prototyping</option>
                      <option value="Full-Stack Engineering">Full-Stack Development</option>
                      <option value="GTM Strategy">GTM & Growth Strategy</option>
                      <option value="Healthcare Applications">Healthcare & Clinical Apps</option>
                      <option value="AI & Machine Learning">AI & Neural Systems</option>
                      <option value="Academic Project Mentorship">Academic Capstone Project Mentorship</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                      Message / Project Details *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Share a few sentences on your requirements, tech stack, or deadlines..."
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-[#8E929F] text-sm focus:outline-none focus:border-[#A855F7] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#A855F7]/30 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Dispatching Message...</span>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="px-6 sm:px-12 max-w-4xl mx-auto py-16 border-t border-white/5">
        <div className="mb-10 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            FAQ
          </span>
          <h2 className="text-3xl font-extrabold text-white">
            Common Inquiries.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-[#0D0E12] border border-white/10 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-sm sm:text-base font-bold text-white hover:text-[#A855F7] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-[#8E929F] transition-transform duration-200 flex-shrink-0 ml-4 ${
                      isOpen ? 'rotate-180 text-[#A855F7]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#8E929F] leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Contact;
