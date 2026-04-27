/* Home Page — Modern Minimalist Theme
   Clean whites, subtle grays, typography-focused, elegant whitespace */

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ArrowRight, TrendingUp, Users, Home as HomeIcon, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { listings, neighborhoods, formatPrice, agents } from "@/lib/data";
import { motion } from "framer-motion";

const heroImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663270831506/acGtnPuRuJdfV3V3jmW3gW/hero-victoria-PZycJhQChdWQ2uc95SJTP3.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [, navigate] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (propertyType !== "all") params.set("type", propertyType);
    navigate(`/listings?${params.toString()}`);
  };

  const featuredListings = listings.slice(0, 6);
  const featuredNeighborhoods = neighborhoods.slice(0, 4);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden pt-16">
        <img
          src={heroImage}
          alt="Victoria BC Inner Harbour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.p variants={fadeUp} className="text-white/70 text-sm font-medium tracking-widest uppercase mb-4">
              Victoria &amp; Vancouver Island
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6 font-bold"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Find Your Place on the Island
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-white/80 mb-10 max-w-lg leading-relaxed">
              Discover homes across Greater Victoria and Vancouver Island. Browse MLS® listings, connect with local agents, and explore the neighbourhoods that make island living extraordinary.
            </motion.p>

            {/* Search Bar */}
            <motion.form
              variants={fadeUp}
              onSubmit={handleSearch}
              className="bg-white rounded-lg p-2 shadow-xl flex flex-col sm:flex-row gap-2"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="City, neighbourhood, address, or MLS#"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-0 bg-transparent h-12 text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
                />
              </div>
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="w-full sm:w-44 border-0 bg-muted h-12 rounded-md">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="house">Houses</SelectItem>
                  <SelectItem value="condo">Condos</SelectItem>
                  <SelectItem value="townhouse">Townhouses</SelectItem>
                  <SelectItem value="duplex">Duplexes</SelectItem>
                  <SelectItem value="land">Land</SelectItem>
                </SelectContent>
              </Select>
              <Button type="submit" className="bg-foreground hover:bg-foreground/90 text-white h-12 px-8 rounded-md">
                Search
              </Button>
            </motion.form>

            {/* Quick Stats */}
            <motion.div variants={fadeUp} className="flex gap-12 mt-12">
              <div>
                <div className="text-3xl font-bold text-white">{listings.length * 100}+</div>
                <div className="text-xs text-white/60 uppercase tracking-wider mt-1">Active Listings</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{agents.length * 200}+</div>
                <div className="text-xs text-white/60 uppercase tracking-wider mt-1">Local Agents</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{neighborhoods.length * 5}+</div>
                <div className="text-xs text-white/60 uppercase tracking-wider mt-1">Neighbourhoods</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURED LISTINGS ===== */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-foreground/50 text-sm font-medium tracking-widest uppercase mb-2">Featured Properties</p>
              <h2 className="text-3xl md:text-4xl text-foreground font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Newest on the Island
              </h2>
            </div>
            <Link href="/listings">
              <Button variant="ghost" className="text-foreground hover:text-foreground/70 hidden sm:flex">
                View All Listings <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((listing, i) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <PropertyCard listing={listing} featured={i === 0} />
              </motion.div>
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link href="/listings">
              <Button variant="outline" className="border-foreground text-foreground hover:bg-foreground hover:text-white rounded-md">
                View All Listings <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== NEIGHBOURHOODS ===== */}
      <section className="py-24 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-foreground/50 text-sm font-medium tracking-widest uppercase mb-2">Explore the Island</p>
            <h2 className="text-3xl md:text-4xl text-foreground mb-4 font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Popular Neighbourhoods
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From the vibrant streets of downtown Victoria to the peaceful shores of Sidney, discover the unique character of each community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredNeighborhoods.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={`/neighborhoods#${n.id}`}>
                  <div className="group relative rounded-lg overflow-hidden aspect-[3/4] cursor-pointer">
                    <img
                      src={n.image}
                      alt={n.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        {n.name}
                      </h3>
                      <p className="text-sm text-white/80">{n.listingsCount} listings</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/neighborhoods">
              <Button className="bg-foreground hover:bg-foreground/90 text-white rounded-md px-8">
                Explore All Neighbourhoods
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY ISLAND LISTINGS ===== */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-foreground mb-4 font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Why Choose Island Listings
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The most comprehensive real estate platform for Vancouver Island, powered by VREB MLS data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Real-Time Data",
                description: "Access to live VREB MLS listings updated throughout the day"
              },
              {
                icon: Users,
                title: "Expert Agents",
                description: "Connect with top-rated real estate professionals across the island"
              },
              {
                icon: MapPin,
                title: "Local Insights",
                description: "Detailed neighbourhood information, market stats, and community guides"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AGENT CTA ===== */}
      <section className="py-24 bg-foreground text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-4">For Real Estate Professionals</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Join Our Agent Network
              </h2>
              <p className="text-white/80 mb-8 leading-relaxed">
                Expand your reach to thousands of qualified buyers and sellers. Leverage our VREB MLS integration, professional tools, and marketing resources to grow your business on Vancouver Island.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <ChevronRight className="w-5 h-5 text-white/60" />
                  <span>Direct MLS data integration</span>
                </div>
                <div className="flex items-center gap-3">
                  <ChevronRight className="w-5 h-5 text-white/60" />
                  <span>Professional profile showcase</span>
                </div>
                <div className="flex items-center gap-3">
                  <ChevronRight className="w-5 h-5 text-white/60" />
                  <span>Marketing and lead generation tools</span>
                </div>
              </div>
              <Link href="/agent-onboarding">
                <Button className="bg-white hover:bg-white/90 text-foreground rounded-md px-8">
                  Become an Agent Partner
                </Button>
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 rounded-lg p-8 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">1,200+</div>
                    <p className="text-white/70">Active Agents</p>
                  </div>
                  <div className="h-px bg-white/20" />
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">1,600+</div>
                    <p className="text-white/70">Active Listings</p>
                  </div>
                  <div className="h-px bg-white/20" />
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">$2.1B</div>
                    <p className="text-white/70">Annual Volume</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARKET STATS CTA ===== */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-foreground mb-4 font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Market Intelligence
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Stay informed with real-time market data, trends, and analysis for Greater Victoria and Vancouver Island.
            </p>
            <Link href="/market-stats">
              <Button className="bg-foreground hover:bg-foreground/90 text-white rounded-md px-8">
                View Market Statistics
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
