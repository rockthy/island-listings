import { Button } from "@/components/ui/button";
import { TreePine, Home } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-fog flex items-center justify-center">
      <div className="max-w-lg mx-auto px-4 text-center py-20">
        <div className="w-20 h-20 bg-forest/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <TreePine className="w-10 h-10 text-forest" />
        </div>
        <h1
          className="text-6xl text-deep-forest mb-4"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          404
        </h1>
        <h2
          className="text-2xl text-deep-forest mb-4"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          Lost in the Forest
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          The page you're looking for seems to have wandered off the trail.
          Let's get you back to exploring Vancouver Island real estate.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button className="bg-forest hover:bg-forest-light text-white rounded-full px-6">
              <Home className="w-4 h-4 mr-2" /> Go Home
            </Button>
          </Link>
          <Link href="/listings">
            <Button variant="outline" className="border-forest text-forest hover:bg-forest hover:text-white rounded-full px-6">
              Browse Listings
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
