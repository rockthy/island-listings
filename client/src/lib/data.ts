// ============================================================
// Island Listings — Data Layer
// Pacific Northwest Naturalism Design
// Victoria & Vancouver Island Real Estate Platform
// ============================================================

export interface Listing {
  id: string;
  mlsNumber: string;
  title: string;
  address: string;
  neighborhood: string;
  city: string;
  province: string;
  postalCode: string;
  price: number;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize?: string;
  yearBuilt?: number;
  description: string;
  features: string[];
  images: string[];
  lat: number;
  lng: number;
  status: "active" | "pending" | "sold";
  daysOnMarket: number;
  agentId: string;
  openHouse?: { date: string; time: string };
  virtualTour?: boolean;
  createdAt: string;
}

export type PropertyType = "house" | "condo" | "townhouse" | "duplex" | "land" | "commercial";

export interface Agent {
  id: string;
  name: string;
  title: string;
  brokerage: string;
  phone: string;
  email: string;
  photo: string;
  bio: string;
  specialties: string[];
  neighborhoods: string[];
  yearsExperience: number;
  totalSales: number;
  avgRating: number;
  reviewCount: number;
  listings: string[];
  isPREC: boolean;
}

export interface Neighborhood {
  id: string;
  name: string;
  city: string;
  description: string;
  image: string;
  avgPrice: number;
  listingsCount: number;
  walkScore: number;
  transitScore: number;
  highlights: string[];
  lat: number;
  lng: number;
}

export interface MarketStat {
  month: string;
  avgPrice: number;
  medianPrice: number;
  totalSales: number;
  newListings: number;
  daysOnMarket: number;
  benchmarkPrice: number;
}

// Property images from Unsplash (varied, high quality)
const propertyImages = {
  house1: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
  house2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
  house3: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
  house4: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop",
  house5: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
  condo1: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
  condo2: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
  condo3: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
  townhouse1: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop",
  townhouse2: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
  interior1: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
  interior2: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
  interior3: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop",
  kitchen1: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
  land1: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
};

const agentPhotos = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
];

export const agents: Agent[] = [
  {
    id: "agent-1",
    name: "Sarah Mitchell",
    title: "Personal Real Estate Corporation",
    brokerage: "Pacific West Realty",
    phone: "(250) 555-0142",
    email: "sarah@pacificwestrealty.ca",
    photo: agentPhotos[0],
    bio: "With over 15 years of experience in the Greater Victoria market, Sarah specializes in waterfront properties and luxury homes. Her deep knowledge of the local market and commitment to client satisfaction has earned her a reputation as one of the island's top-producing agents.",
    specialties: ["Waterfront", "Luxury Homes", "Investment Properties"],
    neighborhoods: ["Oak Bay", "Fairfield", "James Bay"],
    yearsExperience: 15,
    totalSales: 342,
    avgRating: 4.9,
    reviewCount: 127,
    listings: ["listing-1", "listing-5", "listing-9"],
    isPREC: true,
  },
  {
    id: "agent-2",
    name: "James Chen",
    title: "Licensed Realtor",
    brokerage: "Island Home Group",
    phone: "(250) 555-0198",
    email: "james@islandhomegroup.ca",
    photo: agentPhotos[2],
    bio: "James brings a data-driven approach to real estate, combining market analytics with personalized service. Specializing in first-time buyers and condominiums in the downtown core, he makes the buying process transparent and stress-free.",
    specialties: ["Condos", "First-Time Buyers", "Downtown"],
    neighborhoods: ["Downtown", "Harris Green", "North Park"],
    yearsExperience: 8,
    totalSales: 186,
    avgRating: 4.8,
    reviewCount: 89,
    listings: ["listing-2", "listing-6", "listing-10"],
    isPREC: false,
  },
  {
    id: "agent-3",
    name: "Emily Westwood",
    title: "Personal Real Estate Corporation",
    brokerage: "Coastal Properties BC",
    phone: "(250) 555-0234",
    email: "emily@coastalpropertiesbc.ca",
    photo: agentPhotos[1],
    bio: "Emily is passionate about helping families find their forever homes in Victoria's most sought-after neighborhoods. Her background in interior design gives her a unique eye for property potential and staging.",
    specialties: ["Family Homes", "Staging", "Saanich Peninsula"],
    neighborhoods: ["Saanich", "Gordon Head", "Cordova Bay"],
    yearsExperience: 12,
    totalSales: 278,
    avgRating: 4.9,
    reviewCount: 156,
    listings: ["listing-3", "listing-7", "listing-11"],
    isPREC: true,
  },
  {
    id: "agent-4",
    name: "Michael Torres",
    title: "Licensed Realtor",
    brokerage: "West Shore Realty Group",
    phone: "(250) 555-0312",
    email: "michael@westshorerealty.ca",
    photo: agentPhotos[4],
    bio: "Michael focuses on the rapidly growing West Shore communities of Langford, Colwood, and Sooke. He helps buyers discover the incredible value and lifestyle these areas offer compared to the urban core.",
    specialties: ["New Construction", "West Shore", "Investment"],
    neighborhoods: ["Langford", "Colwood", "Sooke"],
    yearsExperience: 6,
    totalSales: 124,
    avgRating: 4.7,
    reviewCount: 67,
    listings: ["listing-4", "listing-8", "listing-12"],
    isPREC: false,
  },
  {
    id: "agent-5",
    name: "Rachel Nguyen",
    title: "Personal Real Estate Corporation",
    brokerage: "Pacific West Realty",
    phone: "(250) 555-0456",
    email: "rachel@pacificwestrealty.ca",
    photo: agentPhotos[3],
    bio: "Rachel is a top-producing agent with a focus on the Saanich Peninsula and Sidney. Her extensive network and negotiation skills consistently deliver exceptional results for her clients.",
    specialties: ["Sidney", "Acreages", "Retirement Homes"],
    neighborhoods: ["Sidney", "North Saanich", "Central Saanich"],
    yearsExperience: 10,
    totalSales: 215,
    avgRating: 4.8,
    reviewCount: 98,
    listings: ["listing-13", "listing-14"],
    isPREC: true,
  },
  {
    id: "agent-6",
    name: "David Park",
    title: "Licensed Realtor",
    brokerage: "Island Home Group",
    phone: "(250) 555-0567",
    email: "david@islandhomegroup.ca",
    photo: agentPhotos[5],
    bio: "David specializes in heritage homes and character properties throughout Victoria's established neighborhoods. His passion for architecture and local history helps buyers appreciate the unique charm of island living.",
    specialties: ["Heritage Homes", "Character Properties", "Fernwood"],
    neighborhoods: ["Fernwood", "Jubilee", "Rockland"],
    yearsExperience: 9,
    totalSales: 167,
    avgRating: 4.7,
    reviewCount: 72,
    listings: ["listing-15", "listing-16"],
    isPREC: false,
  },
];

export const listings: Listing[] = [
  {
    id: "listing-1",
    mlsNumber: "V123456",
    title: "Stunning Waterfront Estate in Oak Bay",
    address: "2845 Beach Drive",
    neighborhood: "Oak Bay",
    city: "Victoria",
    province: "BC",
    postalCode: "V8R 6L2",
    price: 3250000,
    propertyType: "house",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4200,
    lotSize: "0.45 acres",
    yearBuilt: 2018,
    description: "Breathtaking oceanfront estate with panoramic views of the Strait of Juan de Fuca and the Olympic Mountains. This architectural masterpiece features floor-to-ceiling windows, a gourmet chef's kitchen, heated floors throughout, and a private beach access path. The expansive outdoor living space includes a heated infinity pool and professional landscaping.",
    features: ["Ocean Views", "Heated Pool", "Smart Home", "Wine Cellar", "3-Car Garage", "Beach Access"],
    images: [propertyImages.house1, propertyImages.interior1, propertyImages.kitchen1, propertyImages.interior2],
    lat: 48.4284,
    lng: -123.3066,
    status: "active",
    daysOnMarket: 12,
    agentId: "agent-1",
    virtualTour: true,
    createdAt: "2026-03-28",
  },
  {
    id: "listing-2",
    mlsNumber: "V234567",
    title: "Modern Downtown Condo with Harbour Views",
    address: "1001-848 Yates Street",
    neighborhood: "Downtown",
    city: "Victoria",
    province: "BC",
    postalCode: "V8W 0G2",
    price: 769000,
    propertyType: "condo",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 998,
    yearBuilt: 2020,
    description: "Sleek and contemporary 2-bedroom condo in the heart of downtown Victoria. This corner unit boasts stunning harbour views, an open-concept living area with premium finishes, quartz countertops, and a spacious balcony perfect for entertaining. Walking distance to restaurants, shops, and the waterfront.",
    features: ["Harbour Views", "In-Suite Laundry", "Concierge", "Fitness Centre", "Rooftop Terrace", "Bike Storage"],
    images: [propertyImages.condo1, propertyImages.interior3, propertyImages.condo2],
    lat: 48.4265,
    lng: -123.3617,
    status: "active",
    daysOnMarket: 8,
    agentId: "agent-2",
    openHouse: { date: "2026-04-12", time: "1:00 PM - 3:00 PM" },
    createdAt: "2026-04-01",
  },
  {
    id: "listing-3",
    mlsNumber: "V345678",
    title: "Charming Family Home in Gordon Head",
    address: "4127 Lambrick Way",
    neighborhood: "Gordon Head",
    city: "Saanich",
    province: "BC",
    postalCode: "V8N 4S1",
    price: 1195000,
    propertyType: "house",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2650,
    lotSize: "0.22 acres",
    yearBuilt: 1995,
    description: "Beautifully updated family home in the desirable Gordon Head neighborhood, close to UVic and top-rated schools. Features include a renovated kitchen with island, hardwood floors, a bright sunroom, and a fully fenced backyard with mature fruit trees and a garden shed.",
    features: ["Updated Kitchen", "Hardwood Floors", "Fenced Yard", "Near UVic", "Garden", "Double Garage"],
    images: [propertyImages.house2, propertyImages.interior2, propertyImages.kitchen1, propertyImages.interior1],
    lat: 48.4631,
    lng: -123.3131,
    status: "active",
    daysOnMarket: 21,
    agentId: "agent-3",
    openHouse: { date: "2026-04-13", time: "2:00 PM - 4:00 PM" },
    createdAt: "2026-03-19",
  },
  {
    id: "listing-4",
    mlsNumber: "V456789",
    title: "Brand New Townhouse in Langford",
    address: "17-785 Central Spur Road",
    neighborhood: "Langford",
    city: "Langford",
    province: "BC",
    postalCode: "V9A 7S1",
    price: 749900,
    propertyType: "townhouse",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 1450,
    yearBuilt: 2026,
    description: "Brand new construction in Langford's vibrant Westshore community. This modern townhouse features an open-concept main floor, high ceilings, a gourmet kitchen with stainless steel appliances, and a private rooftop patio with mountain views. Steps to shopping, transit, and parks.",
    features: ["New Construction", "Rooftop Patio", "Mountain Views", "EV Charging", "Air Conditioning", "Storage"],
    images: [propertyImages.townhouse1, propertyImages.interior3, propertyImages.townhouse2],
    lat: 48.4498,
    lng: -123.5046,
    status: "active",
    daysOnMarket: 5,
    agentId: "agent-4",
    virtualTour: true,
    createdAt: "2026-04-04",
  },
  {
    id: "listing-5",
    mlsNumber: "V567890",
    title: "Heritage Character Home in Fairfield",
    address: "198 Olive Street",
    neighborhood: "Fairfield",
    city: "Victoria",
    province: "BC",
    postalCode: "V8S 3H3",
    price: 1795000,
    propertyType: "house",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 2614,
    lotSize: "0.18 acres",
    yearBuilt: 1912,
    description: "Exquisite heritage home in the heart of Fairfield, meticulously restored to blend original character with modern luxury. Features include original woodwork, stained glass windows, a chef's kitchen, and a beautifully landscaped English garden. Walking distance to Beacon Hill Park and the waterfront.",
    features: ["Heritage Character", "Restored Woodwork", "English Garden", "Near Beacon Hill", "Legal Suite", "Heated Floors"],
    images: [propertyImages.house3, propertyImages.interior1, propertyImages.interior2, propertyImages.kitchen1],
    lat: 48.4142,
    lng: -123.3477,
    status: "active",
    daysOnMarket: 15,
    agentId: "agent-1",
    openHouse: { date: "2026-04-12", time: "11:00 AM - 1:00 PM" },
    createdAt: "2026-03-25",
  },
  {
    id: "listing-6",
    mlsNumber: "V678901",
    title: "Bright Studio in James Bay",
    address: "305-838 Broughton Street",
    neighborhood: "James Bay",
    city: "Victoria",
    province: "BC",
    postalCode: "V8W 1E4",
    price: 445000,
    propertyType: "condo",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 564,
    yearBuilt: 2005,
    description: "Bright and well-maintained studio condo in the walkable James Bay neighborhood. Perfect for first-time buyers or investors. Features include in-suite laundry, a balcony with partial ocean views, and secure underground parking. Steps to the Legislature, Inner Harbour, and Fisherman's Wharf.",
    features: ["Balcony", "Ocean Glimpses", "Underground Parking", "In-Suite Laundry", "Near Harbour", "Pet Friendly"],
    images: [propertyImages.condo3, propertyImages.interior3, propertyImages.condo2],
    lat: 48.4192,
    lng: -123.3667,
    status: "active",
    daysOnMarket: 30,
    agentId: "agent-2",
    createdAt: "2026-03-10",
  },
  {
    id: "listing-7",
    mlsNumber: "V789012",
    title: "Spacious Rancher in Cordova Bay",
    address: "5089 Cordova Bay Road",
    neighborhood: "Cordova Bay",
    city: "Saanich",
    province: "BC",
    postalCode: "V8Y 2K4",
    price: 1450000,
    propertyType: "house",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    lotSize: "0.35 acres",
    yearBuilt: 1985,
    description: "Wonderful single-level rancher on a generous lot in peaceful Cordova Bay. This home features vaulted ceilings, a cozy fireplace, updated bathrooms, and a sun-drenched deck overlooking the private backyard. Minutes to Cordova Bay Beach and the Mattick's Farm shops.",
    features: ["Single Level", "Large Lot", "Vaulted Ceilings", "Near Beach", "Updated Bathrooms", "Workshop"],
    images: [propertyImages.house4, propertyImages.interior1, propertyImages.interior2],
    lat: 48.4889,
    lng: -123.3372,
    status: "active",
    daysOnMarket: 18,
    agentId: "agent-3",
    createdAt: "2026-03-22",
  },
  {
    id: "listing-8",
    mlsNumber: "V890123",
    title: "Modern Duplex in Colwood",
    address: "312 Latoria Boulevard",
    neighborhood: "Colwood",
    city: "Colwood",
    province: "BC",
    postalCode: "V9C 0M2",
    price: 899000,
    propertyType: "duplex",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 1800,
    yearBuilt: 2024,
    description: "Contemporary side-by-side duplex in the growing Royal Bay community. Live in one side and rent the other! Features include modern finishes, an open floor plan, a private patio, and mountain views. Close to Royal Bay Beach, schools, and the new shopping centre.",
    features: ["Revenue Potential", "Mountain Views", "Modern Finishes", "Near Beach", "EV Ready", "Patio"],
    images: [propertyImages.house5, propertyImages.interior3, propertyImages.townhouse1],
    lat: 48.4268,
    lng: -123.4962,
    status: "active",
    daysOnMarket: 10,
    agentId: "agent-4",
    virtualTour: true,
    createdAt: "2026-03-30",
  },
  {
    id: "listing-9",
    mlsNumber: "V901234",
    title: "Luxury Penthouse at The Promontory",
    address: "PH1-21 Dallas Road",
    neighborhood: "James Bay",
    city: "Victoria",
    province: "BC",
    postalCode: "V8V 4Z9",
    price: 2850000,
    propertyType: "condo",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2400,
    yearBuilt: 2022,
    description: "Spectacular penthouse with 270-degree ocean views from the Strait of Juan de Fuca to the Olympic Mountains. This rare offering features soaring ceilings, a private rooftop terrace, a gourmet kitchen with top-of-the-line appliances, and two parking stalls. The building offers a concierge, gym, and guest suite.",
    features: ["Penthouse", "270° Ocean Views", "Rooftop Terrace", "Concierge", "2 Parking Stalls", "Guest Suite"],
    images: [propertyImages.condo1, propertyImages.interior1, propertyImages.kitchen1, propertyImages.interior3],
    lat: 48.4115,
    lng: -123.3712,
    status: "active",
    daysOnMarket: 3,
    agentId: "agent-1",
    createdAt: "2026-04-06",
  },
  {
    id: "listing-10",
    mlsNumber: "V012345",
    title: "Cozy Condo Near Beacon Hill Park",
    address: "506-420 Linden Avenue",
    neighborhood: "Fairfield",
    city: "Victoria",
    province: "BC",
    postalCode: "V8V 4G3",
    price: 668888,
    propertyType: "condo",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1194,
    yearBuilt: 2010,
    description: "Spacious 2-bedroom condo just steps from Beacon Hill Park and the Cook Street Village. This well-maintained unit features a bright open layout, a large master suite with walk-in closet, and a generous balcony. The building is pet-friendly and offers secure parking.",
    features: ["Near Beacon Hill", "Balcony", "Walk-in Closet", "Pet Friendly", "Secure Parking", "Storage Locker"],
    images: [propertyImages.condo2, propertyImages.interior2, propertyImages.condo3],
    lat: 48.4162,
    lng: -123.3522,
    status: "active",
    daysOnMarket: 14,
    agentId: "agent-2",
    createdAt: "2026-03-26",
  },
  {
    id: "listing-11",
    mlsNumber: "V112233",
    title: "Executive Home in Broadmead",
    address: "4456 Chatterton Way",
    neighborhood: "Broadmead",
    city: "Saanich",
    province: "BC",
    postalCode: "V8X 5J2",
    price: 1650000,
    propertyType: "house",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    lotSize: "0.28 acres",
    yearBuilt: 2002,
    description: "Elegant executive home in the prestigious Broadmead community. This beautifully appointed residence features a grand foyer, formal living and dining rooms, a family room with stone fireplace, and a private backyard oasis with hot tub. Close to Broadmead Village and top schools.",
    features: ["Executive Home", "Stone Fireplace", "Hot Tub", "Grand Foyer", "Near Schools", "Triple Garage"],
    images: [propertyImages.house2, propertyImages.interior1, propertyImages.kitchen1, propertyImages.interior2],
    lat: 48.4752,
    lng: -123.3567,
    status: "active",
    daysOnMarket: 25,
    agentId: "agent-3",
    createdAt: "2026-03-15",
  },
  {
    id: "listing-12",
    mlsNumber: "V223344",
    title: "Affordable Starter in View Royal",
    address: "108-280 Island Highway",
    neighborhood: "View Royal",
    city: "View Royal",
    province: "BC",
    postalCode: "V9B 1G5",
    price: 485000,
    propertyType: "condo",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 850,
    yearBuilt: 2008,
    description: "Great opportunity for first-time buyers! This well-maintained 2-bedroom condo in View Royal offers easy access to the Galloping Goose Trail, Thetis Lake, and the West Shore. Features include an updated kitchen, in-suite laundry, and a covered patio.",
    features: ["Affordable", "Near Trails", "Updated Kitchen", "Covered Patio", "In-Suite Laundry", "Storage"],
    images: [propertyImages.condo3, propertyImages.interior3, propertyImages.condo1],
    lat: 48.4452,
    lng: -123.4312,
    status: "active",
    daysOnMarket: 35,
    agentId: "agent-4",
    createdAt: "2026-03-05",
  },
  {
    id: "listing-13",
    mlsNumber: "V334455",
    title: "Oceanview Acreage in North Saanich",
    address: "10250 West Saanich Road",
    neighborhood: "North Saanich",
    city: "North Saanich",
    province: "BC",
    postalCode: "V8L 3X8",
    price: 2100000,
    propertyType: "house",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2800,
    lotSize: "2.5 acres",
    yearBuilt: 1990,
    description: "Rare 2.5-acre oceanview property in North Saanich with a well-maintained 3-bedroom home. Enjoy sweeping views of Haro Strait and the Gulf Islands from the wrap-around deck. Features include a barn, paddock, orchard, and endless potential for hobby farming or subdivision.",
    features: ["2.5 Acres", "Ocean Views", "Barn", "Orchard", "Subdivision Potential", "Wrap-around Deck"],
    images: [propertyImages.house3, propertyImages.land1, propertyImages.interior1],
    lat: 48.6112,
    lng: -123.4189,
    status: "active",
    daysOnMarket: 42,
    agentId: "agent-5",
    createdAt: "2026-02-26",
  },
  {
    id: "listing-14",
    mlsNumber: "V445566",
    title: "Sidney Waterfront Townhome",
    address: "3-2320 Harbour Road",
    neighborhood: "Sidney",
    city: "Sidney",
    province: "BC",
    postalCode: "V8L 2P6",
    price: 1125000,
    propertyType: "townhouse",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1650,
    yearBuilt: 2015,
    description: "Stunning waterfront townhome in the charming seaside town of Sidney. This end unit features unobstructed ocean views, a private patio steps from the water, and a bright open floor plan. Walk to Sidney's shops, restaurants, and the famous bookstores.",
    features: ["Waterfront", "End Unit", "Ocean Views", "Private Patio", "Walk to Town", "Secure Parking"],
    images: [propertyImages.townhouse2, propertyImages.interior2, propertyImages.condo1],
    lat: 48.6505,
    lng: -123.3962,
    status: "active",
    daysOnMarket: 7,
    agentId: "agent-5",
    openHouse: { date: "2026-04-13", time: "1:00 PM - 3:00 PM" },
    createdAt: "2026-04-02",
  },
  {
    id: "listing-15",
    mlsNumber: "V556677",
    title: "Victorian Character Home in Fernwood",
    address: "1294 Denman Street",
    neighborhood: "Fernwood",
    city: "Victoria",
    province: "BC",
    postalCode: "V8T 1L8",
    price: 925000,
    propertyType: "house",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1650,
    lotSize: "0.12 acres",
    yearBuilt: 1908,
    description: "Lovingly maintained Victorian-era home in the vibrant Fernwood neighborhood. Original details include crown mouldings, pocket doors, and a stunning front porch. Updated systems, a modern kitchen, and a legal basement suite make this a perfect blend of old and new.",
    features: ["Victorian Character", "Legal Suite", "Crown Mouldings", "Updated Systems", "Front Porch", "Near Village"],
    images: [propertyImages.house4, propertyImages.interior2, propertyImages.kitchen1],
    lat: 48.4352,
    lng: -123.3452,
    status: "active",
    daysOnMarket: 20,
    agentId: "agent-6",
    createdAt: "2026-03-20",
  },
  {
    id: "listing-16",
    mlsNumber: "V667788",
    title: "Rockland Estate with City Views",
    address: "1580 Rockland Avenue",
    neighborhood: "Rockland",
    city: "Victoria",
    province: "BC",
    postalCode: "V8S 1W1",
    price: 2450000,
    propertyType: "house",
    bedrooms: 6,
    bathrooms: 5,
    sqft: 4800,
    lotSize: "0.55 acres",
    yearBuilt: 1925,
    description: "Magnificent Rockland estate on over half an acre of manicured grounds. This grand residence features original leaded glass windows, a sweeping staircase, multiple fireplaces, and panoramic views of the city and harbour. A rare opportunity to own a piece of Victoria's history.",
    features: ["Estate Property", "City Views", "Multiple Fireplaces", "Leaded Glass", "Manicured Grounds", "Heritage"],
    images: [propertyImages.house1, propertyImages.interior1, propertyImages.interior2, propertyImages.kitchen1],
    lat: 48.4228,
    lng: -123.3412,
    status: "active",
    daysOnMarket: 45,
    agentId: "agent-6",
    virtualTour: true,
    createdAt: "2026-02-23",
  },
];

export const neighborhoods: Neighborhood[] = [
  {
    id: "downtown",
    name: "Downtown Victoria",
    city: "Victoria",
    description: "The vibrant heart of the city with heritage architecture, world-class dining, boutique shopping, and the iconic Inner Harbour. A walkable urban lifestyle with everything at your doorstep.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663270831506/acGtnPuRuJdfV3V3jmW3gW/neighborhood-downtown-ZK9XuT82Ng3Muhzrabgnd8.webp",
    avgPrice: 625000,
    listingsCount: 87,
    walkScore: 97,
    transitScore: 72,
    highlights: ["Inner Harbour", "Chinatown", "Market Square", "Royal BC Museum"],
    lat: 48.4284,
    lng: -123.3656,
  },
  {
    id: "oak-bay",
    name: "Oak Bay",
    city: "Victoria",
    description: "Known as 'The Tweed Curtain,' Oak Bay is an affluent seaside community with tree-lined streets, heritage homes, and a charming village centre. Home to the Victoria Golf Club and stunning waterfront parks.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663270831506/acGtnPuRuJdfV3V3jmW3gW/neighborhood-oakbay-FrKFcPH4iekCFzxXHZ48xZ.webp",
    avgPrice: 1450000,
    listingsCount: 42,
    walkScore: 78,
    transitScore: 55,
    highlights: ["Oak Bay Village", "Willows Beach", "Victoria Golf Club", "Uplands Park"],
    lat: 48.4263,
    lng: -123.3177,
  },
  {
    id: "fairfield",
    name: "Fairfield",
    city: "Victoria",
    description: "One of Victoria's most desirable neighborhoods, Fairfield offers proximity to Beacon Hill Park, Cook Street Village, and the Dallas Road waterfront. A perfect blend of character homes and modern living.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    avgPrice: 1100000,
    listingsCount: 56,
    walkScore: 92,
    transitScore: 65,
    highlights: ["Beacon Hill Park", "Cook Street Village", "Dallas Road", "Ross Bay Cemetery"],
    lat: 48.4142,
    lng: -123.3477,
  },
  {
    id: "james-bay",
    name: "James Bay",
    city: "Victoria",
    description: "A walkable waterfront neighborhood adjacent to the Inner Harbour and Legislature. James Bay offers a mix of heritage homes, condos, and the beloved Fisherman's Wharf with its floating homes and fish & chips.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    avgPrice: 575000,
    listingsCount: 63,
    walkScore: 95,
    transitScore: 70,
    highlights: ["Fisherman's Wharf", "Legislature", "Ogden Point", "Menzies Street"],
    lat: 48.4115,
    lng: -123.3712,
  },
  {
    id: "saanich",
    name: "Saanich",
    city: "Saanich",
    description: "The largest municipality in Greater Victoria, Saanich offers diverse neighborhoods from suburban family communities to rural acreages. Home to UVic, Mount Douglas, and excellent schools.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    avgPrice: 1050000,
    listingsCount: 124,
    walkScore: 45,
    transitScore: 40,
    highlights: ["UVic", "Mount Douglas", "Elk Lake", "Broadmead Village"],
    lat: 48.4631,
    lng: -123.3131,
  },
  {
    id: "langford",
    name: "Langford",
    city: "Langford",
    description: "The fastest-growing community on Vancouver Island, Langford offers new construction, family-friendly amenities, and incredible value. Home to Costco, Goldstream Provincial Park, and the Westshore Town Centre.",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop",
    avgPrice: 785000,
    listingsCount: 98,
    walkScore: 35,
    transitScore: 30,
    highlights: ["Goldstream Park", "Westshore Town Centre", "Florence Lake", "Bear Mountain"],
    lat: 48.4498,
    lng: -123.5046,
  },
  {
    id: "sidney",
    name: "Sidney",
    city: "Sidney",
    description: "A charming seaside town known as the 'Booktown of Canada.' Sidney offers a relaxed coastal lifestyle, a vibrant waterfront, and easy access to BC Ferries and the Victoria International Airport.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    avgPrice: 875000,
    listingsCount: 34,
    walkScore: 72,
    transitScore: 35,
    highlights: ["Sidney Pier", "Bookstores", "BC Ferries", "Shaw Ocean Discovery"],
    lat: 48.6505,
    lng: -123.3962,
  },
  {
    id: "sooke",
    name: "Sooke",
    city: "Sooke",
    description: "A nature lover's paradise on the southwestern tip of Vancouver Island. Sooke offers rugged coastline, old-growth forests, and a tight-knit community feel. Popular with outdoor enthusiasts and those seeking affordable island living.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
    avgPrice: 695000,
    listingsCount: 45,
    walkScore: 20,
    transitScore: 15,
    highlights: ["East Sooke Park", "Sooke Potholes", "Whiffin Spit", "Sooke Harbour"],
    lat: 48.3745,
    lng: -123.7256,
  },
];

export const marketStats: MarketStat[] = [
  { month: "Oct 2025", avgPrice: 892000, medianPrice: 825000, totalSales: 542, newListings: 1245, daysOnMarket: 28, benchmarkPrice: 878000 },
  { month: "Nov 2025", avgPrice: 885000, medianPrice: 818000, totalSales: 498, newListings: 1102, daysOnMarket: 31, benchmarkPrice: 872000 },
  { month: "Dec 2025", avgPrice: 878000, medianPrice: 812000, totalSales: 385, newListings: 856, daysOnMarket: 34, benchmarkPrice: 865000 },
  { month: "Jan 2026", avgPrice: 882000, medianPrice: 815000, totalSales: 412, newListings: 1356, daysOnMarket: 32, benchmarkPrice: 870000 },
  { month: "Feb 2026", avgPrice: 895000, medianPrice: 830000, totalSales: 478, newListings: 1489, daysOnMarket: 29, benchmarkPrice: 882000 },
  { month: "Mar 2026", avgPrice: 912000, medianPrice: 845000, totalSales: 567, newListings: 1678, daysOnMarket: 26, benchmarkPrice: 898000 },
];

// Helper functions
export function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1)}M`;
  }
  return `$${price.toLocaleString()}`;
}

export function formatPriceFull(price: number): string {
  return `$${price.toLocaleString()}`;
}

export function getListingsByAgent(agentId: string): Listing[] {
  return listings.filter(l => l.agentId === agentId);
}

export function getAgentById(agentId: string): Agent | undefined {
  return agents.find(a => a.id === agentId);
}

export function getListingById(listingId: string): Listing | undefined {
  return listings.find(l => l.id === listingId);
}

export function getNeighborhoodById(id: string): Neighborhood | undefined {
  return neighborhoods.find(n => n.id === id);
}

export function filterListings(filters: {
  search?: string;
  propertyType?: PropertyType | "all";
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  minBaths?: number;
  neighborhood?: string;
  city?: string;
}): Listing[] {
  return listings.filter(listing => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      const match = listing.address.toLowerCase().includes(s) ||
        listing.neighborhood.toLowerCase().includes(s) ||
        listing.city.toLowerCase().includes(s) ||
        listing.title.toLowerCase().includes(s) ||
        listing.mlsNumber.toLowerCase().includes(s);
      if (!match) return false;
    }
    if (filters.propertyType && filters.propertyType !== "all" && listing.propertyType !== filters.propertyType) return false;
    if (filters.minPrice && listing.price < filters.minPrice) return false;
    if (filters.maxPrice && listing.price > filters.maxPrice) return false;
    if (filters.minBeds && listing.bedrooms < filters.minBeds) return false;
    if (filters.minBaths && listing.bathrooms < filters.minBaths) return false;
    if (filters.neighborhood && listing.neighborhood.toLowerCase() !== filters.neighborhood.toLowerCase()) return false;
    if (filters.city && listing.city.toLowerCase() !== filters.city.toLowerCase()) return false;
    return true;
  });
}
