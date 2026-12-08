// Demo mock data — used when MOCK_ token is active (no backend needed)

export const mockProducts = [
  { _id: "p1", name: "Milano Leather Tote", price: 299, originalPrice: 399, category: "Handbags", brand: "Khan Bags", stock: 24, soldCount: 87, isFeatured: true, images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80"], description: "Hand-stitched full-grain leather tote with brass hardware.", rating: 4.8, numReviews: 34 },
  { _id: "p2", name: "Voyager Weekend Duffle", price: 450, originalPrice: 550, category: "Travel Bags", brand: "Khan Bags", stock: 12, soldCount: 61, isFeatured: true, images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80"], description: "Premium canvas and leather weekender for the modern traveller.", rating: 4.9, numReviews: 28 },
  { _id: "p3", name: "Slim Bifold Wallet", price: 89, originalPrice: 120, category: "Wallets", brand: "Khan Bags", stock: 65, soldCount: 143, isFeatured: false, images: ["https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80"], description: "Ultra-slim genuine leather bifold with RFID protection.", rating: 4.7, numReviews: 52 },
  { _id: "p4", name: "Urban Canvas Backpack", price: 199, originalPrice: 249, category: "Backpacks", brand: "Khan Bags", stock: 31, soldCount: 95, isFeatured: true, images: ["https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80"], description: "Water-resistant waxed canvas backpack with laptop sleeve.", rating: 4.6, numReviews: 41 },
  { _id: "p5", name: "Executive Laptop Messenger", price: 279, originalPrice: 349, category: "Laptop Bags", brand: "Khan Bags", stock: 18, soldCount: 74, isFeatured: false, images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80"], description: "15\" laptop messenger in full-grain leather.", rating: 4.8, numReviews: 29 },
  { _id: "p6", name: "Mini Crossbody Bag", price: 189, originalPrice: 220, category: "Handbags", brand: "Khan Bags", stock: 42, soldCount: 118, isFeatured: true, images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80"], description: "Compact crossbody with adjustable strap and gold zip.", rating: 4.5, numReviews: 46 },
  { _id: "p7", name: "Evening Clutch Purse", price: 159, originalPrice: 199, category: "Handbags", brand: "Khan Bags", stock: 8, soldCount: 55, isFeatured: false, images: ["https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&q=80"], description: "Satin finish evening clutch with detachable chain.", rating: 4.7, numReviews: 19 },
  { _id: "p8", name: "Adventure Travel Pack", price: 329, originalPrice: 420, category: "Travel Bags", brand: "Khan Bags", stock: 0, soldCount: 38, isFeatured: false, images: ["https://images.unsplash.com/photo-1473188588951-666fce8e7c68?w=400&q=80"], description: "Heavy-duty travel pack with waterproof zippers.", rating: 4.4, numReviews: 15 },
];

export const mockCategories = [
  { _id: "c1", name: "Handbags", description: "Luxury leather handbags", productCount: 3 },
  { _id: "c2", name: "Travel Bags", description: "Premium travel luggage", productCount: 2 },
  { _id: "c3", name: "Wallets", description: "Slim leather wallets", productCount: 1 },
  { _id: "c4", name: "Backpacks", description: "Canvas & leather backpacks", productCount: 1 },
  { _id: "c5", name: "Laptop Bags", description: "Professional laptop carriers", productCount: 1 },
];

export const mockOrders = [
  { _id: "ord001", orderNumber: "KB-20241201", status: "Delivered", totalAmount: 488, createdAt: "2024-12-01T10:23:00Z", user: { fullName: "Ayesha Raza", email: "ayesha.raza@gmail.com" }, items: [{ product: { name: "Milano Leather Tote" }, quantity: 1, price: 299 }, { product: { name: "Slim Bifold Wallet" }, quantity: 1, price: 89 }], shippingAddress: { city: "Lahore", country: "Pakistan" }, paymentMethod: "Card" },
  { _id: "ord002", orderNumber: "KB-20241202", status: "Shipped", totalAmount: 450, createdAt: "2024-12-02T14:10:00Z", user: { fullName: "Tariq Hussain", email: "tariq.h@outlook.com" }, items: [{ product: { name: "Voyager Weekend Duffle" }, quantity: 1, price: 450 }], shippingAddress: { city: "Karachi", country: "Pakistan" }, paymentMethod: "COD" },
  { _id: "ord003", orderNumber: "KB-20241203", status: "Processing", totalAmount: 388, createdAt: "2024-12-03T09:05:00Z", user: { fullName: "Sana Malik", email: "sana.m@yahoo.com" }, items: [{ product: { name: "Urban Canvas Backpack" }, quantity: 1, price: 199 }, { product: { name: "Mini Crossbody Bag" }, quantity: 1, price: 189 }], shippingAddress: { city: "Islamabad", country: "Pakistan" }, paymentMethod: "Card" },
  { _id: "ord004", orderNumber: "KB-20241204", status: "Pending", totalAmount: 279, createdAt: "2024-12-04T16:40:00Z", user: { fullName: "Bilal Ahmed", email: "bilal.a@gmail.com" }, items: [{ product: { name: "Executive Laptop Messenger" }, quantity: 1, price: 279 }], shippingAddress: { city: "Peshawar", country: "Pakistan" }, paymentMethod: "Card" },
  { _id: "ord005", orderNumber: "KB-20241205", status: "Delivered", totalAmount: 199, createdAt: "2024-12-05T11:20:00Z", user: { fullName: "Hina Khan", email: "hina.k@gmail.com" }, items: [{ product: { name: "Urban Canvas Backpack" }, quantity: 1, price: 199 }], shippingAddress: { city: "Faisalabad", country: "Pakistan" }, paymentMethod: "COD" },
  { _id: "ord006", orderNumber: "KB-20241206", status: "Confirmed", totalAmount: 538, createdAt: "2024-12-06T08:55:00Z", user: { fullName: "Usman Farooq", email: "usman.f@hotmail.com" }, items: [{ product: { name: "Milano Leather Tote" }, quantity: 1, price: 299 }, { product: { name: "Evening Clutch Purse" }, quantity: 1, price: 159 }], shippingAddress: { city: "Multan", country: "Pakistan" }, paymentMethod: "Card" },
  { _id: "ord007", orderNumber: "KB-20241207", status: "Cancelled", totalAmount: 329, createdAt: "2024-12-07T13:30:00Z", user: { fullName: "Zara Qureshi", email: "zara.q@gmail.com" }, items: [{ product: { name: "Adventure Travel Pack" }, quantity: 1, price: 329 }], shippingAddress: { city: "Rawalpindi", country: "Pakistan" }, paymentMethod: "Card" },
  { _id: "ord008", orderNumber: "KB-20241208", status: "Out For Delivery", totalAmount: 348, createdAt: "2024-12-08T07:15:00Z", user: { fullName: "Ali Hassan", email: "ali.hassan@gmail.com" }, items: [{ product: { name: "Mini Crossbody Bag" }, quantity: 1, price: 189 }, { product: { name: "Slim Bifold Wallet" }, quantity: 1, price: 89 }], shippingAddress: { city: "Lahore", country: "Pakistan" }, paymentMethod: "COD" },
];

export const mockUsers = [
  { _id: "u1", fullName: "Mohsin Khan", email: "mohsin@gmail.com", role: "admin", isActive: true, createdAt: "2024-01-01T00:00:00Z", totalOrders: 0, totalSpent: 0, profileImage: "/mohsin-hero.png" },
  { _id: "u2", fullName: "Ayesha Raza", email: "ayesha.raza@gmail.com", role: "customer", isActive: true, createdAt: "2024-11-15T10:00:00Z", totalOrders: 3, totalSpent: 788 },
  { _id: "u3", fullName: "Tariq Hussain", email: "tariq.h@outlook.com", role: "customer", isActive: true, createdAt: "2024-11-20T14:00:00Z", totalOrders: 2, totalSpent: 729 },
  { _id: "u4", fullName: "Sana Malik", email: "sana.m@yahoo.com", role: "customer", isActive: true, createdAt: "2024-11-25T09:00:00Z", totalOrders: 1, totalSpent: 388 },
  { _id: "u5", fullName: "Bilal Ahmed", email: "bilal.a@gmail.com", role: "customer", isActive: false, createdAt: "2024-12-01T16:00:00Z", totalOrders: 1, totalSpent: 279 },
  { _id: "u6", fullName: "Hina Khan", email: "hina.k@gmail.com", role: "customer", isActive: true, createdAt: "2024-12-03T11:00:00Z", totalOrders: 2, totalSpent: 528 },
];

export const mockBanners = [
  { _id: "b1", title: "Winter Luxe Collection", subtitle: "Handcrafted for the season", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80", link: "/shop", isActive: true },
  { _id: "b2", title: "Voyager Series", subtitle: "Built for the modern traveller", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&q=80", link: "/shop", isActive: true },
];

export const mockTestimonials = [
  { _id: "t1", name: "Ayesha Raza", location: "Lahore, Pakistan", text: "Absolutely stunning quality. My Milano Tote turns heads everywhere I go. Worth every rupee!", rating: 5, avatar: "" },
  { _id: "t2", name: "Tariq Hussain", location: "Karachi, Pakistan", text: "The Voyager Duffle is perfect for my business trips. Durable, stylish, and incredibly well-made.", rating: 5, avatar: "" },
  { _id: "t3", name: "Sana Malik", location: "Islamabad, Pakistan", text: "Khan Bags has redefined luxury for me. The attention to detail is unmatched in Pakistan.", rating: 5, avatar: "" },
];

export const mockSubscribers = [
  { _id: "s1", email: "ayesha.raza@gmail.com", subscribedAt: "2024-11-15T10:00:00Z" },
  { _id: "s2", email: "tariq.h@outlook.com", subscribedAt: "2024-11-20T14:00:00Z" },
  { _id: "s3", email: "sana.m@yahoo.com", subscribedAt: "2024-11-25T09:00:00Z" },
  { _id: "s4", email: "hina.k@gmail.com", subscribedAt: "2024-12-03T11:00:00Z" },
  { _id: "s5", email: "zara.q@gmail.com", subscribedAt: "2024-12-07T13:30:00Z" },
];

export const mockSettings = {
  contact: { phone: "+92 311 8892269", email: "mohsin.codes1@gmail.com", address: "Hayatabad, Peshawar, Pakistan", mapUrl: "", workingHours: "Mon–Sat: 10am – 7pm PKT" },
  website: { storeName: "Khan Bags", storeTagline: "Luxury Crafted for You", contactEmail: "mohsin.codes1@gmail.com", contactPhone: "+92 311 8892269", storeAddress: "Hayatabad, Peshawar" },
  appearance: { primaryColor: "#d97706", secondaryColor: "#1c1917", accentColor: "#fbbf24", buttonStyle: "rounded", borderRadius: "xl", headingFont: "serif", bodyFont: "sans", logoMain: "", logoFooter: "", favicon: "" },
  staticPages: { about: { content: "Khan Bags — premium leather goods crafted in Pakistan.", seoTitle: "About Khan Bags", metaDescription: "Learn about Khan Bags luxury leather brand." }, privacy: { content: "Your privacy is important to us.", seoTitle: "Privacy Policy", metaDescription: "Khan Bags privacy policy." } },
  adminProfile: { profileImage: "/mohsin-hero.png", fullName: "Mohsin Khan", email: "mohsin@gmail.com" },
  mediaLibrary: [],
};
