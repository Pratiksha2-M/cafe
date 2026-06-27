export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Aditya Kulkarni",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Amazing ambience and delicious food. The Brownie Cold Coffee is absolutely out of this world! Perfect place to hang out.",
    date: "2 weeks ago"
  },
  {
    id: "rev-2",
    name: "Sneha Bhosale",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Hands down the best café in Satara. The snooker area is awesome, and the staff is extremely friendly. Highly recommended for birthday parties!",
    date: "1 month ago"
  },
  {
    id: "rev-3",
    name: "Rohan Shinde",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Perfect place to chill with friends. Loved the pizzas and cold coffee. The Wi-Fi is super fast and the seats are very comfortable.",
    date: "3 weeks ago"
  },
  {
    id: "rev-4",
    name: "Pooja Patil",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Loved the pizzas and cold coffee. The decoration for my sister's birthday was beautiful and the service was top notch. 10/10!",
    date: "2 months ago"
  },
  {
    id: "rev-5",
    name: "Vikram Pawar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Very premium feel, almost like premium cafes in metros. The Caramel Coffee has the perfect espresso balance. Satara needed a place like this.",
    date: "3 days ago"
  }
];
