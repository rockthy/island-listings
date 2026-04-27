/* Footer — Modern Minimalist Theme
   Clean, minimal footer with subtle typography */

import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-foreground rounded-sm flex items-center justify-center">
                <span className="text-white text-xs font-bold">IL</span>
              </div>
              <span
                className="text-sm font-semibold text-foreground"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Island Listings
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Discover homes across Greater Victoria and Vancouver Island through VREB MLS.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/listings">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Browse Listings
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/neighborhoods">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Neighbourhoods
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/market-stats">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Market Stats
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/agents">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Find Agents
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* For Agents */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">For Agents</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/agent-onboarding">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Join Our Platform
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/mls-integration">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    MLS Integration
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Agent Resources
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <a href="tel:2505550100" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  (250) 555-0100
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <a href="mailto:info@islandlistings.ca" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  info@islandlistings.ca
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Victoria, BC</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Island Listings. All rights reserved. VREB MLS® is a registered trademark.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
