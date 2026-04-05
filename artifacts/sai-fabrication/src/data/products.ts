export interface Product {
  id: number;
  name: string;
  category: "Gates" | "Grills" | "Railings" | "Custom Work";
  price: number;
  image: string;
  description: string;
  features: string[];
  material: string;
  finish: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Classic Wrought Iron Gate",
    category: "Gates",
    price: 24500,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    description: "Heavy-duty wrought iron gate with classic scroll design. Perfect for main entrances of homes and commercial properties. Crafted with precision welding for maximum strength and durability.",
    features: ["Anti-rust powder coating", "Double bolt locking system", "Custom size available", "10-year rust warranty"],
    material: "Wrought Iron",
    finish: "Black Powder Coated"
  },
  {
    id: 2,
    name: "Modern Sliding Steel Gate",
    category: "Gates",
    price: 38000,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
    description: "Sleek motorized sliding gate in heavy-gauge steel. Designed for wide driveways with smooth automated operation. Low maintenance with high security features.",
    features: ["Motor-ready design", "Galvanized steel frame", "Remote control compatible", "Quiet operation rollers"],
    material: "Heavy Gauge Steel",
    finish: "Matte Grey"
  },
  {
    id: 3,
    name: "Window Security Grill",
    category: "Grills",
    price: 3200,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    description: "Decorative yet strong window security grills. Available in various designs from traditional to modern. Provides safety without compromising aesthetics.",
    features: ["Tamper-resistant bolts", "Custom design options", "Quick installation", "Corrosion resistant"],
    material: "Mild Steel",
    finish: "Black Enamel Paint"
  },
  {
    id: 4,
    name: "MS Staircase Railing",
    category: "Railings",
    price: 8500,
    image: "https://images.unsplash.com/photo-1562534080-06a2c5f0b1e0?w=600&q=80",
    description: "Elegant mild steel staircase railing with handrail. Suitable for indoor and outdoor staircases. Strong square balusters with smooth top rail.",
    features: ["Load-tested design", "Smooth rounded handrail", "Indoor/outdoor use", "Custom length"],
    material: "Mild Steel Square Bar",
    finish: "Primer + Enamel Paint"
  },
  {
    id: 5,
    name: "Compound Boundary Grill",
    category: "Grills",
    price: 5800,
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
    description: "Strong perimeter security grill for compound walls. Features vertical bars with top spear design for enhanced security. Available in multiple heights.",
    features: ["Spear top for security", "Available 4-8 ft height", "Weld-on installation", "Heavy gauge bars"],
    material: "GI / MS Pipe",
    finish: "Zinc Primer + Paint"
  },
  {
    id: 6,
    name: "Custom Fabrication Stand",
    category: "Custom Work",
    price: 12000,
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
    description: "Bespoke metal stand fabricated to your exact specifications. Perfect for industrial equipment, machinery support, or architectural features. We work from your drawings or create designs for you.",
    features: ["Designed to your specs", "CAD drawing support", "Any size or shape", "Load-bearing certified"],
    material: "Structural Steel / MS",
    finish: "As per requirement"
  },
  {
    id: 7,
    name: "Balcony Railing Set",
    category: "Railings",
    price: 15500,
    image: "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=600&q=80",
    description: "Modern flat bar balcony railing system. Clean lines and contemporary design make it perfect for modern homes and apartments. Code-compliant height and spacing.",
    features: ["Code-compliant design", "Flat bar or round bar options", "Angled for comfort", "Powder coated finish"],
    material: "MS Flat Bar",
    finish: "Black Powder Coat"
  },
  {
    id: 8,
    name: "Aluminium Sliding Window Grill",
    category: "Grills",
    price: 2800,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&q=80",
    description: "Lightweight aluminium sliding window grill. Won't rust, easy to operate, and adds minimal visual obstruction. Ideal for flats and apartments.",
    features: ["Rust-free aluminium", "Easy slide mechanism", "Minimal visual impact", "Child safety locks"],
    material: "Aluminium",
    finish: "Anodized / Powder Coat"
  },
  {
    id: 9,
    name: "Main Entrance Gate (Double)",
    category: "Gates",
    price: 55000,
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80",
    description: "Grand double-leaf main entrance gate for villas and bungalows. Ornate design with premium anti-rust treatment. Makes a strong first impression.",
    features: ["Double leaf design", "Ornate scroll work", "Hot-dip galvanized", "Custom monogram option"],
    material: "Heavy Wrought Iron",
    finish: "Premium Black Coat"
  },
  {
    id: 10,
    name: "Industrial MS Shelf Frame",
    category: "Custom Work",
    price: 9500,
    image: "https://images.unsplash.com/photo-1558618047-f4e72d1e9cfe?w=600&q=80",
    description: "Heavy-duty industrial shelf frame fabricated from MS angle iron. Perfect for warehouses, workshops, and garages. Bolt-together assembly for easy transport.",
    features: ["Bolt-together assembly", "500kg+ load capacity", "Adjustable shelf heights", "Anti-slip coated"],
    material: "MS Angle Iron",
    finish: "Grey Enamel"
  },
  {
    id: 11,
    name: "Decorative Garden Grill",
    category: "Grills",
    price: 4500,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
    description: "Decorative floral-pattern garden fence grills. Adds elegance to gardens and courtyards while providing security. Handcrafted scrollwork.",
    features: ["Handcrafted scrollwork", "Floral pattern design", "Weather resistant", "Easy to install"],
    material: "Wrought Iron",
    finish: "Bronze / Black"
  },
  {
    id: 12,
    name: "Custom Steel Door Frame",
    category: "Custom Work",
    price: 18000,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
    description: "Reinforced steel door frame for high-security applications. Fire-rated option available. Welded construction for maximum rigidity and break-in resistance.",
    features: ["Fire-rated option", "Break-in resistant", "Masonry anchor bolts", "Standard & custom sizes"],
    material: "Structural Steel",
    finish: "Red Oxide + Primer"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Ramesh Kumar",
    location: "Hyderabad",
    rating: 5,
    text: "Excellent work on my main gate. The quality of welding and finishing is top class. Sai Fabrication team was professional and completed the work on time. Highly recommended!"
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Secunderabad",
    rating: 5,
    text: "Got window grills and staircase railings done. Very sturdy and the design exactly matched what I wanted. Price was also very reasonable compared to others in the market."
  },
  {
    id: 3,
    name: "Suresh Reddy",
    location: "LB Nagar",
    rating: 4,
    text: "Custom fabrication work for my factory was done perfectly. They understood the technical requirements well and delivered a strong structure. Good after-sales support too."
  },
  {
    id: 4,
    name: "Anita Naidu",
    location: "Kukatpally",
    rating: 5,
    text: "Beautiful balcony railings! The powder coating finish is excellent and the design is very modern. My neighbors keep asking who did the work. Very happy with Sai Fabrication."
  }
];
