export interface Post {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  category: string;
  tags: string[];
  heroImage: string;
  excerpt: string;
  content: string;
  amazonLink: string;
  pros: string[];
  cons: string[];
  draft?: boolean;
  rating: number; // Score from 0-10
  specs: Record<string, string>; // Technical specifications
}
export const BLOG_POSTS: Post[] = [
  {
    slug: "best-4-season-tents-2024",
    title: "The 5 Best 4-Season Tents for Winter Camping (2024)",
    description: "Our comprehensive guide to the most durable and weather-resistant winter tents tested in alpine conditions.",
    pubDate: "2024-03-15",
    category: "Camping Gear",
    tags: ["Camping", "Winter", "Tents"],
    heroImage: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Conquer the elements with our top picks for the most durable and weather-resistant winter tents on the market.",
    amazonLink: "https://amazon.com/dp/example1",
    pros: ["Exceptional wind resistance", "Easy to pitch in snow", "Excellent ventilation"],
    cons: ["Higher weight profile", "Premium price tag"],
    rating: 9.4,
    specs: {
      "Weight": "6.8 lbs",
      "Capacity": "2-Person",
      "Floor Area": "31 sq ft",
      "Peak Height": "42 in",
      "Material": "70D Nylon Ripstop",
      "Poles": "DAC Featherlite NSL"
    },
    content: `
      <p>When the temperature drops and the wind starts to howl, your tent is the only thing standing between you and the harsh alpine environment.</p>
      <h2>What to Look For</h2>
      <p>A true winter tent needs to handle heavy snow loads and high-velocity winds. Look for multi-pole architectures and durable fabrics.</p>
    `
  },
  {
    slug: "ultralight-backpacking-essentials",
    title: "Ultralight Backpacking: Essential Gear for Long Distances",
    description: "How to cut your base weight without sacrificing safety. The definitive list of ultralight essentials.",
    pubDate: "2024-03-10",
    category: "Backpacking",
    tags: ["Backpacking", "Ultralight", "Hiking"],
    heroImage: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Cut your base weight without sacrificing safety. Here is the definitive list of ultralight essentials.",
    amazonLink: "https://amazon.com/dp/example2",
    pros: ["Drastically reduces fatigue", "Premium materials", "Space-saving design"],
    cons: ["Requires careful handling", "Expensive"],
    rating: 8.8,
    specs: {
      "Base Weight": "9.5 lbs",
      "Pack Volume": "45L - 55L",
      "Main Fabric": "Dyneema Composite",
      "Sleep System": "800-Fill Down",
      "Shelter Type": "Single-wall Tarp"
    },
    content: `
      <p>Every ounce counts when you're covering 20 miles a day. Shifting to an ultralight setup is a game-changer for long-distance hikers.</p>
    `
  },
  {
    slug: "top-rated-hiking-boots-guide",
    title: "Top Rated Hiking Boots: A Comprehensive Guide",
    description: "We tested 15 pairs of hiking boots on rocky terrain to find the best support and comfort for your feet.",
    pubDate: "2024-02-28",
    category: "Footwear",
    tags: ["Hiking", "Footwear", "Apparel"],
    heroImage: "https://images.unsplash.com/photo-1520639889313-727216bc35aa?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Find the perfect fit for your next trail adventure with our rigorous testing of the year's best boots.",
    amazonLink: "https://amazon.com/dp/example3",
    pros: ["Unbeatable ankle support", "Vibram outsoles", "Waterproof Gore-Tex"],
    cons: ["Long break-in period"],
    rating: 9.1,
    specs: {
      "Weight (Pair)": "2.4 lbs",
      "Upper": "Nubuck Leather",
      "Lining": "GORE-TEX Performance Comfort",
      "Midsole": "PU Monowrap",
      "Outsole": "Vibram Evo"
    },
    content: `
      <p>Your feet are your most important asset on the trail. Blisters can ruin a trip faster than a rainstorm.</p>
    `
  }
];