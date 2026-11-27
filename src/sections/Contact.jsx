import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/portfolioData";

function GitHubIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState({ text: "", error: false });

  function handleCopyEmail() {
    const finish = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    const fallbackCopy = () => {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore fallback copy error
      }
      document.body.removeChild(textarea);
      finish();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(profile.email).then(finish).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setFeedback({
        text: "Please enter your name, email address, and message.",
        error: true,
      });
      return;
    }

    setFeedback({
      text: `Opening mail client to ${profile.email}.`,
      error: false,
    });

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-lena-cobalt text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6 pb-12 border-b border-white/20 reveal-up">
          <p className="font-mono text-xs uppercase tracking-widest text-white/80">
            05 / What&apos;s Next? — Open to AI Pilot &amp; Automation Roles
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02]">
            Let&apos;s build
            <br />
            something <span className="text-outline-white">measurable.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-12 items-start">
          {/* Left: Direct Contact Endpoints */}
          <div className="lg:col-span-5 space-y-5 reveal-up">
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              Ready to contribute as an AI Pilot, Vibe Coding Specialist, or Automation Builder. Reach out directly by email, WhatsApp, or LinkedIn.
            </p>

            <div className="space-y-3">
              {/* Email + Copy Button */}
              <div className="p-4 rounded-card bg-white/10 border border-white/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                      Email
                    </div>
                    <div className="font-mono text-sm text-white truncate">
                      {profile.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[44px] px-3.5 py-2 rounded-control bg-white text-lena-ink font-mono text-xs font-semibold hover:bg-lena-bg inline-flex items-center gap-1.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-lena-emerald" strokeWidth={2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-card bg-white/10 border border-white/20 hover:bg-white/15 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                      Phone &amp; WhatsApp
                    </div>
                    <div className="font-mono text-sm text-white">
                      {profile.phone}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-white inline-flex items-center gap-1">
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </a>

              {/* Location */}
              <div className="p-4 rounded-card bg-white/10 border border-white/20 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                    Location
                  </div>
                  <div className="text-sm text-white font-medium">
                    {profile.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-control bg-white/10 border border-white/25 hover:bg-white/20 font-mono text-xs text-white inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-control bg-white/10 border border-white/25 hover:bg-white/20 font-mono text-xs text-white inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-control bg-white/10 border border-white/25 hover:bg-white/20 font-mono text-xs text-white inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Ideato.site</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Right: Crisp White-Card Message Composer */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-card bg-white text-lena-ink p-6 sm:p-8 shadow-xl space-y-5 reveal-up reveal-delay-1"
            noValidate
          >
            <div className="pb-4 border-b border-lena-border">
              <h3 className="text-xl font-bold text-lena-ink">
                Send a Direct Message
              </h3>
              <p className="text-sm text-lena-muted mt-1">
                Compose an inquiry directly to {profile.email}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-lena-muted mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-control bg-lena-bg border border-lena-border text-sm text-lena-ink placeholder:text-lena-muted focus:outline-none focus:border-lena-cobalt transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-lena-muted mb-2"
                >
                  Return Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-control bg-lena-bg border border-lena-border text-sm text-lena-ink placeholder:text-lena-muted focus:outline-none focus:border-lena-cobalt transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-lena-muted mb-2"
              >
                Project or Role Brief
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your automation goals, team workflow, or role..."
                className="w-full px-3.5 py-2.5 rounded-control bg-lena-bg border border-lena-border text-sm text-lena-ink placeholder:text-lena-muted focus:outline-none focus:border-lena-cobalt transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <button type="submit" className="btn-cobalt">
                <span>Send Message</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </button>

              {feedback.text && (
                <p
                  role="status"
                  className={`font-mono text-xs ${
                    feedback.error ? "text-red-600" : "text-emerald-700"
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
