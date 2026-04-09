/* Home Page — Pacific Northwest Naturalism
   Full-bleed hero, organic shapes, nature-integrated UI */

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
const agentCtaImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663270831506/acGtnPuRuJdfV3V3jmW3gW/agent-cta-KFfdVnUkYtUZY7C676uhPC.webp";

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
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Victoria BC Inner Harbour at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-forest/80 via-deep-forest/50 to-transparent" />
        {/* Topographic pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 50 Q 25 20 50 50 Q 75 80 90 50' fill='none' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M10 30 Q 25 0 50 30 Q 75 60 90 30' fill='none' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M10 70 Q 25 40 50 70 Q 75 100 90 70' fill='none' stroke='white' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }} />

        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.p variants={fadeUp} className="text-sand/80 text-sm font-medium tracking-widest uppercase mb-4">
              Victoria &amp; Vancouver Island
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              Find Your Place on the Island
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed">
              Discover homes across Greater Victoria and Vancouver Island. Browse MLS&reg; listings, connect with local agents, and explore the neighbourhoods that make island living extraordinary.
            </motion.p>

            {/* Search Bar */}
            <motion.form
              variants={fadeUp}
              onSubmit={handleSearch}
              className="bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-2xl flex flex-col sm:flex-row gap-2"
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
                <SelectTrigger className="w-full sm:w-44 border-0 bg-muted/50 h-12 rounded-xl">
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
              <Button type="submit" className="bg-forest hover:bg-forest-light text-white h-12 px-8 rounded-xl">
                Search
              </Button>
            </motion.form>

            {/* Quick Stats */}
            <motion.div variants={fadeUp} className="flex gap-8 mt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{listings.length * 100}+</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Active Listings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{agents.length * 200}+</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Local Agents</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{neighborhoods.length * 5}+</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Neighbourhoods</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURED LISTINGS ===== */}
      <section className="py-20 bg-fog">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Featured Properties</p>
              <h2 className="text-3xl md:text-4xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Newest on the Island
              </h2>
            </div>
            <Link href="/listings">
              <Button variant="ghost" className="text-forest hover:text-forest-light hidden sm:flex">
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

          <div className="sm:hidden mt-6 text-center">
            <Link href="/listings">
              <Button variant="outline" className="border-forest text-forest hover:bg-forest hover:text-white rounded-full">
                View All Listings <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== NEIGHBOURHOODS ===== */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-ocean text-sm font-medium tracking-widest uppercase mb-2">Explore the Island</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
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
                  <div className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer">
                    <img
                      src={n.image}
                      alt={n.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-deep-forest/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-xl text-white font-bold mb-1" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                        {n.name}
                      </h3>
                      <p className="text-white/70 text-sm mb-2">{n.listingsCount} listings</p>
                      <p className="text-sand text-sm font-medium">
                        Avg. {formatPrice(n.avgPrice)}
                      </p>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                        <ChevronRight className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/neighborhoods">
              <Button variant="outline" className="border-forest text-forest hover:bg-forest hover:text-white rounded-full px-8">
                Explore All Neighbourhoods <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY ISLAND LISTINGS ===== */}
      <section className="py-20 bg-sand/30">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Your Island Real Estate Partner
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: HomeIcon,
                title: "Comprehensive MLS Data",
                description: "Direct integration with VREB Matrix MLS system. Access every listing on Vancouver Island with real-time updates, detailed property data, and professional photography.",
              },
              {
                icon: Users,
                title: "Local Expert Agents",
                description: "Connect with experienced REALTORS who know every neighbourhood, school district, and hidden gem on the island. Our agents live and breathe Vancouver Island real estate.",
              },
              {
                icon: TrendingUp,
                title: "Market Intelligence",
                description: "Stay ahead with detailed market statistics, price trends, and neighbourhood analytics. Make informed decisions with data from the Victoria Real Estate Board.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-border/30 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-forest" />
                </div>
                <h3 className="text-lg font-semibold text-deep-forest mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AGENT CTA ===== */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                <img
                  src={agentCtaImage}
                  alt="Real estate agent on Vancouver Island"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-forest/20 to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-ocean text-sm font-medium tracking-widest uppercase mb-3">For Agents</p>
              <h2 className="text-3xl md:text-4xl text-deep-forest mb-6 leading-tight" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Grow Your Business with Island Listings
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Join the fastest-growing real estate platform on Vancouver Island. Get your listings in front of thousands of active buyers, build your personal brand, and leverage our VREB MLS integration to streamline your workflow.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Direct VREB Matrix MLS integration",
                  "Personal agent profile & branding page",
                  "Lead generation & analytics dashboard",
                  "Featured listing placements",
                  "Mobile-optimized listing presentations",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                    <div className="w-5 h-5 bg-forest/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                      <div className="w-2 h-2 bg-forest rounded-full" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/agent-onboarding">
                <Button className="bg-forest hover:bg-forest-light text-white rounded-full px-8 h-12">
                  Join as an Agent <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== MAP PREVIEW ===== */}
      <section className="py-20 bg-fog">
        <div className="container">
          <div className="text-center mb-10">
            <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Explore by Map</p>
            <h2 className="text-3xl md:text-4xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Discover Vancouver Island
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Use our interactive map to explore listings across the island. Click on any neighbourhood to see available properties.
            </p>
            <Link href="/listings?view=map">
              <Button className="bg-forest hover:bg-forest-light text-white rounded-full px-8 h-12">
                <MapPin className="w-4 h-4 mr-2" /> Open Map Search
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
