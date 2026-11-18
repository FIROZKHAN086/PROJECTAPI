"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  MessageCircle,
  Mail,
  Phone,
  FileText,
  Send,
  Search,
  ChevronRight,
  CheckCircle2,
  Clock,
  Zap,
  Book,
  Video,
  Code,
  ExternalLink,
  Sparkles,
  HelpCircle,
  AlertCircle,
  Info,
  ArrowRight,
  Star,
  TrendingUp,
} from "@/src/Components/DynamicIcons";
import { GlowCard } from "@/src/Components/dashboard/ui";
import {
  ParticleField,
  FloatingOrbs,
} from "@/src/Components/animations/ParticleField";
import {
  useScrollAnimation,
  useParallaxScroll,
} from "@/src/hooks/useScrollAnimation";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface QuickLink {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  link: string;
  color: string;
}

const faqs: FAQ[] = [
  {
    id: "1",
    question: "How do I get started with the API?",
    answer:
      "To get started, first create a project in your dashboard, then copy your API key from the API Keys section. You can make your first request using the endpoint provided in the documentation. Our REST API supports GET requests to fetch all your projects or specific project data.",
    category: "Getting Started",
  },
  {
    id: "2",
    question: "What is the rate limit for API requests?",
    answer:
      "Our API has a rate limit of 1000 requests per hour for free tier users. Pro users get 10,000 requests per hour. If you need higher limits, contact our sales team for enterprise options. Rate limit headers are included in every response.",
    category: "API",
  },
  {
    id: "3",
    question: "How do I update or delete a project?",
    answer:
      "Navigate to the Projects section in your dashboard, find the project you want to modify, and click the Edit button. From there, you can update all project fields including title, description, images, and tech stack. To delete a project, use the Delete option in the project settings.",
    category: "Projects",
  },
  {
    id: "4",
    question: "Can I use custom domains for my API endpoint?",
    answer:
      "Yes! Pro and Enterprise plans support custom domains. Go to Settings > Custom Domain and follow the DNS configuration instructions. Your custom domain will be active within 24 hours after DNS propagation.",
    category: "Advanced",
  },
  {
    id: "5",
    question: "Is my data secure?",
    answer:
      "Absolutely. We use bank-level 256-bit encryption for all data in transit and at rest. All API requests require authentication via JWT tokens. We're SOC 2 Type II compliant and GDPR ready. Regular security audits are conducted by third-party firms.",
    category: "Security",
  },
  {
    id: "6",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and wire transfers for enterprise customers. Billing is handled securely through Stripe. You can manage your payment methods in the Billing section of your dashboard.",
    category: "Billing",
  },
];

const quickLinks: QuickLink[] = [
  {
    icon: Book,
    title: "Documentation",
    description: "Complete API reference and guides",
    link: "/docs",
    color: "74, 222, 128",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video walkthroughs",
    link: "/tutorials",
    color: "96, 165, 250",
  },
  {
    icon: Code,
    title: "Code Examples",
    description: "Ready-to-use code snippets",
    link: "/examples",
    color: "192, 132, 252",
  },
  {
    icon: FileText,
    title: "Status Page",
    description: "Real-time system status",
    link: "/status",
    color: "250, 204, 21",
  },
];

const contactChannels = [
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with our support team",
    action: "Start Chat",
    color: "74, 222, 128",
    available: true,
    responseTime: "~2 min",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "support@projectapi.com",
    action: "Send Email",
    color: "96, 165, 250",
    available: true,
    responseTime: "~24 hours",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Enterprise customers only",
    action: "Schedule Call",
    color: "192, 132, 252",
    available: false,
    responseTime: "~1 hour",
  },
];

export default function SupportEnhanced() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "normal",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const quickLinksY = useTransform(scrollYProgress, [0, 0.4], [0, -50]);

  const { ref: statsRef, isInView: statsInView } = useScrollAnimation({
    threshold: 0.3,
  });
  const { ref: faqRef, y: faqY } = useParallaxScroll(-30);

  const categories = [
    "All",
    ...Array.from(new Set(faqs.map((f) => f.category))),
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        priority: "normal",
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen text-[#FFFBF4]">
      {/* Animated Background Effects */}
      <FloatingOrbs count={6} />
      <ParticleField count={40} color="#4ADE80" className="opacity-30" />

      <div className="relative z-10 space-y-8">
        {/* Hero Header with Parallax */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#161712]/90 to-[#161712]/70 backdrop-blur-xl p-12 overflow-hidden shadow-2xl"
        >
          {/* Animated Gradient Overlay */}
          <div className="absolute inset-0 opacity-20">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#4ADE80]/20 via-[#3B82F6]/20 to-[#4ADE80]/20"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 200%" }}
            />
          </div>

          <div className="relative z-10 flex items-start justify-between gap-6">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 backdrop-blur-sm"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <HelpCircle className="h-4 w-4 text-[#4ADE80]" />
                </motion.div>
                <span className="text-xs font-mono font-bold text-[#4ADE80] tracking-wider">
                  24/7 SUPPORT CENTER
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl lg:text-6xl font-bold mb-4 text-[#FFFBF4]"
                style={{ fontFamily: "var(--font-unbounded), sans-serif" }}
              >
                How can we{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#4ADE80] to-[#22c55e] bg-clip-text text-transparent">
                    help you?
                  </span>
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#4ADE80] to-[#22c55e] rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-[#FFFBF4]/70 max-w-2xl leading-relaxed"
              >
                Get instant answers from our knowledge base, or reach out to our
                support team for personalized assistance.
              </motion.p>
            </div>

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.4, duration: 0.8 }}
              className="hidden lg:flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4ADE80] to-[#22c55e] shadow-[0_0_60px_rgba(74,222,128,0.4)] relative"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4ADE80]/50 to-transparent blur-xl"
              />
              <Sparkles className="h-12 w-12 text-[#0A0A0A] relative z-10" />
            </motion.div>
          </div>

          {/* Enhanced Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 relative"
          >
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-[#4ADE80]/20 to-[#3B82F6]/20 rounded-xl blur-lg"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="relative flex items-center">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4ADE80]" />
              <input
                type="text"
                placeholder="Search for answers... (e.g., API rate limits, security)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-4 py-5 rounded-xl border border-white/10 bg-black/50 backdrop-blur-md text-[#FFFBF4] placeholder:text-[#FFFBF4]/40 focus:outline-none focus:border-[#4ADE80]/50 focus:bg-[#4ADE80]/5 transition-all shadow-lg"
              />
              {searchQuery && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-3 px-4 py-2 bg-[#4ADE80] text-[#0A0A0A] rounded-lg text-sm font-bold hover:bg-[#22c55e] transition-colors"
                >
                  Search
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Access Cards with Parallax */}
        <motion.div
          style={{ y: quickLinksY }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {quickLinks.map((link, idx) => (
            <motion.a
              key={link.title}
              href={link.link}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + idx * 0.1, type: "spring" }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <GlowCard glow={link.color}>
                <div className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161712]/80 backdrop-blur-md p-6 h-full transition-all hover:border-white/30 overflow-hidden">
                  {/* Hover Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity"
                    style={{
                      background: `linear-gradient(135deg, rgba(${link.color}, 0.3), transparent)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <motion.div
                        whileHover={{
                          rotate: [0, -10, 10, -10, 0],
                          scale: 1.1,
                        }}
                        transition={{ duration: 0.5 }}
                        className="flex h-14 w-14 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `rgba(${link.color}, 0.1)`,
                          border: `1px solid rgba(${link.color}, 0.3)`,
                        }}
                      >
                        <link.icon
                          className="h-7 w-7"
                          style={{ color: `rgb(${link.color})` }}
                        />
                      </motion.div>
                      <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        whileHover={{ x: 0, opacity: 1 }}
                      >
                        <ExternalLink className="h-4 w-4 text-[#4ADE80]" />
                      </motion.div>
                    </div>
                    <h3 className="text-base font-bold text-[#FFFBF4] mb-2">
                      {link.title}
                    </h3>
                    <p className="text-sm text-[#FFFBF4]/60 leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </motion.a>
          ))}
        </motion.div>

        {/* Stats Section with Scroll Animation */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 50 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            {
              icon: TrendingUp,
              value: "98%",
              label: "Satisfaction Rate",
              color: "74, 222, 128",
            },
            {
              icon: Clock,
              value: "2 hrs",
              label: "Avg Response Time",
              color: "96, 165, 250",
            },
            {
              icon: Star,
              value: "10k+",
              label: "Happy Customers",
              color: "250, 204, 21",
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={statsInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="rounded-xl border border-white/10 bg-[#161712]/80 backdrop-blur-md p-6 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full mb-3"
                style={{
                  backgroundColor: `rgba(${stat.color}, 0.1)`,
                  border: `1px solid rgba(${stat.color}, 0.3)`,
                }}
              >
                <stat.icon
                  className="h-6 w-6"
                  style={{ color: `rgb(${stat.color})` }}
                />
              </motion.div>
              <motion.h3
                className="text-3xl font-bold mb-1"
                style={{ color: `rgb(${stat.color})` }}
              >
                {stat.value}
              </motion.h3>
              <p className="text-sm text-[#FFFBF4]/60">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* FAQ Section */}
          <motion.div
            ref={faqRef}
            style={{ y: faqY }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-white/10 bg-[#161712]/80 backdrop-blur-md p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Book className="h-6 w-6 text-[#4ADE80]" />
                </motion.div>
                <h2 className="text-2xl font-bold">
                  Frequently Asked Questions
                </h2>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((cat, idx) => (
                  <motion.button
                    key={cat}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setSelectedCategory(cat)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-[#4ADE80] text-[#0A0A0A] shadow-[0_0_20px_rgba(74,222,128,0.3)]"
                        : "bg-white/5 text-[#FFFBF4]/70 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>

              {/* FAQ List */}
              <div className="space-y-3">
                {filteredFaqs.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-16 text-center"
                  >
                    <AlertCircle className="h-16 w-16 text-[#FFFBF4]/20 mx-auto mb-4" />
                    <p className="text-sm text-[#FFFBF4]/60">
                      No FAQs match your search
                    </p>
                  </motion.div>
                ) : (
                  filteredFaqs.map((faq, idx) => (
                    <motion.div
                      key={faq.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="rounded-xl border border-white/10 bg-black/20 overflow-hidden hover:border-[#4ADE80]/30 transition-all"
                    >
                      <button
                        onClick={() =>
                          setExpandedFaq(expandedFaq === faq.id ? null : faq.id)
                        }
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-start gap-3 flex-1">
                          <motion.div
                            animate={{
                              rotate: expandedFaq === faq.id ? 90 : 0,
                            }}
                            transition={{ duration: 0.3 }}
                            className="mt-0.5"
                          >
                            <ChevronRight className="h-5 w-5 text-[#4ADE80]" />
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="text-sm font-semibold text-[#FFFBF4] mb-1">
                              {faq.question}
                            </h3>
                            <span className="inline-flex items-center gap-1 text-xs text-[#FFFBF4]/50 px-2 py-0.5 bg-white/5 rounded-full">
                              {faq.category}
                            </span>
                          </div>
                        </div>
                      </button>

                      <AnimatePresence>
                        {expandedFaq === faq.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pl-14 text-sm text-[#FFFBF4]/70 leading-relaxed border-t border-white/5 pt-4 bg-white/5">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact & Form Column */}
          <div className="space-y-6">
            {/* Contact Channels */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl border border-white/10 bg-[#161712]/80 backdrop-blur-md p-6"
            >
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-[#4ADE80]" />
                Contact Support
              </h2>

              <div className="space-y-3">
                {contactChannels.map((channel, idx) => (
                  <motion.div
                    key={channel.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-xl border border-white/10 p-4 ${
                      channel.available
                        ? "bg-black/30 hover:border-[#4ADE80]/30"
                        : "bg-black/10 opacity-60"
                    } transition-all`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg shrink-0"
                        style={{
                          backgroundColor: `rgba(${channel.color}, 0.1)`,
                          border: `1px solid rgba(${channel.color}, 0.3)`,
                        }}
                      >
                        <channel.icon
                          className="h-5 w-5"
                          style={{ color: `rgb(${channel.color})` }}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-[#FFFBF4]">
                            {channel.title}
                          </h3>
                          {channel.available && (
                            <span className="flex h-2 w-2">
                              <span className="absolute inline-flex h-2 w-2 rounded-full bg-[#4ADE80] opacity-75 animate-ping" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ADE80]" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#FFFBF4]/60 mb-2">
                          {channel.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3 text-[#FFFBF4]/40" />
                          <span className="text-xs text-[#FFFBF4]/50">
                            {channel.responseTime}
                          </span>
                        </div>
                      </div>
                    </div>
                    {channel.available && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full mt-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2"
                        style={{
                          backgroundColor: `rgba(${channel.color}, 0.1)`,
                          color: `rgb(${channel.color})`,
                          border: `1px solid rgba(${channel.color}, 0.3)`,
                        }}
                      >
                        {channel.action}
                        <ArrowRight className="h-3 w-3" />
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Submit Ticket Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="rounded-2xl border border-white/10 bg-[#161712]/80 backdrop-blur-md p-6"
            >
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#4ADE80]" />
                Submit a Ticket
              </h2>

              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="py-8 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-[#4ADE80]/10 border border-[#4ADE80]/30 mx-auto mb-4"
                    >
                      <CheckCircle2 className="h-8 w-8 text-[#4ADE80]" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-[#FFFBF4] mb-2">
                      Ticket Submitted!
                    </h3>
                    <p className="text-sm text-[#FFFBF4]/60">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmitTicket}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-[#FFFBF4]/70">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            name: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-white/10 bg-black/40 text-sm text-[#FFFBF4] placeholder:text-[#FFFBF4]/30 focus:outline-none focus:border-[#4ADE80]/50 focus:bg-[#4ADE80]/5 transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-[#FFFBF4]/70">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-white/10 bg-black/40 text-sm text-[#FFFBF4] placeholder:text-[#FFFBF4]/30 focus:outline-none focus:border-[#4ADE80]/50 focus:bg-[#4ADE80]/5 transition-all"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-[#FFFBF4]/70">
                        Priority
                      </label>
                      <select
                        value={contactForm.priority}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            priority: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-white/10 bg-black/40 text-sm text-[#FFFBF4] focus:outline-none focus:border-[#4ADE80]/50 focus:bg-[#4ADE80]/5 transition-all"
                      >
                        <option value="low">Low</option>
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-[#FFFBF4]/70">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            subject: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-white/10 bg-black/40 text-sm text-[#FFFBF4] placeholder:text-[#FFFBF4]/30 focus:outline-none focus:border-[#4ADE80]/50 focus:bg-[#4ADE80]/5 transition-all"
                        placeholder="Brief description"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-[#FFFBF4]/70">
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            message: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-white/10 bg-black/40 text-sm text-[#FFFBF4] placeholder:text-[#FFFBF4]/30 focus:outline-none focus:border-[#4ADE80]/50 focus:bg-[#4ADE80]/5 transition-all resize-none"
                        placeholder="Describe your issue in detail..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-[#4ADE80] to-[#22c55e] text-[#0A0A0A] font-bold text-sm shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(74,222,128,0.5)] transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-[#0A0A0A]/20 border-t-[#0A0A0A] rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Submit Ticket</span>
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="relative rounded-2xl border border-white/10 bg-gradient-to-r from-[#4ADE80]/10 to-[#22c55e]/10 backdrop-blur-md p-8 lg:p-10 text-center overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#4ADE80]/5 to-[#22c55e]/5"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% 200%" }}
          />

          <div className="relative z-10">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Info className="h-12 w-12 text-[#4ADE80] mx-auto mb-4" />
            </motion.div>
            <h3 className="text-2xl font-bold mb-3 text-[#FFFBF4]">
              Still need help?
            </h3>
            <p className="text-sm text-[#FFFBF4]/70 mb-5 max-w-2xl mx-auto leading-relaxed">
              Our support team is available 24/7 to assist you. We typically
              respond within 2 hours during business hours.
            </p>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <span className="text-xs text-[#FFFBF4]/50 flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#4ADE80]" />
                Average response time: 2 hours
              </span>
              <span className="text-xs text-[#FFFBF4]/50 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#4ADE80]" />
                98% satisfaction rate
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
