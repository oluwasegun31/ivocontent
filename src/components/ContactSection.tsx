import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import SectionHeader from "./SectionHeader";
import { ContactMessage, Subscriber } from "../types";
import { Send, Mail, MapPin, Check, Sparkles, Inbox } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [sentMessages, setSentMessages] = useState<ContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  // Load existing user transmissions from localStorage
  useEffect(() => {
    const storedMessages = localStorage.getItem("portfolio_messages");
    if (storedMessages) {
      setSentMessages(JSON.parse(storedMessages));
    }
    const storedSubs = localStorage.getItem("portfolio_subscribers");
    if (storedSubs) {
      setSubscribers(JSON.parse(storedSubs));
    }
  }, []);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const newMessage: ContactMessage = {
      id: Math.random().toString(36).substring(7),
      name,
      email,
      subject: subject || "General Inquiry",
      message,
      date: new Date().toLocaleDateString(),
    };

    const nextMessages = [newMessage, ...sentMessages];
    setSentMessages(nextMessages);
    localStorage.setItem("portfolio_messages", JSON.stringify(nextMessages));

    setFormSubmitted(true);

    // Reset fields
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    const newSubscriber: Subscriber = {
      id: Math.random().toString(36).substring(7),
      email: newsletterEmail,
      date: new Date().toLocaleDateString(),
    };

    // Duplicate check
    const isAlreadySubbed = subscribers.some(
      (s) => s.email === newsletterEmail,
    );
    if (!isAlreadySubbed) {
      const nextSubs = [newSubscriber, ...subscribers];
      setSubscribers(nextSubs);
      localStorage.setItem("portfolio_subscribers", JSON.stringify(nextSubs));
    }

    setNewsletterSubscribed(true);
    setNewsletterEmail("");

    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  const removeMessage = (id: string) => {
    const list = sentMessages.filter((m) => m.id !== id);
    setSentMessages(list);
    localStorage.setItem("portfolio_messages", JSON.stringify(list));
  };

  return (
    <section
      id="contact"
      className="py-24 border-t border-copper-gold/10 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          index="04"
          title="Direct Collaboration Channels"
          subtitle="Reach out to initiate commission projects, brand campaign scheduling, or join the literary newsletter distribution list."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quick Contacts & Newsletter (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col text-left space-y-10">
            {/* Reach Info */}
            <div className="space-y-6">
              <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-copper-gold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-terracotta" />
                OFFICE LOCATION & REACH
              </h4>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-warm-sand text-charcoal-dark rounded-xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[8px] text-charcoal-dark/50 uppercase leading-none">
                      Direct Email
                    </span>
                    <a
                      href="mailto:collab@arisgrey.com"
                      className="font-sans text-xs hover:text-terracotta text-charcoal-dark mt-1 font-medium select-all"
                    >
                      Ibeauchioluchi96@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-warm-sand text-charcoal-dark rounded-xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[8px] text-charcoal-dark/50 uppercase leading-none">
                      Headquarters
                    </span>
                    <span className="font-sans text-xs text-charcoal-dark mt-1 font-medium">
                      Remote / FCT Abuja, Nigeria
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter Subscription Box */}
            <div className="p-6 rounded-lg bg-warm-sand/30 border border-copper-gold/10 hidden">
              <span className="font-mono text-[9px] uppercase tracking-widest text-terracotta font-bold block mb-2">
                // CREATIVE LETTERS
              </span>
              <h5 className="font-display font-medium text-md text-charcoal-dark uppercase tracking-wide mb-2">
                Behind the Lens Newsletter
              </h5>
              <p className="font-sans text-xs text-charcoal-dark/65 leading-relaxed mb-6">
                Receive monthly visual essays, camera setup reviews, and
                color-grading case studies delivered straight to your email
                inbox. No spam.
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="flex gap-2 w-full"
              >
                <input
                  type="email"
                  placeholder="Enter email address"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-grow p-3 bg-white border border-copper-gold/15 outline-none rounded-xs placeholder-charcoal-dark/40 font-sans text-xs focus:border-terracotta transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 bg-charcoal-dark text-warm-cream font-display text-[10px] tracking-wider uppercase hover:bg-terracotta rounded-xs transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>

              <AnimatePresence>
                {newsletterSubscribed && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 flex items-center gap-1.5 text-emerald-600 font-mono text-[9px] uppercase tracking-wider"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Subscription Logged Successfully!
                  </motion.div>
                )}
              </AnimatePresence>

              {subscribers.length > 0 && (
                <div className="mt-4 pt-3 border-t border-copper-gold/10 flex justify-between text-charcoal-dark/55 font-mono text-[8px] uppercase">
                  <span>Current Local Subscribers:</span>
                  <span className="text-terracotta font-semibold">
                    {subscribers.length} Registered
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Secure Contact Inquiry Form & Receipts (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-8 rounded-xl bg-charcoal-dark text-warm-cream border border-copper-gold/15 flex flex-col text-left">
              <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-copper-gold mb-6 flex items-center gap-2">
                <Send className="w-4 h-4 text-terracotta" />
                INITIATE DIRECT INQUIRY
              </h4>

              <form onSubmit={handleMessageSubmit} className="space-y-5 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-mono text-[8px] text-warm-cream/50 uppercase tracking-widest mb-2 font-bold">
                      Creative Partner Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Connor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="p-3 bg-white/5 border border-white/10 text-white rounded-xs focus:border-terracotta outline-none text-xs transition-colors placeholder-white/20"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="font-mono text-[8px] text-warm-cream/50 uppercase tracking-widest mb-2 font-bold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@platform.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="p-3 bg-white/5 border border-white/10 text-white rounded-xs focus:border-terracotta outline-none text-xs transition-colors placeholder-white/20"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="font-mono text-[8px] text-warm-cream/50 uppercase tracking-widest mb-2 font-bold">
                    Primary Project Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Commercial Video Campaign Strategy"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="p-3 bg-white/5 border border-white/10 text-white rounded-xs focus:border-terracotta outline-none text-xs transition-colors placeholder-white/20"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-mono text-[8px] text-warm-cream/50 uppercase tracking-widest mb-2 font-bold">
                    Narrative Summary & Spec Requirements *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your story, timeline requirements, and budget framework..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="p-3 bg-white/5 border border-white/10 text-white rounded-xs focus:border-terracotta outline-none text-xs transition-colors resize-none placeholder-white/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-terracotta hover:bg-copper-gold text-white font-display text-[11px] tracking-widest uppercase transition-colors rounded-xs flex items-center justify-center gap-2 cursor-pointer font-semibold"
                >
                  Transmit Encrypted Inquiry
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 p-4 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-sans text-xs flex items-center gap-2.5 leading-normal"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Inquiry Transmission Logged! Your inquiry was added below
                      to your Local Receipts Inbox instantly.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Interactive Local Inbox Receipts (Simulated Secure Backend Transmissions) */}
            {sentMessages.length > 0 && (
              <div
                id="local-inbox-receipts"
                className="p-6 rounded-xl bg-warm-sand/40 border border-copper-gold/15 flex flex-col text-left"
              >
                <h5 className="font-display font-semibold text-[10px] uppercase text-charcoal-dark tracking-wider mb-4 flex items-center gap-1.5">
                  <Inbox className="w-4 h-4 text-terracotta" />
                  Your Local Inquiry Receipts Inbox ({sentMessages.length})
                </h5>

                <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                  {sentMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-4 rounded bg-white border border-copper-gold/10 relative"
                    >
                      <button
                        onClick={() => removeMessage(msg.id)}
                        className="absolute top-2 right-2 text-charcoal-dark/40 hover:text-terracotta text-[10px] font-mono"
                        title="Delete Copy"
                      >
                        [Dismiss]
                      </button>
                      <div className="flex flex-col text-left">
                        <span className="font-mono text-[8px] text-terracotta font-semibold">
                          RECEIPT ID: #{msg.id.toUpperCase()} • {msg.date}
                        </span>
                        <span className="font-display font-bold text-xs text-charcoal-dark uppercase mt-0.5">
                          {msg.subject}
                        </span>
                        <p className="font-sans text-xs text-charcoal-dark/70 mt-2 whitespace-pre-line leading-relaxed italic">
                          "{msg.message}"
                        </p>
                        <div className="mt-3 pt-2 border-t border-copper-gold/5 flex justify-between text-[9px] text-charcoal-dark/50 font-mono">
                          <span>From: {msg.name}</span>
                          <span>Email: {msg.email}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
