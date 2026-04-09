/* Listings Page — Pacific Northwest Naturalism
   Search, filter, grid view with property cards */

import { useState, useMemo, useEffect } from "react";
import { useSearch } from "wouter";
import { Search, SlidersHorizontal, X, Grid3X3, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { filterListings, listings, type PropertyType } from "@/lib/data";

const priceRanges = [
  { label: "Any Price", min: 0, max: 0 },
  { label: "Under $500K", min: 0, max: 500000 },
  { label: "$500K - $750K", min: 500000, max: 750000 },
  { label: "$750K - $1M", min: 750000, max: 1000000 },
  { label: "$1M - $1.5M", min: 1000000, max: 1500000 },
  { label: "$1.5M - $2M", min: 1500000, max: 2000000 },
  { label: "$2M+", min: 2000000, max: 0 },
];

export default function Listings() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);

  const [query, setQuery] = useState(params.get("q") || "");
  const [propertyType, setPropertyType] = useState<string>(params.get("type") || "all");
  const [priceRange, setPriceRange] = useState("0");
  const [minBeds, setMinBeds] = useState("0");
  const [minBaths, setMinBaths] = useState("0");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const pr = priceRanges[parseInt(priceRange)] || priceRanges[0];
    let results = filterListings({
      search: query,
      propertyType: propertyType as PropertyType | "all",
      minPrice: pr.min || undefined,
      maxPrice: pr.max || undefined,
      minBeds: parseInt(minBeds) || undefined,
      minBaths: parseInt(minBaths) || undefined,
    });

    // Sort
    if (sortBy === "price-asc") results.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") results.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") results.sort((a, b) => a.daysOnMarket - b.daysOnMarket);
    else if (sortBy === "sqft") results.sort((a, b) => b.sqft - a.sqft);

    return results;
  }, [query, propertyType, priceRange, minBeds, minBaths, sortBy]);

  const activeFilterCount = [
    propertyType !== "all",
    priceRange !== "0",
    minBeds !== "0",
    minBaths !== "0",
  ].filter(Boolean).length;

  const clearFilters = () => {
    setQuery("");
    setPropertyType("all");
    setPriceRange("0");
    setMinBeds("0");
    setMinBaths("0");
  };

  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-8 bg-white border-b border-border">
        <div className="container">
          <h1 className="text-3xl md:text-4xl text-deep-forest mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Vancouver Island Listings
          </h1>
          <p className="text-muted-foreground">
            Browse {listings.length * 100}+ MLS&reg; listings across Greater Victoria and Vancouver Island
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container py-3">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by address, neighbourhood, city, or MLS#"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 bg-muted/50 border-0 h-10 rounded-xl"
              />
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className={`rounded-xl ${showFilters ? "bg-forest text-white border-forest" : ""}`}
            >
              <SlidersHorizontal className="w-4 h-4 mr-1" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="ml-1 bg-forest text-white text-xs h-5 w-5 p-0 flex items-center justify-center rounded-full">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 border-0 bg-muted/50 h-10 rounded-xl hidden sm:flex">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="sqft">Largest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-3 pt-3 border-t border-border flex flex-wrap items-center gap-3">
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="w-40 h-9 rounded-xl text-sm">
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

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-44 h-9 rounded-xl text-sm">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  {priceRanges.map((r, i) => (
                    <SelectItem key={i} value={String(i)}>{r.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={minBeds} onValueChange={setMinBeds}>
                <SelectTrigger className="w-32 h-9 rounded-xl text-sm">
                  <SelectValue placeholder="Bedrooms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Any Beds</SelectItem>
                  <SelectItem value="1">1+ Beds</SelectItem>
                  <SelectItem value="2">2+ Beds</SelectItem>
                  <SelectItem value="3">3+ Beds</SelectItem>
                  <SelectItem value="4">4+ Beds</SelectItem>
                  <SelectItem value="5">5+ Beds</SelectItem>
                </SelectContent>
              </Select>

              <Select value={minBaths} onValueChange={setMinBaths}>
                <SelectTrigger className="w-32 h-9 rounded-xl text-sm">
                  <SelectValue placeholder="Bathrooms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Any Baths</SelectItem>
                  <SelectItem value="1">1+ Baths</SelectItem>
                  <SelectItem value="2">2+ Baths</SelectItem>
                  <SelectItem value="3">3+ Baths</SelectItem>
                  <SelectItem value="4">4+ Baths</SelectItem>
                </SelectContent>
              </Select>

              {activeFilterCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive text-xs">
                  <X className="w-3 h-3 mr-1" /> Clear All
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span> properties found
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <MapPin className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              No properties found
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Try adjusting your search criteria or clearing filters.
            </p>
            <Button variant="outline" onClick={clearFilters} className="rounded-full">
              Clear All Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((listing) => (
              <PropertyCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
