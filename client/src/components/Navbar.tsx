/* Navbar — Modern Minimalist Theme
   Clean white header with subtle typography and minimal visual hierarchy */

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Search } from "lucide-react";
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
          ? "bg-white/95 backdrop-blur-md border-b border-border"
          : "bg-white border-b border-border shadow-sm"
      }`}
    >
      <div className="container flex items-center justify-between h-16 lg:h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-foreground rounded-sm flex items-center justify-center">
            <span className="text-white text-sm font-bold">IL</span>
          </div>
          <span
            className="text-lg font-semibold tracking-tight text-foreground"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Island Listings
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                {link.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Search className="w-5 h-5 text-foreground/60" />
          </button>
          <Link href="/agent-onboarding">
            <Button className="bg-foreground hover:bg-foreground/90 text-white rounded-md px-6 text-sm font-medium">
              Join as Agent
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {mobileOpen ? (
            <X className="w-5 h-5 text-foreground" />
          ) : (
            <Menu className="w-5 h-5 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors py-2">
                  {link.label}
                </a>
              </Link>
            ))}
            <div className="pt-3 border-t border-border">
              <Link href="/agent-onboarding">
                <Button className="w-full bg-foreground hover:bg-foreground/90 text-white rounded-md text-sm font-medium">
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
