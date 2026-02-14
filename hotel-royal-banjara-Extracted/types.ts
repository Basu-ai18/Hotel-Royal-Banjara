
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'Veg' | 'Non-Veg' | 'Special';
  image: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  title: string;
}
