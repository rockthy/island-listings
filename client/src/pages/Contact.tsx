/* Contact Page — Pacific Northwest Naturalism */

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      <div className="pt-24 pb-12 bg-white border-b border-border">
        <div className="container">
          <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Get in Touch</p>
          <h1 className="text-3xl md:text-4xl text-deep-forest mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Contact Us
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Have questions about Island Listings? Whether you're a buyer, seller, or agent, we're here to help.
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <h3 className="font-semibold text-deep-forest mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-forest mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Phone</div>
                    <a href="tel:2505550100" className="text-sm text-muted-foreground hover:text-forest">(250) 555-0100</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-forest mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Email</div>
                    <a href="mailto:info@islandlistings.ca" className="text-sm text-muted-foreground hover:text-forest">info@islandlistings.ca</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-forest mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Office</div>
                    <p className="text-sm text-muted-foreground">1234 Government Street<br />Victoria, BC V8W 1Y2</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-forest mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Hours</div>
                    <p className="text-sm text-muted-foreground">Mon-Fri: 9:00 AM - 5:00 PM<br />Sat: 10:00 AM - 3:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-border/50">
              <h3 className="text-xl text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">First Name</label>
                    <Input required className="rounded-xl" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Last Name</label>
                    <Input required className="rounded-xl" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Email</label>
                  <Input type="email" required className="rounded-xl" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Subject</label>
                  <Input required className="rounded-xl" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <textarea required rows={5} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 resize-none" placeholder="Tell us more..." />
                </div>
                <Button type="submit" className="bg-forest hover:bg-forest-light text-white rounded-xl px-8">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
