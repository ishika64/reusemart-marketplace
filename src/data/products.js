const images = [
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1200&auto=format&fit=crop",
];

const titles = [
  "MacBook Pro M2",
  "PlayStation 5",
  "Canon DSLR Camera",
  "Nike Air Jordan",
  "Sony WH-1000XM5",
  "Samsung Galaxy S24",
  "Dell XPS Laptop",
  "Apple Watch Ultra",
];

const categories = ["Electronics", "Gaming", "Fashion", "Mobiles"];

const products = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  title: titles[index % titles.length],
  price: `$${(index + 5) * 55}`,
  condition: ["Like New", "Good", "Fair"][index % 3],
  category: categories[index % categories.length],
  seller: `Seller ${index + 1}`,
  contact: `seller${index + 1}@gmail.com`,
  phone: `+1 555 000 ${1000 + index}`,
  image: images[index % images.length],
  location: ["New York", "Texas", "Florida", "California"][index % 4],
  description:
    "Premium second-hand product with verified seller profile and quality assurance.",
  status: "Available",
}));

export default products;
