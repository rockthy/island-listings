/* Agents Page — Pacific Northwest Naturalism */

import { Link } from "wouter";
import { Star, MapPin, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { agents, getListingsByAgent } from "@/lib/data";
import { motion } from "framer-motion";

export default function Agents() {
  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-12 bg-white border-b border-border">
        <div className="container">
          <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Our Team</p>
          <h1 className="text-3xl md:text-4xl text-deep-forest mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Vancouver Island REALTORS&reg;
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Connect with experienced local agents who know every neighbourhood, school district, and hidden gem on the island.
          </p>
        </div>
      </div>

      {/* Agent Grid */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent, i) => {
            const agentListings = getListingsByAgent(agent.id);
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={`/agent/${agent.id}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <img
                          src={agent.photo}
                          alt={agent.name}
                          className="w-20 h-20 rounded-2xl object-cover border-2 border-forest/10 group-hover:border-forest/30 transition-colors"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-deep-forest group-hover:text-forest transition-colors">
                            {agent.name}
                          </h3>
                          {agent.isPREC && (
                            <span className="text-xs text-muted-foreground">Personal Real Estate Corporation</span>
                          )}
                          <p className="text-sm text-muted-foreground mt-0.5">{agent.brokerage}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-4 h-4 fill-cedar text-cedar" />
                            <span className="text-sm font-medium">{agent.avgRating}</span>
                            <span className="text-xs text-muted-foreground">({agent.reviewCount} reviews)</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-foreground/70 line-clamp-2 mb-4">{agent.bio}</p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {agent.specialties.map((s, j) => (
                          <Badge key={j} variant="secondary" className="text-xs bg-forest/5 text-forest border-0">
                            {s}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm border-t border-border/50 pt-4">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {agent.neighborhoods.slice(0, 2).join(", ")}
                        </div>
                        <div className="text-forest font-medium">
                          {agentListings.length} listings
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-deep-forest rounded-3xl p-12">
          <h2 className="text-3xl text-white mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Are You a REALTOR&reg;?
          </h2>
          <p className="text-white/70 max-w-lg mx-auto mb-6">
            Join Island Listings and get your properties in front of thousands of active buyers on Vancouver Island.
          </p>
          <Link href="/agent-onboarding">
            <Button className="bg-sand text-deep-forest hover:bg-sand/90 rounded-full px-8 h-12 font-semibold">
              Join Island Listings <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
