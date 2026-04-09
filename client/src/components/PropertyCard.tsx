/* PropertyCard — Pacific Northwest Naturalism
   Organic rounded shapes, gentle hover animations */

import { Link } from "wouter";
import { Bed, Bath, Maximize, MapPin, Eye, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Listing } from "@/lib/data";
import { formatPriceFull, getAgentById } from "@/lib/data";

interface PropertyCardProps {
  listing: Listing;
  featured?: boolean;
}

export default function PropertyCard({ listing, featured }: PropertyCardProps) {
  const agent = getAgentById(listing.agentId);

  return (
    <Link href={`/listing/${listing.id}`}>
      <article
        className={`group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
          featured ? "ring-2 ring-forest/20" : ""
        }`}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {featured && (
              <Badge className="bg-forest text-white border-0 text-xs">Featured</Badge>
            )}
            {listing.virtualTour && (
              <Badge variant="secondary" className="bg-white/90 text-deep-forest border-0 text-xs">
                <Eye className="w-3 h-3 mr-1" /> Virtual Tour
              </Badge>
            )}
            {listing.openHouse && (
              <Badge variant="secondary" className="bg-ocean text-white border-0 text-xs">
                <Calendar className="w-3 h-3 mr-1" /> Open House
              </Badge>
            )}
          </div>

          {/* Price */}
          <div className="absolute bottom-3 left-3">
            <span className="text-2xl font-bold text-white drop-shadow-lg" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              {formatPriceFull(listing.price)}
            </span>
          </div>

          {/* Days on market */}
          <div className="absolute bottom-3 right-3">
            <span className="text-xs text-white/80 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
              {listing.daysOnMarket}d on market
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-foreground text-sm leading-tight mb-1 line-clamp-1 group-hover:text-forest transition-colors">
            {listing.address}
          </h3>
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3">
            <MapPin className="w-3 h-3" />
            <span>{listing.neighborhood}, {listing.city}</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-foreground/70 mb-3">
            <span className="flex items-center gap-1">
              <Bed className="w-4 h-4 text-forest/60" /> {listing.bedrooms} bd
            </span>
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4 text-forest/60" /> {listing.bathrooms} ba
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="w-4 h-4 text-forest/60" /> {listing.sqft.toLocaleString()} sf
            </span>
          </div>

          {/* Property type */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs capitalize border-border/60 text-muted-foreground">
              {listing.propertyType}
            </Badge>
            {agent && (
              <span className="text-xs text-muted-foreground truncate ml-2">
                {agent.name}{agent.isPREC ? " PREC*" : ""}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
