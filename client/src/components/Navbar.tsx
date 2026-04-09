/* Navbar — Pacific Northwest Naturalism
   Slim persistent top bar with forest green accents */

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Search, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/listings", label: "Buy" },
  { href: "/listings?type=rent", label: "Rent" },
  { href: "/agents", label: "Agents" },
  { href: "/neighborhoods", label: "Neighbourhoods" },
  { href: "/market-stats", label: "Market Stats" },
  { href: "/mls-integration", label: "MLS" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHome
          ? "bg-deep-forest/80 backdrop-blur-md"
          : "bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
      }`}
    >
      <div className="container flex items-center justify-between h-16 lg:h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <TreePine
            className={`w-7 h-7 transition-colors ${
              isHome ? "text-sand" : "text-forest"
            } group-hover:scale-110 transition-transform`}
          />
          <span
            className={`text-xl font-bold tracking-tight ${
              isHome ? "text-white" : "text-deep-forest"
            }`}
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Island Listings
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isHome
                  ? "text-white/80 hover:text-white hover:bg-white/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              } ${
                location.startsWith(link.href)
                  ? isHome
                    ? "text-white bg-white/15"
                    : "text-forest bg-forest/5"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/listings">
            <Button
              variant="ghost"
              size="sm"
              className={
                isHome
                  ? "text-white/80 hover:text-white hover:bg-white/10"
                  : "text-foreground/70 hover:text-foreground"
              }
            >
              <Search className="w-4 h-4 mr-1" />
              Search
            </Button>
          </Link>
          <Link href="/agent-onboarding">
            <Button
              size="sm"
              className="bg-forest hover:bg-forest-light text-white rounded-full px-5"
            >
              Join as Agent
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg ${
            isHome
              ? "text-white hover:bg-white/10"
              : "text-foreground hover:bg-muted"
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <nav className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.startsWith(link.href)
                    ? "text-forest bg-forest/5"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border mt-2 pt-3">
              <Link href="/agent-onboarding" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-forest hover:bg-forest-light text-white rounded-full">
                  Join as Agent
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
