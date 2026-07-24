import { useState } from "react";

const IconPin = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 2a11 11 0 0 0 5.5 5.5l2-2.5 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);
const IconMail = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

interface ContactDraft {
  name: string;
  email: string;
  message: string;
}

const blank: ContactDraft = { name: "", email: "", message: "" };

const inputClass =
  "w-full rounded-[3px] border border-line bg-linen px-3 py-2.5 font-sans text-sm text-ink placeholder:text-ink-soft/70 focus:border-walnut focus:outline-none";
const labelClass = "mb-1.5 block text-xs uppercase tracking-[0.06em] text-ink-soft";

export default function Contact() {
  const [draft, setDraft] = useState<ContactDraft>(blank);
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!draft.name || !draft.email || !draft.message) return;
    // Wire this up to your backend / email service (e.g. POST /api/contact).
    setSent(true);
    setDraft(blank);
  };

  return (
    <section id="contact" className="border-t border-line bg-linen-deep py-14">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-6 sm:px-4 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <div>
          <h2 className="mb-3.5 text-[30px]">Get in touch</h2>
          <p className="mb-6 max-w-[380px] leading-relaxed text-ink-soft">
            Have a question about a piece, a delivery, or a bulk order? Reach out — our team replies within one
            business day.
          </p>

          <div className="mb-[18px] flex items-start gap-3.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line bg-white">
              <IconPin />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] text-ink-soft">Showroom</div>
              <div className="text-sm font-medium">Mombasa Road, Opp. Parkside Towers, Nairobi</div>
            </div>
          </div>
          <div className="mb-[18px] flex items-start gap-3.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line bg-white">
              <IconPhone />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] text-ink-soft">Phone</div>
              <div className="text-sm font-medium">+254 700 000 000</div>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line bg-white">
              <IconMail />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] text-ink-soft">Email</div>
              <div className="text-sm font-medium">hello@msitu.co.ke</div>
            </div>
          </div>
        </div>

        <div className="rounded-card border border-line bg-white p-6">
          {sent && (
            <div className="mb-4 flex items-center gap-2.5 rounded-sm border border-sage bg-sage/10 px-3.5 py-3 text-sm text-sage">
              Message sent — we'll get back to you within a day.
            </div>
          )}
          <div className="mb-4 flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <label className={labelClass}>Your name</label>
              <input
                type="text"
                className={inputClass}
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                placeholder="Jane Wanjiru"
              />
            </div>
            <div className="flex-1">
              <label className={labelClass}>Email</label>
              <input
                type="text"
                className={inputClass}
                value={draft.email}
                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                placeholder="jane@example.com"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className={labelClass}>Message</label>
            <textarea
              className={`${inputClass} min-h-[110px] resize-y`}
              value={draft.message}
              onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
              placeholder="Tell us what you're looking for..."
            />
          </div>
          <button
            className="w-full rounded-full bg-ink py-3.5 text-center text-sm font-semibold text-linen transition-colors hover:bg-walnut-dark disabled:cursor-not-allowed disabled:opacity-50"
            onClick={submit}
            disabled={!draft.name || !draft.email || !draft.message}
          >
            Send message
          </button>
        </div>
      </div>
    </section>
  );
}
