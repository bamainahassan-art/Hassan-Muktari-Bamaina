import { useState, useEffect } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Pencil, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const LINKEDIN_STORAGE_KEY = 'hmb_linkedin_url';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [linkedinUrl, setLinkedinUrl] = useState<string>('');
  const [editingLinkedin, setEditingLinkedin] = useState(false);
  const [linkedinInput, setLinkedinInput] = useState('');
  const [linkedinError, setLinkedinError] = useState('');

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LINKEDIN_STORAGE_KEY);
      if (saved) {
        setLinkedinUrl(saved);
        setLinkedinInput(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSaveLinkedin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = linkedinInput.trim();
    if (!trimmed) {
      setLinkedinUrl('');
      setEditingLinkedin(false);
      setLinkedinError('');
      try {
        window.localStorage.removeItem(LINKEDIN_STORAGE_KEY);
      } catch {
        // Ignore
      }
      return;
    }

    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;

    try {
      const parsed = new URL(normalized);
      if (!parsed.hostname.includes('.')) {
        setLinkedinError('Enter a valid LinkedIn profile URL.');
        return;
      }
      setLinkedinUrl(parsed.toString());
      setLinkedinInput(parsed.toString());
      setEditingLinkedin(false);
      setLinkedinError('');
      window.localStorage.setItem(LINKEDIN_STORAGE_KEY, parsed.toString());
    } catch {
      setLinkedinError('Enter a valid URL (e.g. linkedin.com/in/username).');
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormNotice('Please enter your name and message before opening your email client.');
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hello Hassan,\n\n${message.trim()}\n\nBest regards,\n${senderName.trim()}`
    );
    setFormNotice('Opening your default email client with your drafted message.');
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="bg-[#101D36] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#E2B74B]">
              Let&apos;s Connect
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-4xl">
              Start a{' '}
              <em className="font-medium italic text-[#E2B74B]">conversation.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              For professional enquiries, collaboration and networking, you can reach me through the contact details below.
            </p>

            <div className="mt-10 divide-y divide-white/12 border-y border-white/12">
              {/* Email Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B74B] rounded-sm"
                >
                  <span className="block text-xs font-medium tracking-wider text-slate-400">
                    Email
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 font-serif text-lg font-medium text-white group-hover:text-[#E2B74B] transition-colors sm:text-xl">
                    <span className="truncate">{PROFILE.email}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E2B74B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="group min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B74B] rounded-sm"
                >
                  <span className="block text-xs font-medium tracking-wider text-slate-400">
                    Phone
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 font-serif text-lg font-medium tabular-nums text-white group-hover:text-[#E2B74B] transition-colors sm:text-xl">
                    <span>{PROFILE.phoneDisplay}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E2B74B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Interactive Link / Editor */}
              <div className="py-5">
                {!editingLinkedin ? (
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-medium tracking-wider text-slate-400">
                        LinkedIn
                      </span>
                      {linkedinUrl ? (
                        <a
                          href={linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-2 font-serif text-lg font-medium text-white hover:text-[#E2B74B] transition-colors truncate max-w-full"
                        >
                          <span className="truncate">{linkedinUrl.replace(/^https?:\/\//, '')}</span>
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-1 font-serif text-lg font-medium text-slate-300">
                          LinkedIn profile not yet linked
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLinkedinError('');
                        setEditingLinkedin(true);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{linkedinUrl ? 'Edit URL' : 'Add URL'}</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSaveLinkedin} className="space-y-3">
                    <label
                      htmlFor="linkedin-url-input"
                      className="block text-xs font-medium tracking-wider text-slate-300"
                    >
                      LinkedIn Profile URL
                    </label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        id="linkedin-url-input"
                        type="text"
                        value={linkedinInput}
                        onChange={(e) => setLinkedinInput(e.target.value)}
                        placeholder="https://linkedin.com/in/hassan-bamaina"
                        className="min-h-[42px] flex-1 rounded-md border border-white/20 bg-[#0A1324] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#E2B74B] focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="min-h-[42px] rounded-md bg-[#C99A2E] px-4 py-2 text-xs font-semibold text-[#0A1324] hover:bg-[#D9AB3E] transition-colors whitespace-nowrap"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingLinkedin(false)}
                          className="min-h-[42px] rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                    {linkedinError && (
                      <p className="text-xs text-amber-300">{linkedinError}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleComposeSubmit}
              className="rounded-xl border border-white/12 bg-[#142340] p-6 sm:p-8"
            >
              <h3 className="font-serif text-xl font-semibold text-white">
                Send a direct message
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Draft an inquiry below to open a pre-addressed email to {PROFILE.email}.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full name or organisation"
                    className="mt-1.5 w-full min-h-[44px] rounded-md border border-white/15 bg-[#0A1324] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E2B74B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="inquiry-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Collaboration, programme analysis, or networking"
                    className="mt-1.5 w-full min-h-[44px] rounded-md border border-white/15 bg-[#0A1324] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E2B74B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of your enquiry..."
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0A1324] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E2B74B] focus:outline-none"
                  />
                </div>
              </div>

              {formNotice && (
                <p className="mt-4 text-xs text-[#E2B74B]" role="status">
                  {formNotice}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#C99A2E] px-5 py-2.5 text-sm font-semibold text-[#0A1324] hover:bg-[#D9AB3E] transition-colors sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
