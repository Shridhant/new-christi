"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Send, CheckCircle, Clock } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border bg-transparent focus:border-[var(--gold)]";

const INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "Aoyimti, Dimapur – 797115\nNagaland, India",
    href: "https://maps.app.goo.gl/J59m45PZf6su7bP77",
    linkText: "View on Google Maps",
  },
  { icon: Phone,    label: "Phone",    value: "+91 9436211550",               href: "tel:+919436211550" },
  { icon: Mail,     label: "Email",    value: "cmhssdimapur@gmail.com",       href: "mailto:cmhssdimapur@gmail.com" },
  { icon: Facebook, label: "Facebook", value: "facebook.com/christinamemorialschool", href: "https://www.facebook.com/christinamemorialschool", external: true },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: "var(--bg-light)" }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-start">

        {/* ── Left — headline + contact info ── */}
        <div>
          <BlurFade delay={0}>
            <span className="gold-label">Get In Touch</span>
            <h2
              className="font-display font-700 mb-6"
              style={{ fontSize: "var(--text-2xl)", color: "var(--text-primary)", lineHeight: 1.08 }}
            >
              We&apos;d love to hear from you.
            </h2>
          </BlurFade>
          <BlurFade delay={0.1}>
            <p className="copy-body mb-8 max-w-sm">
              Have a question about admissions, school life, or our academic programme? Reach out
              and our team will respond within one working day.
            </p>
          </BlurFade>

          {/* Contact info rows */}
          <BlurFade delay={0.15}>
            <div className="flex flex-col gap-3">
              {INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="group flex items-start gap-4 rounded-[1.1rem] border px-5 py-4 transition-colors hover:border-[var(--border-gold)]"
                    style={{ borderColor: "var(--border)", background: "var(--bg)" }}
                  >
                    <div
                      className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
                      style={{ background: "var(--gold-bg)", border: "1px solid var(--border-gold)" }}
                    >
                      <Icon className="h-4 w-4" style={{ color: "var(--gold)" }} />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-0.5" style={{ color: "var(--text-muted)" }}>
                        {item.label}
                      </p>
                      <p
                        className="text-[0.94rem] leading-[1.65] group-hover:text-[var(--gold)] transition-colors whitespace-pre-line"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.value}
                      </p>
                      {item.linkText && (
                        <p className="text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>
                          {item.linkText} →
                        </p>
                      )}
                    </div>
                  </a>
                );
              })}

              {/* Hours pill */}
              <div
                className="flex items-center gap-4 rounded-[1.1rem] border px-5 py-4"
                style={{ borderColor: "var(--border)", background: "var(--bg)" }}
              >
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(30,48,140,0.07)", border: "1px solid var(--border)" }}
                >
                  <Clock className="h-4 w-4" style={{ color: "var(--cta-bg)" }} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-0.5" style={{ color: "var(--text-muted)" }}>
                    Office Hours
                  </p>
                  <p className="text-[0.94rem]" style={{ color: "var(--text-secondary)" }}>
                    Mon – Fri &nbsp;·&nbsp; 8:30 AM – 2:30 PM
                  </p>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* ── Right — form ── */}
        <BlurFade delay={0.12}>
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-5 rounded-[1.75rem] border px-8 py-14"
              style={{ borderColor: "var(--border)", background: "var(--bg)" }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: "var(--gold-bg)", border: "1px solid var(--border-gold)" }}
              >
                <CheckCircle className="w-7 h-7" style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <h3 className="font-display font-700 text-xl mb-2" style={{ color: "var(--text-primary)" }}>
                  Message Received
                </h3>
                <p className="text-[0.97rem] leading-[1.8] max-w-xs" style={{ color: "var(--text-secondary)" }}>
                  Thank you for reaching out. Our team will contact you within one working day.
                </p>
              </div>
              <button
                onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", message: "" }); }}
                className="btn-outline text-sm"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <div
              className="rounded-[1.75rem] border p-7 md:p-8"
              style={{ borderColor: "var(--border)", background: "var(--bg)" }}
            >
              <p className="font-display font-700 text-xl mb-1" style={{ color: "var(--text-primary)" }}>
                Send a message
              </p>
              <p className="text-[0.9rem] mb-7" style={{ color: "var(--text-muted)" }}>
                We&apos;ll get back to you within one working day.
              </p>

              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-semibold mb-1.5" style={{ color: "var(--text-muted)" }}>
                      Full Name
                    </label>
                    <input
                      name="name" value={form.name} onChange={handle}
                      placeholder="Your name"
                      className={cn(inputClass, "border-[var(--border)]")}
                      style={{ color: "var(--text-primary)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-semibold mb-1.5" style={{ color: "var(--text-muted)" }}>
                      Phone
                    </label>
                    <input
                      name="phone" value={form.phone} onChange={handle}
                      placeholder="+91 XXXXX XXXXX"
                      className={cn(inputClass, "border-[var(--border)]")}
                      style={{ color: "var(--text-primary)" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-semibold mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Email
                  </label>
                  <input
                    name="email" value={form.email} onChange={handle}
                    type="email" placeholder="you@example.com"
                    className={cn(inputClass, "border-[var(--border)]")}
                    style={{ color: "var(--text-primary)" }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-semibold mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Message
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handle}
                    rows={4} placeholder="Your enquiry or message..."
                    className={cn(inputClass, "border-[var(--border)] resize-none")}
                    style={{ color: "var(--text-primary)" }}
                  />
                </div>
                <button onClick={submit} disabled={loading} className="btn-gold justify-center mt-1">
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <><Send className="w-4 h-4" /> Send Message</>
                  )}
                </button>
              </div>
            </div>
          )}
        </BlurFade>
      </div>
    </section>
  );
}
