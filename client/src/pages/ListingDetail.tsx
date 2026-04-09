/* Listing Detail Page — Pacific Northwest Naturalism */

import { useParams, Link } from "wouter";
import { ArrowLeft, Bed, Bath, Maximize, Calendar, MapPin, Eye, Phone, Mail, Share2, Heart, Home, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getListingById, getAgentById, formatPriceFull } from "@/lib/data";
import { useState } from "react";
import { toast } from "sonner";

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const listing = getListingById(id || "");
  const agent = listing ? getAgentById(listing.agentId) : undefined;
  const [activeImage, setActiveImage] = useState(0);

  if (!listing) {
    return (
      <div className="min-h-screen bg-fog">
        <Navbar />
        <div className="container pt-32 text-center">
          <h1 className="text-2xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Listing Not Found
          </h1>
          <Link href="/listings">
            <Button variant="outline" className="rounded-full">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Listings
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-20 bg-white border-b border-border">
        <div className="container py-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-forest">Home</Link>
          <span>/</span>
          <Link href="/listings" className="hover:text-forest">Listings</Link>
          <span>/</span>
          <span className="text-foreground">{listing.address}</span>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="bg-white">
        <div className="container py-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden aspect-[16/10]">
              <img
                src={listing.images[activeImage]}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
              {listing.virtualTour && (
                <Badge className="absolute top-4 left-4 bg-white/90 text-deep-forest border-0">
                  <Eye className="w-3 h-3 mr-1" /> Virtual Tour
                </Badge>
              )}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {listing.images.slice(1, 4).map((img, i) => (
                <div
                  key={i}
                  className={`rounded-xl overflow-hidden cursor-pointer border-2 transition-colors ${
                    activeImage === i + 1 ? "border-forest" : "border-transparent"
                  }`}
                  onClick={() => setActiveImage(i + 1)}
                >
                  <img src={img} alt="" className="w-full h-full object-cover aspect-[4/3]" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-3xl md:text-4xl text-deep-forest mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                    {formatPriceFull(listing.price)}
                  </h1>
                  <h2 className="text-xl text-foreground font-semibold">{listing.address}</h2>
                  <div className="flex items-center gap-1 text-muted-foreground mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>{listing.neighborhood}, {listing.city}, {listing.province} {listing.postalCode}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-full" onClick={() => toast("Saved to favourites")}>
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full" onClick={() => toast("Link copied to clipboard")}>
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-6 mt-4 py-4 border-y border-border">
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-forest" />
                  <div>
                    <div className="font-semibold">{listing.bedrooms}</div>
                    <div className="text-xs text-muted-foreground">Bedrooms</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-forest" />
                  <div>
                    <div className="font-semibold">{listing.bathrooms}</div>
                    <div className="text-xs text-muted-foreground">Bathrooms</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize className="w-5 h-5 text-forest" />
                  <div>
                    <div className="font-semibold">{listing.sqft.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Sq. Ft.</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Home className="w-5 h-5 text-forest" />
                  <div>
                    <div className="font-semibold capitalize">{listing.propertyType}</div>
                    <div className="text-xs text-muted-foreground">Type</div>
                  </div>
                </div>
                {listing.yearBuilt && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-forest" />
                    <div>
                      <div className="font-semibold">{listing.yearBuilt}</div>
                      <div className="text-xs text-muted-foreground">Year Built</div>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-forest" />
                  <div>
                    <div className="font-semibold">{listing.daysOnMarket}</div>
                    <div className="text-xs text-muted-foreground">Days on Market</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="text-xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                About This Property
              </h3>
              <p className="text-foreground/80 leading-relaxed">{listing.description}</p>
              {listing.lotSize && (
                <p className="text-sm text-muted-foreground mt-3">Lot Size: {listing.lotSize}</p>
              )}
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="text-xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Features & Amenities
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {listing.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <div className="w-2 h-2 bg-forest rounded-full shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* MLS Info */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="text-xl text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Listing Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">MLS&reg; Number</span>
                  <div className="font-semibold font-mono">{listing.mlsNumber}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status</span>
                  <div className="font-semibold capitalize">{listing.status}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Listed</span>
                  <div className="font-semibold">{listing.createdAt}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Property Type</span>
                  <div className="font-semibold capitalize">{listing.propertyType}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Open House */}
            {listing.openHouse && (
              <div className="bg-ocean/5 border border-ocean/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-ocean" />
                  <h4 className="font-semibold text-deep-forest">Open House</h4>
                </div>
                <p className="text-sm text-foreground">{listing.openHouse.date}</p>
                <p className="text-sm text-muted-foreground">{listing.openHouse.time}</p>
              </div>
            )}

            {/* Agent Card */}
            {agent && (
              <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Listing Agent</h4>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-forest/20"
                  />
                  <div>
                    <div className="font-semibold text-deep-forest">
                      {agent.name}
                      {agent.isPREC && <span className="text-xs text-muted-foreground ml-1">PREC*</span>}
                    </div>
                    <div className="text-sm text-muted-foreground">{agent.brokerage}</div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <a href={`tel:${agent.phone}`} className="flex items-center gap-2 text-sm text-foreground hover:text-forest transition-colors">
                    <Phone className="w-4 h-4 text-forest" /> {agent.phone}
                  </a>
                  <a href={`mailto:${agent.email}`} className="flex items-center gap-2 text-sm text-foreground hover:text-forest transition-colors">
                    <Mail className="w-4 h-4 text-forest" /> {agent.email}
                  </a>
                </div>

                <Link href={`/agent/${agent.id}`}>
                  <Button variant="outline" className="w-full rounded-xl border-forest text-forest hover:bg-forest hover:text-white">
                    View Agent Profile
                  </Button>
                </Link>
              </div>
            )}

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
              <h4 className="text-lg text-deep-forest mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Request Information
              </h4>
              <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); toast.success("Request sent! The agent will contact you shortly."); }}>
                <input type="text" placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30" />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30" />
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30" />
                <textarea placeholder="I'm interested in this property..." rows={3} className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 resize-none" />
                <Button type="submit" className="w-full bg-forest hover:bg-forest-light text-white rounded-xl">
                  Send Request
                </Button>
              </form>
            </div>

            {/* MLS Disclaimer */}
            <div className="text-xs text-muted-foreground/60 leading-relaxed">
              MLS&reg; property information is provided under copyright by the Victoria Real Estate Board. The information is from sources deemed reliable but should not be relied upon without independent verification.
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
