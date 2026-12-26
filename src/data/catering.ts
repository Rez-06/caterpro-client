// SAMPLE DATA: shown only when the API has no packages or cannot be reached.
export type Package = { _id: string; name: string; description: string; price: number; minGuests: number; maxGuests?: number; menu: { name: string }[]; isSampleData?: boolean };
const make = (_id: string, name: string, price: number, minGuests: number, maxGuests: number, dishes: string[]): Package =>
  ({ _id, name, price, minGuests, maxGuests, description: "A sample banquet menu.", menu: dishes.map((d) => ({ name: d })), isSampleData: true });
export const samplePackages: Package[] = [
  make("s1", "The Nawab Table", 1200, 100, 500, ["Kacchi biryani", "Chicken roast", "Shahi firni"]),
  make("s2", "Garden Reception", 850, 60, 250, ["Morog polao", "Beef rezala", "Jorda"]),
  make("s3", "Boardroom Supper", 650, 25, 80, ["Grilled fish", "Butter naan", "Caramel pudding"]),
];
export const categories = [
  { name: "Royal Weddings", image: "/categories/wedding.jpg" },
  { name: "Diplomatic & Gala", image: "/categories/gala.jpg" },
  { name: "Executive Banquets", image: "/categories/executive.jpg" },
  { name: "Live Culinary Stations", image: "/categories/live.jpg" },
];
