import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  const [lightboxCert, setLightboxCert] = useState(null);

  const featuredCert =
    certifications.find((cert) => cert.featured) || certifications[0];
  const visualCerts = certifications.filter(
    (cert) => cert.id !== featuredCert.id && Boolean(cert.image)
  );
  const textCerts = certifications.filter(
    (cert) => cert.id !== featuredCert.id && !cert.image
  );

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setLightboxCert(null);
      }
    }
    if (lightboxCert) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxCert]);

  return (
    <section
      id="certifications"
      className="py-20 md:py-28 bg-lena-bg border-t border-lena-border text-lena-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 reveal-up">
          <p className="font-mono text-xs uppercase tracking-widest text-lena-cobalt mb-2">
            04 / Verified Credentials
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-lena-ink">
            Certifications
          </h2>
          <p className="text-lena-muted text-base mt-2 max-w-2xl">
            Verified credentials across Anthropic Claude APIs, AI tooling, prompt engineering, and business data operations.
          </p>
        </div>

        {/* Featured Card: be10x AI Tools & Claude Workshop */}
        <div className="rounded-card bg-lena-stone border border-lena-border p-6 sm:p-8 mb-6 reveal-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxCert(featuredCert)}
                className="group block w-full overflow-hidden rounded-control border border-lena-border bg-lena-bg focus-ring text-left"
                aria-label={`View full ${featuredCert.title} certificate`}
              >
                <div className="overflow-hidden bg-white">
                  <img
                    src={featuredCert.image}
                    alt={`${featuredCert.title} verified certificate`}
                    className="block w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="border-t border-lena-border bg-lena-bg px-4 py-2.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-lena-ink">
                    {featuredCert.issuer} Verified Credential
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-lena-cobalt font-medium">
                    <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Enlarge</span>
                  </span>
                </div>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs px-2.5 py-1 rounded-tag bg-lena-cobalt/10 border border-lena-cobalt/30 text-lena-cobalt font-medium">
                  Featured Credential
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-tag bg-lena-bg border border-lena-border text-lena-ink tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-lena-muted" strokeWidth={1.5} />
                  <span>{featuredCert.date}</span>
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-lena-ink tracking-tight">
                  {featuredCert.title}
                </h3>
                <p className="font-mono text-xs text-lena-muted mt-1">
                  Issued by {featuredCert.issuer}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-xs uppercase tracking-wider text-lena-muted">
                  Verified Capabilities
                </div>
                <ul className="space-y-2">
                  {featuredCert.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-lena-ink"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-lena-cobalt shrink-0 mt-1"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setLightboxCert(featuredCert)}
                  className="btn-cobalt text-xs"
                >
                  <span>View Certificate</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2 Visual Anthropic Certificates */}
        {visualCerts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {visualCerts.map((cert, idx) => (
              <div
                key={cert.id}
                className={`rounded-card bg-lena-stone border border-lena-border p-5 sm:p-6 flex flex-col justify-between gap-5 reveal-up reveal-delay-${
                  (idx % 2) + 1
                }`}
              >
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setLightboxCert(cert)}
                    className="group block w-full overflow-hidden rounded-control border border-lena-border bg-lena-bg focus-ring text-left"
                    aria-label={`View full ${cert.title} certificate`}
                  >
                    <div className="overflow-hidden bg-white aspect-[4/3]">
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate issued to Deepak Kumar`}
                        className="block w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="border-t border-lena-border bg-lena-bg px-4 py-2.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-lena-ink truncate">
                        {cert.issuer} &middot; ID {cert.credentialId}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-lena-cobalt font-medium shrink-0">
                        <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Enlarge</span>
                      </span>
                    </div>
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] px-2.5 py-1 rounded-tag bg-lena-cobalt/10 border border-lena-cobalt/30 text-lena-cobalt font-medium">
                        {cert.issuer} Verified
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-tag bg-lena-bg border border-lena-border text-lena-ink tabular-nums">
                        <Calendar className="w-3 h-3 text-lena-muted" strokeWidth={1.5} />
                        <span>{cert.date}</span>
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-lena-ink tracking-tight">
                      {cert.title}
                    </h3>
                    {cert.highlights?.[0] && (
                      <p className="text-sm text-lena-muted mt-1.5 leading-relaxed">
                        {cert.highlights[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-lena-border">
                  <button
                    type="button"
                    onClick={() => setLightboxCert(cert)}
                    className="btn-cobalt text-xs"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3.5 py-2 rounded-control border border-lena-border bg-lena-bg hover:border-lena-ink text-xs font-mono text-lena-ink inline-flex items-center gap-1.5 transition-colors focus-ring"
                    >
                      <span>Verify Link</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Remaining Text Certifications in Balanced 2-Col Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {textCerts.map((cert, idx) => (
            <div
              key={cert.id}
              className={`rounded-card bg-lena-stone border border-lena-border p-6 flex flex-col justify-between hover:border-lena-ink/40 transition-colors reveal-up reveal-delay-${
                (idx % 2) + 1
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-9 h-9 rounded-control bg-lena-bg border border-lena-border flex items-center justify-center text-lena-cobalt">
                    <Award className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-tag bg-lena-bg border border-lena-border text-lena-emerald font-medium">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-lena-ink leading-snug">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs text-lena-muted mt-1.5">
                  {cert.issuer}
                </p>
              </div>

              {cert.highlights?.length > 0 && (
                <p className="text-xs sm:text-sm text-lena-muted mt-4 pt-4 border-t border-lena-border leading-relaxed">
                  {cert.highlights[0]}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Certificate Lightbox Modal */}
      {lightboxCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxCert(null);
          }}
        >
          <div className="w-full max-w-3xl rounded-panel bg-lena-bg border border-lena-border overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-lena-border bg-lena-stone">
              <div>
                <h3
                  id="cert-lightbox-title"
                  className="text-base sm:text-lg font-bold text-lena-ink"
                >
                  {lightboxCert.title}
                </h3>
                <p className="font-mono text-xs text-lena-muted mt-0.5">
                  {lightboxCert.issuer} · {lightboxCert.date}
                  {lightboxCert.credentialId ? ` · ID ${lightboxCert.credentialId}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {lightboxCert.verifyUrl && (
                  <a
                    href={lightboxCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-3 py-1.5 rounded-control border border-lena-border bg-lena-bg hover:border-lena-ink text-xs font-mono text-lena-ink inline-flex items-center gap-1.5 transition-colors focus-ring"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="touch-target rounded-control border border-lena-border bg-lena-bg text-lena-ink hover:border-lena-ink focus-ring"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 bg-lena-stone flex items-center justify-center">
              <img
                src={lightboxCert.image}
                alt={`${lightboxCert.title} certificate`}
                className="w-full max-h-[75vh] object-contain rounded-control border border-lena-border bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
