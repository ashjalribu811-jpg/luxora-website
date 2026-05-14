import men1 from "../assets/men watches/men1.jpg";
import men2 from "../assets/men watches/men2.jpg";
import men3 from "../assets/men watches/men3.jpg";
import men4 from "../assets/men watches/men4.jpg";
import men5 from "../assets/men watches/men5.jpg";

import women1 from "../assets/women watches/women1.jpg";
import women2 from "../assets/women watches/women2.jpg";
import women3 from "../assets/women watches/women3.jpg";
import women4 from "../assets/women watches/women4.jpg";
import women5 from "../assets/women watches/women5.jpg";

import kids1 from "../assets/kids watches/kid1.jpg";
import kids2 from "../assets/kids watches/kid2.jpg";
import kids3 from "../assets/kids watches/kid3.jpg";
import kids4 from "../assets/kids watches/kid4.jpg";
import kids5 from "../assets/kids watches/kid5.jpg";

export const menProducts = [
  {
    id: "men-1",
    image: men1,
    name: "Classic Black Watch",
    price: "$12,500",
    description: "Elegant black luxury watch crafted with timeless precision.",
  },
  {
    id: "men-2",
    image: men2,
    name: "Luxury Silver Watch",
    price: "$18,500",
    description: "Premium silver edition designed for modern gentlemen.",
  },
  {
    id: "men-3",
    image: men3,
    name: "Premium Leather Watch",
    price: "$11,300",
    description: "Sophisticated leather strap watch with luxury detailing.",
  },
  {
    id: "men-4",
    image: men4,
    name: "Golden Elite Watch",
    price: "$29,000",
    description: "Exclusive gold-finish watch with elite craftsmanship.",
  },
  {
    id: "men-5",
    image: men5,
    name: "Royal Chronograph",
    price: "$9,700",
    description: "Royal-inspired chronograph watch for premium style.",
  },
];

export const womenProducts = [
  {
    id: "women-1",
    image: women1,
    name: "Diamond Rose Watch",
    price: "$14,800",
    description: "Elegant diamond-inspired luxury watch with rose gold finish.",
  },
  {
    id: "women-2",
    image: women2,
    name: "Elegant Gold Watch",
    price: "$16,400",
    description: "Premium gold edition designed for timeless elegance.",
  },
  {
    id: "women-3",
    image: women3,
    name: "Pearl White Watch",
    price: "$10,900",
    description: "Luxury pearl white watch crafted with graceful detailing.",
  },
  {
    id: "women-4",
    image: women4,
    name: "Luxury Crystal Watch",
    price: "$15,600",
    description: "Exclusive crystal luxury watch with premium shine.",
  },
  {
    id: "women-5",
    image: women5,
    name: "Elite Fashion Watch",
    price: "$13,200",
    description: "Elite fashion-inspired luxury timepiece for modern style.",
  },
];

export const kidsProducts = [
  {
    id: "kids-1",
    image: kids1,
    name: "Mini Star Watch",
    price: "$4,800",
    description: "Luxury kids watch with premium comfort and elegant style.",
  },
  {
    id: "kids-2",
    image: kids2,
    name: "Color Fun Watch",
    price: "$5,200",
    description: "Stylish colorful watch crafted for modern kids collection.",
  },
  {
    id: "kids-3",
    image: kids3,
    name: "Kids Smart Watch",
    price: "$6,100",
    description: "Smart luxury design with premium digital functionality.",
  },
  {
    id: "kids-4",
    image: kids4,
    name: "Adventure Watch",
    price: "$7,300",
    description: "Adventure-inspired premium watch for active kids.",
  },
  {
    id: "kids-5",
    image: kids5,
    name: "Super Hero Watch",
    price: "$5,900",
    description: "Exclusive superhero luxury edition with premium finish.",
  },
];

export const allProducts = [
  ...menProducts,
  ...womenProducts,
  ...kidsProducts,
];
