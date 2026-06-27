export interface SpecialEvent {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const SPECIAL_EVENTS: SpecialEvent[] = [
  {
    id: "evt-1",
    name: "Birthday Celebration",
    description: "Celebrate your special day with customized balloon decorations, fairy lights, background music, and a custom cake. We ensure it's a day you'll cherish forever.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "evt-2",
    name: "Anniversary",
    description: "Create romantic moments with candlelit tables, rose petal decorations, soft music, and premium dining customized just for you and your partner.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "evt-3",
    name: "Corporate Meetings",
    description: "Need a professional yet cozy space? Book our quiet zones equipped with high-speed Wi-Fi, projector setup, and a steady supply of premium coffee and snacks.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "evt-4",
    name: "Friends Party",
    description: "Plan a fun reunion, a gaming night, or a movie screening. Our snooker area, board games, and custom combo menus make it the perfect hangout.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "evt-5",
    name: "Couple Date",
    description: "Make date night special with a cozy private booth, soft ambient lighting, custom drinks, and our signature chocolate fudge desserts.",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "evt-6",
    name: "Private Celebration",
    description: "Reserve the entire café lounge for family meetups, baby showers, or custom private gatherings. Tailored buffet packages available.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80"
  }
];
