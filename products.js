// Mock Product Database for Amazon-like Shopping Site
const products = [
  {
    id: 1,
    title: "AeroSound Max Wireless ANC Headphones",
    description: "Experience world-class noise cancellation, industry-leading battery life, and high-fidelity sound. Designed with plush protein leather earcups for all-day comfort. Features touch controls, voice assistant integration, and ambient sound modes.",
    price: 299.99,
    discountPrice: 249.99,
    rating: 4.8,
    ratingCount: 1420,
    category: "Electronics",
    image: "assets/headphones.png",
    images: ["assets/headphones.png"],
    inStock: 12,
    bestSeller: true,
    freeShipping: true,
    specs: {
      "Battery Life": "Up to 40 Hours (ANC On)",
      "Bluetooth Version": "5.2",
      "Noise Cancellation": "Active Hybrid (ANC)",
      "Charging Time": "1.5 Hours (Quick Charge: 10 mins = 5 hrs)"
    },
    reviews: [
      { name: "Sarah M.", rating: 5, comment: "Absolutely incredible! The active noise cancellation blocks out my noisy office entirely. Worth every penny.", date: "May 12, 2026" },
      { name: "John D.", rating: 4, comment: "Very comfortable and excellent sound quality. The touch controls are sometimes a bit too sensitive, but overall amazing.", date: "April 28, 2026" },
      { name: "Elena R.", rating: 5, comment: "I use these for travel and the battery lasts forever. Sound signature is balanced, not overly bass-heavy.", date: "May 20, 2026" }
    ]
  },
  {
    id: 2,
    title: "NovaFit Active Smartwatch",
    description: "Track your fitness, monitoring heart rate, blood oxygen levels, and sleep cycles. Features a vibrant, high-definition AMOLED screen, built-in GPS, and over 100 sports modes. Water-resistant up to 50 meters with up to 10 days of battery life.",
    price: 189.99,
    discountPrice: 159.99,
    rating: 4.6,
    ratingCount: 840,
    category: "Electronics",
    image: "assets/smartwatch.png",
    images: ["assets/smartwatch.png"],
    inStock: 25,
    bestSeller: false,
    freeShipping: true,
    specs: {
      "Display": "1.43\" AMOLED Touchscreen",
      "Battery Life": "Up to 10 Days",
      "Water Resistance": "5 ATM (50m)",
      "Sensors": "Heart Rate, SpO2, Accelerometer, Gyroscope, GPS"
    },
    reviews: [
      { name: "David K.", rating: 5, comment: "Perfect tracker for running. GPS locks in fast and is highly accurate. AMOLED screen is super bright even in direct sunlight.", date: "May 02, 2026" },
      { name: "Sophia L.", rating: 4, comment: "Love the sleep tracking features. App is clean. I wish there were more custom watch faces, but the defaults are nice.", date: "May 15, 2026" }
    ]
  },
  {
    id: 3,
    title: "KeyChronicle Custom 75% Mechanical Keyboard",
    description: "A premium mechanical keyboard with custom double-shot PBT keycaps, hot-swappable switches, and fully customizable RGB underglow. Crafted with an aluminum top frame and pre-lubed linear switches for a buttery-smooth typing experience.",
    price: 149.99,
    discountPrice: 129.99,
    rating: 4.9,
    ratingCount: 310,
    category: "Electronics",
    image: "assets/keyboard.png",
    images: ["assets/keyboard.png"],
    inStock: 5,
    bestSeller: true,
    freeShipping: true,
    specs: {
      "Layout": "75% Compact (82 Keys)",
      "Switch Type": "Hot-swappable Linear Red (Pre-lubed)",
      "Keycaps": "Double-shot PBT Cherry Profile",
      "Connectivity": "USB-C Wired, 2.4GHz Wireless, Bluetooth 5.1"
    },
    reviews: [
      { name: "Michael C.", rating: 5, comment: "This is the best pre-built keyboard I have ever purchased. Sound profile is deep and 'thocky'. No rattling on the stabilizers.", date: "May 25, 2026" },
      { name: "Nate T.", rating: 5, comment: "Absolute dream to type on. The battery in wireless mode lasts over a week with RGB on. Highly recommend.", date: "May 18, 2026" }
    ]
  },
  {
    id: 4,
    title: "Apex Nomad Waterproof Tech Backpack",
    description: "The ultimate travel companion for modern professionals. Features a dedicated lay-flat TSA-friendly laptop compartment (up to 16\"), hidden anti-theft pockets, a built-in USB charging port, and water-repellent ballistic nylon construction.",
    price: 119.99,
    discountPrice: null,
    rating: 4.7,
    ratingCount: 650,
    category: "Fashion",
    image: "assets/backpack.png",
    images: ["assets/backpack.png"],
    inStock: 30,
    bestSeller: false,
    freeShipping: true,
    specs: {
      "Capacity": "28 Liters",
      "Material": "1680D Ballistic Nylon",
      "Laptop Compatibility": "Fits up to 16-inch laptops",
      "Weight": "2.4 lbs"
    },
    reviews: [
      { name: "Marcus V.", rating: 5, comment: "I travel a lot for work and this bag is incredible. Organized, weather-resistant, and comfortable to wear even when fully loaded.", date: "May 09, 2026" },
      { name: "Anna P.", rating: 4, comment: "Tons of pockets and great organization. A bit heavy on its own, but very durable structure.", date: "April 15, 2026" }
    ]
  },
  {
    id: 5,
    title: "AromaLux Ceramic Essential Oil Diffuser",
    description: "Enhance your living space with this beautiful, minimalist matte ceramic diffuser. Uses ultrasonic technology to disperse a fine cooling mist of aromatherapy oils. Features two mist settings, a warm ambient glow, and auto-off safety shut-off.",
    price: 49.99,
    discountPrice: 39.99,
    rating: 4.5,
    ratingCount: 420,
    category: "Home",
    image: "assets/diffuser.png",
    images: ["assets/diffuser.png"],
    inStock: 18,
    bestSeller: false,
    freeShipping: false,
    specs: {
      "Capacity": "120ml",
      "Run Time": "Up to 8 Hours",
      "Material": "Handcrafted Ceramic & BPA-Free Polymer",
      "Coverage Area": "Up to 500 sq ft"
    },
    reviews: [
      { name: "Clara S.", rating: 5, comment: "Looks like a piece of high-end home decor rather than a plastic humidifier. Emits mist silently. Love it!", date: "May 22, 2026" },
      { name: "Liam O.", rating: 4, comment: "Works great and very elegant. The water capacity is slightly small so it needs to be filled daily, but it's perfect for a nightstand.", date: "May 01, 2026" }
    ]
  },
  {
    id: 6,
    title: "AeroGrid Comfort Running Sneakers",
    description: "Designed for runners seeking ultimate comfort and responsive feedback. Built with a breathable knit upper, stabilizing heel cage, and a thick dual-density foam sole for maximum shock absorption. Features reflective highlights for safe night jogs.",
    price: 125.00,
    discountPrice: 99.99,
    rating: 4.4,
    ratingCount: 290,
    category: "Fashion",
    image: "assets/sneakers.png",
    images: ["assets/sneakers.png"],
    inStock: 14,
    bestSeller: false,
    freeShipping: true,
    specs: {
      "Weight": "9.2 oz (Men's Size 9)",
      "Drop": "8mm",
      "Closure": "Lace-up with reinforced eyelets",
      "Outsole": "High-abrasion rubber grip"
    },
    reviews: [
      { name: "Justin B.", rating: 5, comment: "Extremely lightweight and cushioned. Felt broken-in right out of the box. Running on pavement feels like clouds.", date: "May 24, 2026" },
      { name: "Rachel F.", rating: 4, comment: "Very comfortable, but they run slightly narrow. I recommend ordering a half size up if you have wide feet.", date: "May 10, 2026" }
    ]
  },
  {
    id: 7,
    title: "HydroFlask 32oz Insulated Stainless Steel Bottle",
    description: "Keep your drinks ice-cold for up to 24 hours or piping hot for up to 12 hours. Made of premium pro-grade 18/8 stainless steel to ensure pure taste and no flavor transfer. Durable powder coat finish provides an easy-grip slip-free texture.",
    price: 44.95,
    discountPrice: 37.99,
    rating: 4.8,
    ratingCount: 2150,
    category: "Home",
    image: "assets/bottle.png",
    images: ["assets/bottle.png"],
    inStock: 50,
    bestSeller: true,
    freeShipping: false,
    specs: {
      "Volume": "32 oz (946 ml)",
      "Material": "18/8 Pro-Grade Stainless Steel",
      "Insulation": "Double-wall vacuum insulation",
      "BPA Free": "Yes"
    },
    reviews: [
      { name: "Tyler W.", rating: 5, comment: "I left this bottle in my hot car all day, and the water was still ice cold with ice cubes floating when I got back! Unbelievable.", date: "May 19, 2026" },
      { name: "Megan H.", rating: 4, comment: "Great color and durable. It is a bit heavy when full, but keeps water cold forever.", date: "May 05, 2026" }
    ]
  },
  {
    id: 8,
    title: "Designing for Tomorrow (Hardcover)",
    description: "A comprehensive guide on creating digital interfaces that are beautiful, accessible, and future-proof. Written by industry leaders, this book explores layout theory, design systems, modern typography, cognitive psychology in UX, and clean interactions.",
    price: 39.99,
    discountPrice: null,
    rating: 4.9,
    ratingCount: 180,
    category: "Books",
    image: "assets/book.png",
    images: ["assets/book.png"],
    inStock: 8,
    bestSeller: true,
    freeShipping: false,
    specs: {
      "Author": "UX Collective & Leading Designers",
      "Publisher": "Design Press Co.",
      "Format": "Hardcover, 340 Pages",
      "Language": "English"
    },
    reviews: [
      { name: "Oliver P.", rating: 5, comment: "Essential reading for any modern UI/UX designer. The chapters on design systems and typography are highly actionable.", date: "May 11, 2026" },
      { name: "Sophia G.", rating: 5, comment: "Gorgeous print quality and the content is incredibly rich. One of the best design books of the decade.", date: "May 27, 2026" }
    ]
  }
];

// Helper database functions
window.ProductDB = {
  getAll: () => products,
  getById: (id) => products.find(p => p.id === Number(id)),
  getCategories: () => ["All", ...new Set(products.map(p => p.category))],
  searchAndFilter: (query = "", category = "All", sortBy = "featured") => {
    let result = [...products];

    // Category Filter
    if (category !== "All") {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Search query Filter
    if (query.trim() !== "") {
      const q = query.toLowerCase().trim();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "featured") {
      // Bestsellers first, then higher rating
      result.sort((a, b) => {
        if (a.bestSeller && !b.bestSeller) return -1;
        if (!a.bestSeller && b.bestSeller) return 1;
        return b.rating - a.rating;
      });
    }

    return result;
  }
};
