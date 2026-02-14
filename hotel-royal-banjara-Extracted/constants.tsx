
import { MenuItem, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Royal Banjara Thali",
    description: "A majestic platter featuring 12 traditional delicacies from the heart of Banjara heritage.",
    price: "₹850",
    category: "Special",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Paneer Lababdar",
    description: "Soft cottage cheese cubes simmered in a rich tomato and cream gravy with exotic spices.",
    price: "₹380",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Tandoori Murg",
    description: "Full spring chicken marinated in yogurt and a special blend of home-ground spices.",
    price: "₹520",
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Dal Makhani",
    description: "Whole black lentils slow-cooked overnight with cream, butter, and tomatoes.",
    price: "₹320",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Mutton Rogan Josh",
    description: "Classic Kashmiri dish prepared with tender lamb and intense spices.",
    price: "₹650",
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "Saffron Firni",
    description: "Traditional ground rice pudding flavored with pure saffron and topped with pistachios.",
    price: "₹250",
    category: "Special",
    image: "https://images.unsplash.com/photo-1574330103730-80d0d826a455?auto=format&fit=crop&q=80&w=800"
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800", title: "Ambiance" },
  { id: 2, url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800", title: "Royal Platter" },
  { id: 3, url: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800", title: "Fine Dining" },
  { id: 4, url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800", title: "Interiors" },
  { id: 5, url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800", title: "Signature Dish" },
  { id: 6, url: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800", title: "Desserts" }
];
