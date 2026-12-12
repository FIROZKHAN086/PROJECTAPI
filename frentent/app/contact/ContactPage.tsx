"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Send,
  Check,
  Terminal,
  Globe,
  ChevronRight,
  Clock,
} from "@/src/Components/DynamicIcons";
import { contactTopics,  } from "./lib/data";

export default function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>("general");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill out all required fields (Name, Email, and Message).");
      return;
    }

    setIsSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#07070B] text-[#FFFBF4] selection:bg-[#4ADE80]/30 selection:text-[#4ADE80]">
      {/* Background ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-gradient-to-tr from-[#4ADE80]/10 via-[#3B82F6]/10 to-transparent blur-[120px]" />
        <div className="absolute top-[40%] -right-40 h-[400px] w-[400px] rounded-full bg-[#4ADE80]/5 blur-[100px]" />
      </div>

      <main className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-6 text-xs font-mono text-[#8A8578]"
        >
          <Link href="/" className="hover:text-[#4ADE80] transition-colors">
            Home
          </Link>
          <ChevronRight className="size-3 text-[#8A8578]/60" />
          <span className="text-[#4ADE80]">Contact Us</span>
        </motion.div>

        {/* Title & Header Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-10 mb-12 overflow-hidden shadow-2xl backdrop-blur-xl"
        >
          <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-[#4ADE80]/10 blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80] font-mono text-xs mb-4">
              <MessageSquare className="size-3.5" />
              <span>We&apos;re Here to Help</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFBF4] mb-4">
              Get in Touch with ProjectAPI
            </h1>
            <p className="text-[#D8CFBC] text-sm sm:text-base leading-relaxed">
              Have questions about our developer platform, need technical support, or want to discuss custom enterprise tiers? Drop us a message below and our engineering team will get back to you shortly.
            </p>
          </div>
        </motion.div>

        {/* Main Grid: Contact Form & Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Topic Selector & Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl border border-white/10 bg-[#0D0D0D]/90 backdrop-blur-md p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#FFFBF4] mb-4 flex items-center gap-2">
                <Terminal className="size-4 text-[#4ADE80]" />
                <span>Select Inquiry Topic</span>
              </h3>

              <div className="space-y-3">
                {contactTopics.map((topic) => {
                  const isSelected = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-1.5 ${
                        isSelected
                          ? "border-[#4ADE80]/50 bg-[#4ADE80]/10 shadow-lg shadow-[#4ADE80]/5"
                          : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-semibold text-sm ${isSelected ? "text-[#4ADE80]" : "text-[#FFFBF4]"}`}>
                          {topic.title}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                          isSelected ? "border-[#4ADE80]/30 bg-[#4ADE80]/20 text-[#4ADE80]" : "border-white/10 bg-white/5 text-[#8A8578]"
                        }`}>
                          {topic.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#8A8578] leading-relaxed">
                        {topic.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Contact Details */}
            <div className="rounded-2xl border border-white/10 bg-[#0D0D0D]/90 backdrop-blur-md p-6 sm:p-8 space-y-4">
              <h3 className="text-sm font-mono text-[#8A8578] uppercase tracking-wider mb-2">
                Direct Channels
              </h3>

              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#D8CFBC]">
                <div className="size-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-[#4ADE80] shrink-0">
                  <Mail className="size-4" />
                </div>
                <div>
                  <span className="block text-[#8A8578] text-[11px]">Email Support</span>
                  <a href="mailto:support@projectapi.dev" className="text-[#FFFBF4] hover:text-[#4ADE80] transition-colors font-mono">
                    firozkhan192006@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#D8CFBC]">
                <div className="size-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-[#4ADE80] shrink-0">
                  <Clock className="size-4" />
                </div>
                <div>
                  <span className="block text-[#8A8578] text-[11px]">Response Time</span>
                  <span className="text-[#FFFBF4] font-medium">Under 24 hours (Mon–Fri)</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#D8CFBC]">
                <div className="size-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-[#4ADE80] shrink-0">
                  <Globe className="size-4" />
                </div>
                <div>
                  <span className="block text-[#8A8578] text-[11px]">India</span>
                  <span className="text-[#FFFBF4] font-medium">Jhnujhunu, Rajasthan</span>
                </div>
              </div>
            </div>
          </motion.div>

          
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D0D0D]/90 backdrop-blur-md p-6 sm:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#4ADE80]/50 to-transparent opacity-50" />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="size-16 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/40 flex items-center justify-center mx-auto text-[#4ADE80]">
                    <Check className="size-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#FFFBF4] mb-2">Message Sent Successfully!</h3>
                    <p className="text-sm text-[#D8CFBC] max-w-md mx-auto">
                      Thank you for reaching out, <span className="text-[#4ADE80] font-semibold">{formData.name}</span>. Our team has received your inquiry regarding <span className="font-mono text-[#FFFBF4]">[{selectedTopic.toUpperCase()}]</span> and will respond to <span className="font-mono text-[#FFFBF4]">{formData.email}</span> shortly.
                    </p>
                  </div>

                  <div className="pt-4 flex justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", company: "", message: "" });
                      }}
                      className="rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-xs font-semibold text-[#FFFBF4] hover:bg-white/10 transition-colors"
                    >
                      Send Another Message
                    </button>
                    <Link
                      href="/dashboard"
                      className="rounded-xl bg-[#4ADE80] px-6 py-2.5 text-xs font-bold text-[#07070B] hover:bg-[#3bc770] transition-colors"
                    >
                      Go to Dashboard
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div>
                      <h3 className="text-xl font-bold text-[#FFFBF4]">Send a Message</h3>
                      <p className="text-xs text-[#8A8578]">Fill out the form below and we&apos;ll route it to the right team.</p>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md border border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80]">
                      Topic: {selectedTopic}
                    </span>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400 font-mono">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-[#D8CFBC]">
                        Your Name <span className="text-[#4ADE80]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Firoz Khan"
                        className="w-full rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-[#FFFBF4] placeholder-[#8A8578]/50 focus:border-[#4ADE80] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-[#D8CFBC]">
                        Email Address <span className="text-[#4ADE80]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="firoz@example.com"
                        className="w-full rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-[#FFFBF4] placeholder-[#8A8578]/50 focus:border-[#4ADE80] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-[#D8CFBC]">
                      Company / Organization (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Developer Tools"
                      className="w-full rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-[#FFFBF4] placeholder-[#8A8578]/50 focus:border-[#4ADE80] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-[#D8CFBC]">
                      Message <span className="text-[#4ADE80]">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your project or what you need help with..."
                      className="w-full rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-[#FFFBF4] placeholder-[#8A8578]/50 focus:border-[#4ADE80] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#4ADE80] py-3.5 text-sm font-bold text-[#07070B] hover:bg-[#3bc770] transition-all shadow-lg shadow-[#4ADE80]/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="size-4 rounded-full border-2 border-[#07070B] border-t-transparent animate-spin" />
                        <span>Sending Message...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="size-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
