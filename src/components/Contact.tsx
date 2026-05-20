import React, { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, CheckCircle, Github, Twitter, Linkedin, Award, Users } from "lucide-react";

interface ContactProps {
  phone?: string;
  email?: string;
  address?: string;
  mapEmbedUrl?: string;
}

export default function Contact({ phone, email, address, mapEmbedUrl }: ContactProps) {
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const activePhone = phone || "+977-1-4112345 / 4112346";
  const activeEmail = email || "admissions@arniko.edu.np";
  const activeAddress = address || "Arniko Marg, Kathmandu, Nepal";
  const activeMapEmbedUrl = mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14130.565863266938!2d85.318281!3d27.7003444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a3b2b8e30b%3A0x7d60f4e44e262111!2sKathmandu%2044600!5e0!3m2!1sen!2snp!4v1716183536000!5m2!1sen!2snp";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !emailInput || !message) return;

    setIsSending(true);

    // Simulate sending progress
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      
      // Reset
      setName("");
      setEmailInput("");
      setSubject("");
      setMessage("");

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1200);
  };

  const contactInfos = [
    {
      icon: Phone,
      title: "Direct Admissions Line",
      value: activePhone,
      action: `tel:${activePhone.split("/")[0].trim()}`,
    },
    {
      icon: Mail,
      title: "Academic Office Email",
      value: activeEmail,
      action: `mailto:${activeEmail}`,
    },
    {
      icon: MapPin,
      title: "Academy Campus Coordinates",
      value: activeAddress,
      action: "https://maps.google.com",
    },
  ];

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
    { name: "GitHub", icon: Github, href: "https://github.com" },
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#0B1120] overflow-hidden">
      {/* Design Ambient Glow sphere bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold font-poppins tracking-[0.25em] uppercase text-accent-cyan"
          >
            Digital Inquiries
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F8FAFC] mt-2"
          >
            Connect With Administrative Officers
          </motion.h2>
          <p className="text-text-secondary mt-3 text-xs md:text-sm">
            Have any queries regarding scholarships, SEE scores compliance, practical schedules, or entrance routines? Contact us.
          </p>
        </div>

        {/* Form and Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Form, card format */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-8 rounded-2xl border-white/[0.04] shadow-2xl h-full flex flex-col justify-between">
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <h4 className="text-xs md:text-sm font-semibold tracking-wider font-poppins text-white uppercase mb-2">
                  Send Academic Query
                </h4>

                {/* Sender Name & Email Input Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-4xs font-bold tracking-wider uppercase text-text-secondary mb-1.5 font-poppins">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alok Bhandari"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 glass-input text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-4xs font-bold tracking-wider uppercase text-text-secondary mb-1.5 font-poppins">
                      Primary Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="example@yourmail.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full px-4 py-3 glass-input text-xs text-white"
                    />
                  </div>
                </div>

                {/* Inquiry Subject */}
                <div>
                  <label className="block text-4xs font-bold tracking-wider uppercase text-text-secondary mb-1.5 font-poppins">
                    Inquiry Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Scholarship Test Eligibility details"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 glass-input text-xs text-white"
                  />
                </div>

                {/* Inquiry Message */}
                <div>
                  <label className="block text-4xs font-bold tracking-wider uppercase text-text-secondary mb-1.5 font-poppins">
                    Elaborate Your Question
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details of your GPA and select program interest..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 glass-input text-xs text-white resize-none"
                  />
                </div>

                {/* Trigger Button with simulated feedback states */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-3xs font-bold uppercase tracking-widest hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSending ? (
                      <span>TRANSMITTING INQUIRY MODULES...</span>
                    ) : isSuccess ? (
                      <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-emerald-400" /> INQUIRY SENT SECURELY</span>
                    ) : (
                      <span className="flex items-center gap-1.5">TRANSMIT SECURE INQUIRY <Send className="w-3.5 h-3.5" /></span>
                    )}
                  </button>
                  {isSuccess && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-emerald-400 font-medium font-mono mt-3 text-center sm:text-left"
                    >
                      Academic registry logged successfully. Counselors will reply standard 24 hours.
                    </motion.p>
                  )}
                </div>

              </form>

            </div>
          </motion.div>

          {/* Right: Info indicators + Stylized Google Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Quick Informational lines */}
            <div className="glass-panel p-6 rounded-2xl border-white/[0.04]" id="contact-info-block">
              <div className="space-y-4">
                {contactInfos.map((info, i) => {
                  const InfoIcon = info.icon;
                  return (
                    <a
                      key={i}
                      href={info.action}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-4 p-3 rounded-lg hover:bg-white-[1%] border border-transparent hover:border-white/5 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#38BDF8]/40 group-hover:bg-[#38BDF8]/10 transition-all">
                        <InfoIcon className="w-4.5 h-4.5 text-[#38BDF8] group-hover:scale-110 transition-transform" />
                      </div>
                      <div>
                        <h5 className="text-3xs font-mono text-[#94A3B8] tracking-widest uppercase mb-0.5">
                          {info.title}
                        </h5>
                        <p className="text-xs text-white font-medium group-hover:text-accent-cyan transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* HIGH FIDELITY STYLIZED GOOGLE MAP:
                Blended correctly with the futuristic theme. Uses responsive layout correctly.
            */}
            <div className="glass-panel rounded-2xl border-white/[0.04] overflow-hidden shadow-2xl h-64 md:h-72 flex-grow" id="map-holder">
              <iframe
                src={activeMapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%) brightness(95%)" }}
                allowFullScreen={true}
                tabIndex={0}
                loading="lazy"
                title="Arniko International Academy Campus Location"
                referrerPolicy="no-referrer"
              />
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
