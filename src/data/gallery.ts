export interface GalleryItem {
  id: string;
  image: string;
  category: string;
  title: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  // Cafe Interior
  {
    id: "gal-1",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80",
    category: "Cafe Interior",
    title: "Cozy Corner Seating"
  },
  {
    id: "gal-2",
    image: "https://images.unsplash.com/photo-1581622558663-b2e33377dfb2?w=800&auto=format&fit=crop&q=80",
    category: "Cafe Interior",
    title: "Brewtopia Counter"
  },
  // Coffee
  {
    id: "gal-3",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&auto=format&fit=crop&q=80",
    category: "Coffee",
    title: "Pour Over Coffee"
  },
  {
    id: "gal-4",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
    category: "Coffee",
    title: "Flawless Latte Art"
  },
  // Pizza
  {
    id: "gal-5",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
    category: "Pizza",
    title: "Fresh Out of the Oven Pizza"
  },
  // Pasta
  {
    id: "gal-6",
    image: "https://images.unsplash.com/photo-1563379971899-660589a01cc3?w=800&auto=format&fit=crop&q=80",
    category: "Pasta",
    title: "Creamy Pink Sauce Penne"
  },
  // Sandwiches
  {
    id: "gal-7",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80",
    category: "Sandwiches",
    title: "Grilled Paneer Sandwich"
  },
  // Birthday Decorations
  {
    id: "gal-8",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80",
    category: "Birthday Decorations",
    title: "Celebration Table Setup"
  },
  {
    id: "gal-9",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&auto=format&fit=crop&q=80",
    category: "Birthday Decorations",
    title: "Fairy Lights & Balloons"
  },
  // Friends
  {
    id: "gal-10",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80",
    category: "Friends",
    title: "Friends Laughing over Drinks"
  },
  // Ambience
  {
    id: "gal-11",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&auto=format&fit=crop&q=80",
    category: "Ambience",
    title: "Warm Evening Lighting"
  },
  {
    id: "gal-12",
    image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&auto=format&fit=crop&q=80",
    category: "Ambience",
    title: "Snooker & Relax Lounge"
  }
];
