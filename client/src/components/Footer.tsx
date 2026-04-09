/* Footer — Pacific Northwest Naturalism */

import { Link } from "wouter";
import { TreePine, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-deep-forest text-white/80">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <TreePine className="w-6 h-6 text-sand" />
              <span className="text-lg font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Island Listings
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Your trusted source for real estate on Vancouver Island. Connecting buyers, sellers, and agents across Victoria and beyond.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="tel:2505550100" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" /> (250) 555-0100
              </a>
              <a href="mailto:info@islandlistings.ca" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" /> info@islandlistings.ca
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Victoria, BC, Canada
              </span>
            </div>
          </div>

          {/* Buy & Sell */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Buy & Sell</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/listings" className="hover:text-white transition-colors">Browse Listings</Link></li>
              <li><Link href="/listings?type=house" className="hover:text-white transition-colors">Houses for Sale</Link></li>
              <li><Link href="/listings?type=condo" className="hover:text-white transition-colors">Condos for Sale</Link></li>
              <li><Link href="/listings?type=townhouse" className="hover:text-white transition-colors">Townhouses</Link></li>
              <li><Link href="/market-stats" className="hover:text-white transition-colors">Market Statistics</Link></li>
              <li><Link href="/mls-integration" className="hover:text-white transition-colors">MLS Integration</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/neighborhoods" className="hover:text-white transition-colors">Neighbourhoods</Link></li>
              <li><Link href="/agents" className="hover:text-white transition-colors">Find an Agent</Link></li>
              <li><Link href="/neighborhoods#downtown" className="hover:text-white transition-colors">Downtown Victoria</Link></li>
              <li><Link href="/neighborhoods#oak-bay" className="hover:text-white transition-colors">Oak Bay</Link></li>
              <li><Link href="/neighborhoods#saanich" className="hover:text-white transition-colors">Saanich</Link></li>
              <li><Link href="/neighborhoods#langford" className="hover:text-white transition-colors">Langford</Link></li>
            </ul>
          </div>

          {/* For Agents */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">For Agents</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/agent-onboarding" className="hover:text-white transition-colors">Join Island Listings</Link></li>
              <li><Link href="/agent-onboarding#benefits" className="hover:text-white transition-colors">Agent Benefits</Link></li>
              <li><Link href="/mls-integration" className="hover:text-white transition-colors">MLS Integration</Link></li>
              <li><Link href="/agent-onboarding#pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Island Listings. All rights reserved. Not affiliated with CREA or any real estate board.
          </p>
          <p className="text-xs text-white/40 max-w-xl text-center md:text-right">
            MLS&reg; property information is provided under copyright by the Victoria Real Estate Board and Vancouver Island Real Estate Board. The information is from sources deemed reliable but should not be relied upon without independent verification.
          </p>
        </div>
      </div>
    </footer>
  );
}
