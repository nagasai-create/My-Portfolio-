import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SocialIcon } from './SocialIcon';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [mailtoNotice, setMailtoNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi Naga Sai,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setMailtoNotice(
      'Your default email client has been opened with this message pre-filled. Direct in-page submission requires connecting a backend or email service (such as Formspree or EmailJS).'
    );
  };

  const socialTargets = SOCIAL_LINKS.filter((s) =>
    ['LinkedIn', 'GitHub', 'YouTube'].includes(s.name)
  );

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#0B1F3A] border-t border-[#263B52]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Get in Touch"
          title="LET'S"
          serifAccent="Connect"
          subtitle="Have an opportunity, project or idea? Let's connect and create something meaningful."
        />

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-3"
          >
            {/* Email Card with Copy */}
            <div className="bg-[#071426] border border-[#263B52] hover:border-[#E87524]/55 transition-colors rounded-2xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-[#E87524]/15 border border-[#E87524]/40 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#E87524]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D8C3A5]/80">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block font-medium text-sm sm:text-[15px] text-[#F8F5EF] hover:text-[#E87524] transition-colors break-all mt-0.5"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B1F3A] border border-[#D8C3A5]/30 text-[#E9DDCB] hover:border-[#E87524] hover:text-[#F8F5EF] transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E87524]" />
                      <span className="text-[#E9DDCB]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-[#071426] border border-[#263B52] hover:border-[#D8C3A5]/45 transition-colors rounded-2xl p-4 flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-[#D8C3A5]/14 border border-[#D8C3A5]/35 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#E9DDCB]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D8C3A5]/80">
                  Location
                </p>
                <p className="font-medium text-sm sm:text-[15px] text-[#F8F5EF] mt-0.5">
                  {PROFILE.location}
                </p>
                <p className="text-xs text-[#B9C2CE] mt-1">
                  Open to remote, hybrid, and on-site opportunities.
                </p>
              </div>
            </div>

            {/* Social Profile Rows: LinkedIn, GitHub, YouTube */}
            <div className="space-y-2.5">
              {socialTargets.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#071426] border border-[#263B52] hover:border-[#E87524]/60 rounded-xl p-3.5 flex items-center justify-between gap-3 group transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#0B1F3A] border border-[#D8C3A5]/30 flex items-center justify-center text-[#E9DDCB] group-hover:text-[#E87524] group-hover:border-[#E87524]/50 transition-colors shrink-0">
                      <SocialIcon name={social.name} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#F8F5EF]">
                        {social.name}
                      </p>
                      <p className="text-[11px] text-[#B9C2CE] truncate">{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D8C3A5] group-hover:text-[#E87524] transition-colors shrink-0" />
                </a>
              ))}
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold btn-orange hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              <span>Send Direct Email</span>
            </a>
          </motion.div>

          {/* Right Editorial Contact Form (Honest mailto draft launcher) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-[#071426] border border-[#D8C3A5]/30 rounded-2xl p-5 sm:p-6 shadow-[0_24px_56px_-28px_rgba(0,0,0,0.6)]"
          >
            <div className="mb-4 pb-3.5 border-b border-[#263B52]">
              <h3 className="font-display text-xl font-bold text-[#E9DDCB]">
                Compose a Message
              </h3>
              <p className="text-xs sm:text-sm text-[#B9C2CE] mt-0.5">
                Complete the fields below to open a pre-filled email draft in your default mail client.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D8C3A5] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B1F3A] border border-[#263B52] text-sm text-[#F8F5EF] placeholder:text-[#6B7A8F] focus:border-[#E87524] focus:ring-1 focus:ring-[#E87524]/40 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D8C3A5] mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-[#0B1F3A] border border-[#263B52] text-sm text-[#F8F5EF] placeholder:text-[#6B7A8F] focus:border-[#E87524] focus:ring-1 focus:ring-[#E87524]/40 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#D8C3A5] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Data Analyst Opportunity / Collaboration"
                  className="w-full px-4 py-3 rounded-lg bg-[#0B1F3A] border border-[#263B52] text-sm text-[#F8F5EF] placeholder:text-[#6B7A8F] focus:border-[#E87524] focus:ring-1 focus:ring-[#E87524]/40 outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D8C3A5] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about the role, project, or question..."
                  className="w-full px-4 py-3 rounded-lg bg-[#0B1F3A] border border-[#263B52] text-sm text-[#F8F5EF] placeholder:text-[#6B7A8F] focus:border-[#E87524] focus:ring-1 focus:ring-[#E87524]/40 outline-none transition-colors resize-y"
                />
              </div>

              <div className="rounded-lg p-3.5 bg-[#0B1F3A]/85 border border-[#263B52] flex items-start gap-2.5 text-xs text-[#B9C2CE]">
                <Info className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  Direct backend form delivery is not connected yet. Submitting opens a pre-filled{' '}
                  <span className="font-mono text-[#E9DDCB]">mailto:</span> draft to{' '}
                  <span className="text-[#F8F5EF]">{PROFILE.email}</span>.
                </p>
              </div>

              {mailtoNotice && (
                <div
                  role="status"
                  className="rounded-lg p-3.5 bg-[#E87524]/14 border border-[#E87524]/45 text-xs text-[#F8F5EF] leading-relaxed"
                >
                  {mailtoNotice}
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold btn-orange hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Open Email Draft</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
