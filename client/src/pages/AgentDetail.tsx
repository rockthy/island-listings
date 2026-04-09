/* Agent Detail Page — Pacific Northwest Naturalism */

import { useParams, Link } from "wouter";
import { ArrowLeft, Star, MapPin, Phone, Mail, Award, TrendingUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { agents, getListingsByAgent } from "@/lib/data";
import { toast } from "sonner";

export default function AgentDetail() {
  const { id } = useParams<{ id: string }>();
  const agent = agents.find(a => a.id === id);
  const agentListings = agent ? getListingsByAgent(agent.id) : [];

  if (!agent) {
    return (
      <div className="min-h-screen bg-fog">
        <Navbar />
        <div className="container pt-32 text-center">
          <h1 className="text-2xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Agent Not Found</h1>
          <Link href="/agents"><Button variant="outline" className="rounded-full"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Agents</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      <div className="pt-20 bg-white border-b border-border">
        <div className="container py-3">
          <Link href="/agents" className="text-sm text-muted-foreground hover:text-forest flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to Agents
          </Link>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agent Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
              <div className="text-center mb-6">
                <img src={agent.photo} alt={agent.name} className="w-28 h-28 rounded-2xl object-cover mx-auto mb-4 border-3 border-forest/10" />
                <h1 className="text-2xl text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                  {agent.name}
                </h1>
                {agent.isPREC && <p className="text-xs text-muted-foreground mt-1">Personal Real Estate Corporation</p>}
                <p className="text-sm text-muted-foreground">{agent.brokerage}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <Star className="w-4 h-4 fill-cedar text-cedar" />
                  <span className="font-medium">{agent.avgRating}</span>
                  <span className="text-xs text-muted-foreground">({agent.reviewCount} reviews)</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a href={`tel:${agent.phone}`} className="flex items-center gap-3 text-sm hover:text-forest transition-colors">
                  <Phone className="w-4 h-4 text-forest" /> {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className="flex items-center gap-3 text-sm hover:text-forest transition-colors">
                  <Mail className="w-4 h-4 text-forest" /> {agent.email}
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center py-4 border-y border-border/50">
                <div>
                  <div className="text-xl font-bold text-deep-forest">{agent.yearsExperience}</div>
                  <div className="text-xs text-muted-foreground">Years Exp.</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-deep-forest">{agent.totalSales}</div>
                  <div className="text-xs text-muted-foreground">Total Sales</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-deep-forest">{agentListings.length}</div>
                  <div className="text-xs text-muted-foreground">Active</div>
                </div>
              </div>
            </div>

            {/* Specialties */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="font-semibold text-deep-forest mb-3">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {agent.specialties.map((s, i) => (
                  <Badge key={i} variant="secondary" className="bg-forest/5 text-forest border-0">{s}</Badge>
                ))}
              </div>
            </div>

            {/* Areas */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="font-semibold text-deep-forest mb-3">Service Areas</h3>
              <div className="flex flex-wrap gap-2">
                {agent.neighborhoods.map((n, i) => (
                  <Badge key={i} variant="outline" className="border-border/60">{n}</Badge>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="font-semibold text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Contact {agent.name.split(" ")[0]}
              </h3>
              <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); toast.success("Message sent!"); }}>
                <input type="text" placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30" />
                <input type="email" placeholder="Email" className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30" />
                <textarea placeholder="Your message..." rows={3} className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 resize-none" />
                <Button type="submit" className="w-full bg-forest hover:bg-forest-light text-white rounded-xl">Send Message</Button>
              </form>
            </div>
          </div>

          {/* Listings */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl text-deep-forest mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>About</h2>
              <p className="text-foreground/80 leading-relaxed">{agent.bio}</p>
            </div>

            <h2 className="text-2xl text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Active Listings ({agentListings.length})
            </h2>
            {agentListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {agentListings.map(listing => (
                  <PropertyCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-border/50">
                <p className="text-muted-foreground">No active listings at this time.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
