/* MLS Integration Page — Pacific Northwest Naturalism
   VREB Matrix MLS integration details and status */

import { Link } from "wouter";
import { Database, RefreshCw, Shield, Zap, CheckCircle2, ArrowRight, Globe, Lock, Clock, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const integrationFeatures = [
  {
    icon: Database,
    title: "RESO Web API",
    desc: "Built on the Real Estate Standards Organization (RESO) Web API specification, ensuring compatibility with modern MLS systems including VREB Matrix.",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Sync",
    desc: "Listings are synchronized every 15 minutes with the VREB Matrix system. New listings, price changes, and status updates appear automatically.",
  },
  {
    icon: Shield,
    title: "IDX Compliant",
    desc: "Fully compliant with Internet Data Exchange (IDX) rules set by the Victoria Real Estate Board and CREA. All required disclaimers and attributions are displayed.",
  },
  {
    icon: Zap,
    title: "Instant Publishing",
    desc: "When agents create or update listings in Matrix, changes propagate to Island Listings within minutes. No manual entry required.",
  },
];

const dataPoints = [
  { label: "Property Address & Location", status: true },
  { label: "Price & Price History", status: true },
  { label: "Bedrooms, Bathrooms, Sq.Ft.", status: true },
  { label: "Property Type & Style", status: true },
  { label: "Lot Size & Dimensions", status: true },
  { label: "Year Built & Renovations", status: true },
  { label: "Photos & Virtual Tours", status: true },
  { label: "Agent & Brokerage Info", status: true },
  { label: "Open House Schedules", status: true },
  { label: "MLS# & Listing Status", status: true },
  { label: "Property Features & Amenities", status: true },
  { label: "Tax Assessment Data", status: true },
];

export default function MLSIntegration() {
  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-16 bg-deep-forest">
        <div className="container">
          <Badge className="bg-forest text-white border-0 mb-4">MLS Integration</Badge>
          <h1 className="text-4xl md:text-5xl text-white mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            VREB Matrix MLS Integration
          </h1>
          <p className="text-white/60 max-w-2xl text-lg">
            Island Listings connects directly with the Victoria Real Estate Board's Matrix MLS system, providing accurate and up-to-date property data for all of Greater Victoria and Vancouver Island.
          </p>
        </div>
      </div>

      {/* Status Dashboard */}
      <div className="container -mt-8 relative z-10">
        <div className="bg-white rounded-2xl border border-border/50 shadow-lg p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <h2 className="text-xl font-semibold text-deep-forest">System Status: Connected</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-forest/5 rounded-xl">
              <div className="text-3xl font-bold text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>1,600+</div>
              <div className="text-sm text-muted-foreground mt-1">Active Listings</div>
            </div>
            <div className="text-center p-4 bg-forest/5 rounded-xl">
              <div className="text-3xl font-bold text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>15 min</div>
              <div className="text-sm text-muted-foreground mt-1">Sync Interval</div>
            </div>
            <div className="text-center p-4 bg-forest/5 rounded-xl">
              <div className="text-3xl font-bold text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>99.9%</div>
              <div className="text-sm text-muted-foreground mt-1">Uptime</div>
            </div>
            <div className="text-center p-4 bg-forest/5 rounded-xl">
              <div className="text-3xl font-bold text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>RESO 2.0</div>
              <div className="text-sm text-muted-foreground mt-1">API Version</div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Architecture</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              How the Integration Works
            </h2>
          </div>

          {/* Pipeline Diagram */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-0">
              {[
                { icon: Server, label: "VREB Matrix", sublabel: "MLS System" },
                { icon: Globe, label: "RESO Web API", sublabel: "Data Standard" },
                { icon: Database, label: "Island Listings", sublabel: "Data Pipeline" },
                { icon: Zap, label: "Your Browser", sublabel: "Live Results" },
              ].map((step, i) => (
                <div key={i} className="flex items-center flex-1 w-full md:w-auto">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.4 }}
                    className="flex-1 bg-white rounded-xl border border-border/50 p-5 text-center shadow-sm"
                  >
                    <step.icon className="w-8 h-8 text-forest mx-auto mb-2" />
                    <div className="font-semibold text-deep-forest text-sm">{step.label}</div>
                    <div className="text-xs text-muted-foreground">{step.sublabel}</div>
                  </motion.div>
                  {i < 3 && (
                    <ArrowRight className="w-5 h-5 text-forest/40 mx-2 shrink-0 hidden md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {integrationFeatures.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white rounded-2xl p-6 border border-border/50 flex gap-4"
              >
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center shrink-0">
                  <f.icon className="w-6 h-6 text-forest" />
                </div>
                <div>
                  <h3 className="font-semibold text-deep-forest mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Points */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-ocean text-sm font-medium tracking-widest uppercase mb-2">Data Coverage</p>
              <h2 className="text-3xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Comprehensive Property Data
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our integration captures the full breadth of property data available through the VREB Matrix system. Every field is mapped to our platform for a complete listing experience.
              </p>
              <div className="bg-sand/30 rounded-xl p-4 text-sm text-foreground/70">
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-forest mt-0.5 shrink-0" />
                  <span>All data is transmitted securely via HTTPS and stored in compliance with PIPEDA and BC privacy regulations.</span>
                </div>
              </div>
            </div>
            <div className="bg-fog rounded-2xl p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dataPoints.map((dp, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />
                    <span className="text-foreground/80">{dp.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Agents CTA */}
      <section className="py-20 bg-fog">
        <div className="container text-center">
          <h2 className="text-3xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Ready to Connect Your Listings?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Join Island Listings and have your VREB Matrix listings automatically synced to our platform. Reach more buyers with zero extra effort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/agent-onboarding">
              <Button className="bg-forest hover:bg-forest-light text-white rounded-full px-8 h-12">
                Join as an Agent <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-forest text-forest hover:bg-forest hover:text-white rounded-full px-8 h-12">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
