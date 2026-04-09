/* Agent Onboarding Page — Pacific Northwest Naturalism
   Multi-step registration, benefits, pricing */

import { useState } from "react";
import { Link } from "wouter";
import { Check, ArrowRight, ArrowLeft, Users, BarChart3, Globe, Zap, Shield, Star, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { motion } from "framer-motion";

const heroImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663270831506/acGtnPuRuJdfV3V3jmW3gW/hero-oceanfront-eZLx85qzJzcteAyQrLPnaE.webp";

const benefits = [
  { icon: Globe, title: "VREB MLS Integration", desc: "Seamless connection with the Victoria Real Estate Board Matrix system. Your listings sync automatically." },
  { icon: Users, title: "Lead Generation", desc: "Get qualified buyer leads directly from your listings. Track engagement and conversion in your dashboard." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time insights on listing views, saved searches, and market trends specific to your service areas." },
  { icon: Zap, title: "Featured Placements", desc: "Boost your listings with premium placement on the homepage and search results for maximum visibility." },
  { icon: Shield, title: "Professional Profile", desc: "Build your personal brand with a dedicated agent page showcasing your experience, reviews, and active listings." },
  { icon: Star, title: "Client Reviews", desc: "Collect and display verified client testimonials to build trust and attract new business." },
];

const plans = [
  {
    name: "Starter",
    price: 49,
    period: "/month",
    description: "Perfect for new agents building their presence",
    features: ["Up to 10 active listings", "Basic agent profile", "Lead notifications", "MLS sync", "Email support"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: 129,
    period: "/month",
    description: "For established agents who want to grow",
    features: ["Unlimited listings", "Enhanced agent profile", "Priority lead routing", "MLS sync + auto-updates", "Analytics dashboard", "Featured listing credits (3/mo)", "Phone & email support"],
    highlighted: true,
  },
  {
    name: "Team",
    price: 299,
    period: "/month",
    description: "For brokerages and agent teams",
    features: ["Everything in Professional", "Up to 10 agent profiles", "Team analytics", "Branded team page", "Bulk listing management", "API access", "Dedicated account manager"],
    highlighted: false,
  },
];

export default function AgentOnboarding() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    brokerage: "", licenseNumber: "", vrebId: "",
    specialties: "", neighborhoods: "", bio: "",
    selectedPlan: "professional",
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted! We'll review your information and get back to you within 24 hours.");
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-forest/90 via-deep-forest/70 to-deep-forest/40" />
        </div>
        <div className="container relative z-10 py-20 md:py-28">
          <div className="max-w-2xl">
            <Badge className="bg-sand/20 text-sand border-0 mb-4">For REALTORS&reg;</Badge>
            <h1 className="text-4xl md:text-5xl text-white leading-tight mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Grow Your Real Estate Business on Vancouver Island
            </h1>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Join Island Listings and connect with thousands of active buyers. Leverage our VREB MLS integration, analytics tools, and marketing platform to take your business to the next level.
            </p>
            <Button
              onClick={() => document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-sand text-deep-forest hover:bg-sand/90 rounded-full px-8 h-12 font-semibold"
            >
              Get Started <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Platform Benefits</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Everything You Need to Succeed
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="p-6 rounded-2xl border border-border/30 hover:border-forest/20 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-forest" />
                </div>
                <h3 className="text-lg font-semibold text-deep-forest mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-fog">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-ocean text-sm font-medium tracking-widest uppercase mb-2">Pricing</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Simple, Transparent Pricing
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`rounded-2xl p-8 ${
                  plan.highlighted
                    ? "bg-deep-forest text-white ring-2 ring-forest shadow-xl scale-105"
                    : "bg-white border border-border/50"
                }`}
              >
                {plan.highlighted && (
                  <Badge className="bg-sand text-deep-forest border-0 mb-4">Most Popular</Badge>
                )}
                <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.highlighted ? "text-white/60" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                    ${plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlighted ? "text-white/60" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlighted ? "text-sand" : "text-forest"}`} />
                      <span className={plan.highlighted ? "text-white/80" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => {
                    updateField("selectedPlan", plan.name.toLowerCase());
                    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full rounded-xl ${
                    plan.highlighted
                      ? "bg-sand text-deep-forest hover:bg-sand/90"
                      : "bg-forest text-white hover:bg-forest-light"
                  }`}
                >
                  Choose {plan.name}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="registration" className="py-20 bg-white">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Registration</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Join Island Listings
            </h2>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step >= s ? "bg-forest text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
                {s < 3 && <div className={`w-16 h-0.5 ${step > s ? "bg-forest" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          {step === 4 ? (
            <div className="text-center py-12 bg-forest/5 rounded-3xl">
              <div className="w-16 h-16 bg-forest rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-deep-forest mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Application Submitted!
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Thank you for your interest in Island Listings. Our team will review your application and contact you within 24 hours to complete your onboarding.
              </p>
              <Link href="/">
                <Button variant="outline" className="rounded-full border-forest text-forest hover:bg-forest hover:text-white">
                  Return Home
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-border/50 shadow-sm p-8">
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">First Name *</label>
                      <Input value={formData.firstName} onChange={e => updateField("firstName", e.target.value)} required className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Last Name *</label>
                      <Input value={formData.lastName} onChange={e => updateField("lastName", e.target.value)} required className="rounded-xl" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address *</label>
                    <Input type="email" value={formData.email} onChange={e => updateField("email", e.target.value)} required className="rounded-xl" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number *</label>
                    <Input type="tel" value={formData.phone} onChange={e => updateField("phone", e.target.value)} required className="rounded-xl" placeholder="(250) 555-0000" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                    Professional Details
                  </h3>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Brokerage Name *</label>
                    <Input value={formData.brokerage} onChange={e => updateField("brokerage", e.target.value)} required className="rounded-xl" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">BC License Number *</label>
                      <Input value={formData.licenseNumber} onChange={e => updateField("licenseNumber", e.target.value)} required className="rounded-xl" placeholder="e.g., 12345" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">VREB Matrix ID</label>
                      <Input value={formData.vrebId} onChange={e => updateField("vrebId", e.target.value)} className="rounded-xl" placeholder="Optional" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Specialties</label>
                    <Input value={formData.specialties} onChange={e => updateField("specialties", e.target.value)} className="rounded-xl" placeholder="e.g., Waterfront, Luxury, First-Time Buyers" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Service Neighbourhoods</label>
                    <Input value={formData.neighborhoods} onChange={e => updateField("neighborhoods", e.target.value)} className="rounded-xl" placeholder="e.g., Oak Bay, Fairfield, James Bay" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                    Profile & Plan
                  </h3>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Bio / About You</label>
                    <textarea
                      value={formData.bio}
                      onChange={e => updateField("bio", e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 resize-none"
                      placeholder="Tell potential clients about your experience and approach..."
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Profile Photo</label>
                    <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-forest/30 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">PNG, JPG up to 5MB</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Selected Plan</label>
                    <div className="bg-forest/5 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-deep-forest capitalize">{formData.selectedPlan}</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          — ${plans.find(p => p.name.toLowerCase() === formData.selectedPlan)?.price}/month
                        </span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })} className="text-forest text-xs">
                        Change
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="rounded-xl">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back
                  </Button>
                ) : <div />}
                {step < 3 ? (
                  <Button type="button" onClick={() => setStep(step + 1)} className="bg-forest hover:bg-forest-light text-white rounded-xl">
                    Continue <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <Button type="submit" className="bg-forest hover:bg-forest-light text-white rounded-xl px-8">
                    Submit Application <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
