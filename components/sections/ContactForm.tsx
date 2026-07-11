"use client";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const services = ["Architecture Design", "Interior Design", "Custom Carpentry", "Modular Kitchen", "False Ceiling", "Commercial Fitout", "Other"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-20">
        <CheckCircle2 size={48} className="text-bronze-400 mb-5" />
        <h3 className="font-display text-charcoal-900 text-3xl font-light mb-3">Thank You, {form.name}!</h3>
        <p className="font-body text-charcoal-500 text-base max-w-sm">
          We've received your enquiry and will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-charcoal-100 p-10 shadow-sm">
      <h3 className="font-display text-charcoal-900 text-3xl font-light mb-2">Send an Enquiry</h3>
      <p className="font-body text-charcoal-400 text-sm mb-8">Free consultation · No obligation</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-charcoal-400 mb-2">Full Name *</label>
            <input
              type="text" name="name" required value={form.name} onChange={handleChange}
              className="w-full border border-charcoal-200 focus:border-bronze-400 outline-none px-4 py-3 font-body text-sm text-charcoal-800 transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-charcoal-400 mb-2">Phone Number *</label>
            <input
              type="tel" name="phone" required value={form.phone} onChange={handleChange}
              className="w-full border border-charcoal-200 focus:border-bronze-400 outline-none px-4 py-3 font-body text-sm text-charcoal-800 transition-colors"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-charcoal-400 mb-2">Email Address</label>
          <input
            type="email" name="email" value={form.email} onChange={handleChange}
            className="w-full border border-charcoal-200 focus:border-bronze-400 outline-none px-4 py-3 font-body text-sm text-charcoal-800 transition-colors"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-charcoal-400 mb-2">Service Required *</label>
          <select
            name="service" required value={form.service} onChange={handleChange}
            className="w-full border border-charcoal-200 focus:border-bronze-400 outline-none px-4 py-3 font-body text-sm text-charcoal-800 bg-white transition-colors"
          >
            <option value="">Select a service</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-charcoal-400 mb-2">Project Details *</label>
          <textarea
            name="message" required value={form.message} onChange={handleChange} rows={5}
            className="w-full border border-charcoal-200 focus:border-bronze-400 outline-none px-4 py-3 font-body text-sm text-charcoal-800 resize-none transition-colors"
            placeholder="Tell us about your project — location, size, timeline, budget..."
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-bronze-500 hover:bg-bronze-600 text-ivory-50 font-body text-[11px] tracking-[0.18em] uppercase py-4 transition-all duration-300"
        >
          Send Enquiry <Send size={13} />
        </button>

        <p className="font-mono text-[9px] text-charcoal-400 text-center tracking-wide">
          Your information is safe with us. We do not share data with third parties.
        </p>
      </form>
    </div>
  );
}
