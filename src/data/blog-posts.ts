export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  heroImage: string;
  excerpt: string;
  content: string;
  amazonLink: string;
  pros: string[];
  cons: string[];
}
export const BLOG_POSTS: Post[] = [
  {
    slug: "best-4-season-tents-2024",
    title: "The 5 Best 4-Season Tents for Winter Camping (2024)",
    date: "2024-03-15",
    category: "Camping Gear",
    heroImage: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Conquer the elements with our top picks for the most durable and weather-resistant winter tents on the market.",
    amazonLink: "https://amazon.com/dp/example1",
    pros: ["Exceptional wind resistance", "Easy to pitch in snow", "Excellent ventilation"],
    cons: ["Higher weight profile", "Premium price tag"],
    content: `
      <p>When the temperature drops and the wind starts to howl, your tent is the only thing standing between you and the harsh alpine environment. Choosing the right 4-season tent is critical for safety and comfort.</p>
      <h2>What to Look For</h2>
      <p>A true winter tent needs to handle heavy snow loads and high-velocity winds. Look for multi-pole architectures and durable fabrics.</p>
      <h2>Top Pick: The Alpine Guardian</h2>
      <p>The Alpine Guardian has consistently outperformed competitors in high-altitude tests. Its geodesic dome design ensures that snow slides off rather than accumulating on the roof.</p>
    `
  },
  {
    slug: "ultralight-backpacking-essentials",
    title: "Ultralight Backpacking: Essential Gear for Long Distances",
    date: "2024-03-10",
    category: "Backpacking",
    heroImage: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Cut your base weight without sacrificing safety. Here is the definitive list of ultralight essentials.",
    amazonLink: "https://amazon.com/dp/example2",
    pros: ["Drastically reduces fatigue", "Premium materials", "Space-saving design"],
    cons: ["Requires careful handling", "Expensive"],
    content: `
      <p>Every ounce counts when you're covering 20 miles a day. Shifting to an ultralight setup is a game-changer for long-distance hikers.</p>
      <h2>The Big Three</h2>
      <p>Focus your weight-saving efforts on your tent, sleep system, and backpack. These offer the most significant weight reductions.</p>
    `
  },
  {
    slug: "top-rated-hiking-boots-guide",
    title: "Top Rated Hiking Boots: A Comprehensive Guide",
    date: "2024-02-28",
    category: "Footwear",
    heroImage: "https://images.unsplash.com/photo-1520639889313-727216bc35aa?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Find the perfect fit for your next trail adventure with our rigorous testing of the year's best boots.",
    amazonLink: "https://amazon.com/dp/example3",
    pros: ["Unbeatable ankle support", "Vibram outsoles", "Waterproof Gore-Tex"],
    cons: ["Long break-in period"],
    content: `
      <p>Your feet are your most important asset on the trail. Blisters can ruin a trip faster than a rainstorm.</p>
      <h2>Waterproofing vs Breathability</h2>
      <p>We weigh the pros and cons of leather versus synthetic materials to help you choose the right boot for your climate.</p>
    `
  }
];