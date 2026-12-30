import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const iconMap = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
};

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ onNotify }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [copiedId, setCopiedId] = useState(null);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name should be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please write a message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const formEndpoint =
    import.meta.env.VITE_CONTACT_FORM_ENDPOINT || siteConfig.contactForm.endpoint;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    try {
      if (formEndpoint) {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        // Local demo mode simulation until a live endpoint (e.g. Formspree) is added
        await new Promise((resolve) => setTimeout(resolve, 650));
      }

      setStatus('success');
      setErrors({});
    } catch {
      setStatus('error');
      onNotify?.('Could not send the message right now. Please try again later.');
    }
  };

  const handleCopy = async (social) => {
    try {
      await navigator.clipboard.writeText(social.displayValue);
      setCopiedId(social.id);
      onNotify?.(
        social.isPlaceholder
          ? `Copied placeholder (${social.displayValue}). Replace with your real ${social.label} in portfolioData.js.`
          : `Copied ${social.label} to clipboard!`
      );
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify?.(`Update ${social.label} inside src/data/portfolioData.js`);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="06 / Contact"
          title="Let's Connect and"
          highlight="Build Something Great."
          description={siteConfig.contactForm.description}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Editable Contact Cards */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  These cards currently hold editable placeholders so no personal details are fabricated. Update them anytime in{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-zinc-300">
                    portfolioData.js
                  </code>
                  .
                </p>

                <div className="mt-7 space-y-3">
                  {siteConfig.socialLinks.map((social) => {
                    const Icon = iconMap[social.id] || Mail;
                    const isCopied = copiedId === social.id;

                    return (
                      <div
                        key={social.id}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:border-indigo-400/30 hover:bg-white/[0.045]"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/12 to-violet-500/12 text-indigo-200">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                                {social.label}
                              </span>
                              {social.isPlaceholder && (
                                <span className="rounded-full border border-amber-400/20 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-amber-200/85">
                                  Placeholder
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 truncate text-sm text-zinc-200">
                              {social.displayValue}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(social)}
                          aria-label={`Copy ${social.label}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-indigo-400/35 hover:text-white"
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-400">
                <span className="font-medium text-zinc-200">Location:</span>{' '}
                {siteConfig.location} · Open to learning opportunities, student collaborations, and tech conversations.
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-7 sm:p-9">
              {status === 'success' ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Message validated &amp; ready!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thanks for reaching out, <span className="text-zinc-200">{form.name}</span>.
                    {formEndpoint
                      ? ' Your message has been submitted successfully.'
                      : ' This form is currently in preview mode — connect your Formspree or Web3Forms endpoint via VITE_CONTACT_FORM_ENDPOINT or src/data/portfolioData.js to receive live emails.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-secondary mt-7"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium tracking-wide text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Alex Sharma"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:bg-white/[0.05] ${
                          errors.name
                            ? 'border-rose-400/60 focus:border-rose-400'
                            : 'border-white/10 focus:border-indigo-400/60'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium tracking-wide text-zinc-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:bg-white/[0.05] ${
                          errors.email
                            ? 'border-rose-400/60 focus:border-rose-400'
                            : 'border-white/10 focus:border-indigo-400/60'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-medium tracking-wide text-zinc-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project collaboration, question, or hello"
                      aria-invalid={Boolean(errors.subject)}
                      className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:bg-white/[0.05] ${
                        errors.subject
                          ? 'border-rose-400/60 focus:border-rose-400'
                          : 'border-white/10 focus:border-indigo-400/60'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium tracking-wide text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me a bit about what you'd like to connect on..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:bg-white/[0.05] ${
                        errors.message
                          ? 'border-rose-400/60 focus:border-rose-400'
                          : 'border-white/10 focus:border-indigo-400/60'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit row */}
                  <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-[11.5px] text-zinc-500">
                      {formEndpoint
                        ? 'Messages are delivered directly via your configured endpoint.'
                        : 'Preview validation active — connect a live endpoint before deploying.'}
                    </p>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full shrink-0 sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'submitting' ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
