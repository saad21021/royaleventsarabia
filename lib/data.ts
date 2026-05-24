import { Baby, BriefcaseBusiness, Cake, Camera, Crown, Gem, Heart, Music, PartyPopper, Sparkles, Utensils } from "lucide-react";

export const brand = {
  name: "Royal Events Arabia",
  whatsapp: "+96897862026",
  instagram: "https://www.instagram.com/royaleventsarabia?igsh=MWdkdHFyY2h3bmkxaQ==",
  email: "hello@royaleventsarabia.com",
  location: "Muscat, Oman"
};

export const categories = [
  { title: "Wedding", icon: Heart, description: "Elegant ceremonies, reception styling, and guest experiences." },
  { title: "Birthday", icon: Cake, description: "Personalized celebrations from intimate dinners to grand parties." },
  { title: "Engagement", icon: Gem, description: "Romantic settings, floral moments, and family-first planning." },
  { title: "Anniversary", icon: Crown, description: "Private milestones designed with warmth and refinement." },
  { title: "Baby Shower", icon: Baby, description: "Soft palettes, curated decor, and memorable keepsakes." },
  { title: "Corporate Event", icon: BriefcaseBusiness, description: "Premium gatherings, launches, and executive receptions." }
];

export const venues = [
  {
    id: "royal-garden-wedding",
    title: "Royal Garden Majlis",
    location: "Al Mouj, Muscat",
    rating: 4.9,
    capacity: "80-240 guests",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    description: "A graceful indoor-outdoor venue with garden lighting, majlis seating, and private family zones.",
    tags: ["Wedding", "Engagement", "Family"]
  },
  {
    id: "sapphire-ballroom",
    title: "Sapphire Ballroom",
    location: "Qurum, Muscat",
    rating: 4.8,
    capacity: "120-420 guests",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    description: "A luminous ballroom for polished receptions, corporate dinners, and anniversary celebrations.",
    tags: ["Corporate Event", "Anniversary"]
  },
  {
    id: "palm-courtyard",
    title: "Palm Courtyard Villa",
    location: "Azaiba, Muscat",
    rating: 4.7,
    capacity: "40-160 guests",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=80",
    description: "A private villa venue with courtyard dining, poolside styling, and relaxed luxury ambience.",
    tags: ["Birthday", "Baby Shower", "Private Party"]
  }
];

export const vendors = [
  {
    title: "Royal Floral Atelier",
    specialty: "Decorator",
    location: "Muscat",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80",
    description: "Bespoke balloon arches, carriage-inspired stages, florals, and soft blue signature palettes."
  },
  {
    title: "Majlis Table Studio",
    specialty: "Caterer",
    location: "Seeb",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    description: "Refined family-style menus, dessert stations, and beautifully arranged hospitality tables."
  },
  {
    title: "Golden Hour Frames",
    specialty: "Photographer",
    location: "Muscat",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80",
    description: "Warm editorial coverage for weddings, engagements, birthdays, and family functions."
  }
];

export const services = [
  { title: "Event Decoration", icon: Sparkles, description: "Concept boards, florals, balloon styling, stage backdrops, and tablescapes.", image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=1000&q=80" },
  { title: "Catering", icon: Utensils, description: "Curated menus, dessert displays, beverage counters, and guest hospitality.", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80" },
  { title: "Photography", icon: Camera, description: "Portraits, event coverage, reels-ready moments, and edited galleries.", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80" },
  { title: "Entertainment", icon: Music, description: "Hosts, acoustic sets, family-friendly performers, and sound coordination.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80" },
  { title: "Private Parties", icon: PartyPopper, description: "Complete planning support for home celebrations and villa gatherings.", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80" }
];

export const gallery = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=900&q=80"
];

export const testimonials = [
  { name: "Aisha M.", event: "Engagement celebration", quote: "The inquiry process felt personal, calm, and beautifully curated from the first message." },
  { name: "Fatima & Noor", event: "Baby shower", quote: "We found decorators and photography options in one place without the pressure of payments or packages." },
  { name: "Khalid S.", event: "Corporate reception", quote: "The vendor dashboard concept makes follow-ups clear and professional for our team." }
];

export const inquiries = [
  { event: "Garden engagement", vendor: "Royal Floral Atelier", status: "Awaiting reply", date: "24 May 2026" },
  { event: "Birthday dinner", vendor: "Palm Courtyard Villa", status: "Consultation booked", date: "19 May 2026" },
  { event: "Anniversary portraits", vendor: "Golden Hour Frames", status: "Details shared", date: "12 May 2026" }
];
