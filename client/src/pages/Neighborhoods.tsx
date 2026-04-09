/* Neighborhoods Page — Pacific Northwest Naturalism */

import { Link } from "wouter";
import { MapPin, TrendingUp, Footprints, Bus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { neighborhoods, formatPrice } from "@/lib/data";
import { motion } from "framer-motion";

export default function Neighborhoods() {
  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-12 bg-white border-b border-border">
        <div className="container">
          <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Explore</p>
          <h1 className="text-3xl md:text-4xl text-deep-forest mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Vancouver Island Neighbourhoods
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            From the vibrant streets of downtown Victoria to the peaceful shores of Sooke, discover the unique character, lifestyle, and real estate market of each community.
          </p>
        </div>
      </div>

      {/* Neighborhoods Grid */}
      <div className="container py-12">
        <div className="space-y-8">
          {neighborhoods.map((n, i) => (
            <motion.div
              key={n.id}
              id={n.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                {/* Image */}
                <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                  <img
                    src={n.image}
                    alt={n.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 lg:bg-gradient-to-r lg:from-transparent lg:to-white/20" />
                </div>

                {/* Content */}
                <div className="lg:col-span-2 p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h2 className="text-2xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                          {n.name}
                        </h2>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <MapPin className="w-3 h-3" /> {n.city}, BC
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-forest/5 text-forest border-0">
                        {n.listingsCount} listings
                      </Badge>
                    </div>

                    <p className="text-foreground/70 leading-relaxed mb-4">{n.description}</p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {n.highlights.map((h, j) => (
                        <Badge key={j} variant="outline" className="text-xs border-border/60 text-muted-foreground">
                          {h}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-forest" />
                      <div>
                        <div className="text-sm font-semibold text-deep-forest">{formatPrice(n.avgPrice)}</div>
                        <div className="text-xs text-muted-foreground">Avg. Price</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Footprints className="w-4 h-4 text-ocean" />
                      <div>
                        <div className="text-sm font-semibold text-deep-forest">{n.walkScore}</div>
                        <div className="text-xs text-muted-foreground">Walk Score</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bus className="w-4 h-4 text-ocean" />
                      <div>
                        <div className="text-sm font-semibold text-deep-forest">{n.transitScore}</div>
                        <div className="text-xs text-muted-foreground">Transit Score</div>
                      </div>
                    </div>
                    <div className="ml-auto">
                      <Link href={`/listings?q=${encodeURIComponent(n.name)}`}>
                        <Button variant="ghost" size="sm" className="text-forest hover:text-forest-light">
                          View Listings <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
