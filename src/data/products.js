// Simple local mock data for products. No external APIs.
// Each product includes id, name, price, category, description, image.
export const products = [
  {
    id: '1',
    name: 'Minimalist Chair',
    price: 129.99,
    category: 'Furniture',
    description: 'A comfortable and stylish chair for your modern home.',
    image: '/images/chair.jpg',
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    price: 89.0,
    category: 'Electronics',
    description: 'Noise-cancelling over-ear headphones with long battery life.',
    image: '/images/headphones.jpg',
  },
  {
    id: '3',
    name: 'Espresso Machine',
    price: 249.5,
    category: 'Kitchen',
    description: 'Brew barista-quality espresso at home with ease.',
    image: '/images/espresso.jpg',
  },
  {
    id: '4',
    name: 'Running Shoes',
    price: 59.99,
    category: 'Sport',
    description: 'Lightweight and breathable shoes for everyday training.',
    image: '/images/shoes.jpg',
  },
  {
    id: '5',
    name: 'Smartwatch',
    price: 149.99,
    category: 'Electronics',
    description: 'Track your activity and stay connected on the go.',
    image: '/images/smartwatch.jpg',
  },
  {
    id: '6',
    name: 'Desk Lamp',
    price: 24.99,
    category: 'Home',
    description: 'Adjustable LED desk lamp with warm and cool light modes.',
    image: '/images/lamp.jpg',
  },
];

export function findProduct(id) {
  return products.find((p) => p.id === id);
}
