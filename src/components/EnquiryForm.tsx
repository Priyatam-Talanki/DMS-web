"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export default function EnquiryForm({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (honeypot.trim().length > 0) {
      setStatus("success");
      return;
    }

    if (name.trim().length < 2 || phone.replace(/\s+/g, "").length < 7) {
      setStatus("error");
      setErrorMsg(t.formErrorRequired);
      return;
    }

    const subject = `Enquiry from ${name.trim()} (${phone.trim()})`;
    const bodyLines = [
      `Name / Firm: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      "",
      "Message:",
      message.trim() || "Please get in touch."
    ];

    const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoHref;
    setStatus("success");
  };

  const handleWhatsApp = () => {
    const lines = [`Hello ${BUSINESS_INFO.name},`];
    if (name.trim()) lines.push(`Name / Firm: ${name.trim()}`);
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    if (message.trim()) lines.push(`Message: ${message.trim()}`);
    const url = `https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-3xl bg-white border border-steel-200 p-6 sm:p-9 shadow-plate max-w-3xl mx-auto">
      <h2 className="font-heading font-extrabold text-2xl text-navy-950 mb-1">
        {t.formHeading}
      </h2>
      <p className="text-sm sm:text-base text-steel-600 mb-6">{t.formSubtext}</p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company-website">Website</label>
          <input
            id="company-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-name" className="block text-sm font-extrabold text-navy-950 mb-1.5">
              {t.formName}
            </label>
            <input
              id="enq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-xl border-2 border-steel-300 bg-steel-50 focus:bg-white text-navy-950 font-medium focus:border-navy-800 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="enq-phone" className="block text-sm font-extrabold text-navy-950 mb-1.5">
              {t.formPhone}
            </label>
            <input
              id="enq-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-xl border-2 border-steel-300 bg-steel-50 focus:bg-white text-navy-950 font-medium focus:border-navy-800 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-sm font-extrabold text-navy-950 mb-1.5">
            {t.formEmail}
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[50px] px-4 py-2.5 rounded-xl border-2 border-steel-300 bg-steel-50 focus:bg-white text-navy-950 font-medium focus:border-navy-800 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enq-msg" className="block text-sm font-extrabold text-navy-950 mb-1.5">
            {t.formMessage}
          </label>
          <textarea
            id="enq-msg"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-steel-300 bg-steel-50 focus:bg-white text-navy-950 font-medium focus:border-navy-800 focus:outline-none"
          />
        </div>

        {status === "error" && (
          <p
            role="alert"
            className="p-4 rounded-xl bg-red-50 border border-red-300 text-red-900 text-sm font-bold"
          >
            {errorMsg}
          </p>
        )}

        {status === "success" && (
          <div
            role="status"
            className="p-4 rounded-xl bg-emerald-50 border border-emerald-400 text-emerald-950 text-sm font-bold flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t.formSuccess}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="submit"
            className="min-h-[54px] px-6 py-3 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-extrabold text-base inline-flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{t.formSubmitEmail}</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsApp}
            className="min-h-[54px] px-6 py-3 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white font-extrabold text-base inline-flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>{t.formSubmitWhatsapp}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
