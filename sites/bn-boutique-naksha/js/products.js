/* ============================================================
   নকশা বুটিক — সেটিংস ও পণ্যের তালিকা
   ------------------------------------------------------------
   দোকানের নাম, ফোন, WhatsApp নম্বর, ডেলিভারি চার্জ বদলাতে
   নিচের SETTINGS অংশটুকু বদলালেই পুরো ওয়েবসাইটে বদলে যাবে।
   নতুন পণ্য যোগ করতে PRODUCTS তালিকায় একইভাবে একটি ব্লক
   কপি করে নাম, দাম আর ছবির পথ বদলে দিন।
   ছবি রাখুন images/products/ ফোল্ডারে।
   ============================================================ */

const SETTINGS = {
  shopName: "নকশা বুটিক",
  phoneDisplay: "01811-227735",      // দেখানোর জন্য
  phoneLink: "+8801811227735",       // কল বাটনের জন্য
  whatsapp: "8801811227735",         // WhatsApp নম্বর (880 দিয়ে)
  address: "ঢাকা, বাংলাদেশ",
  deliveryInsideDhaka: 70,           // ঢাকার ভিতরে ডেলিভারি চার্জ (টাকা)
  deliveryOutsideDhaka: 130,         // ঢাকার বাইরে ডেলিভারি চার্জ (টাকা)
  freeDeliveryAbove: 2000            // এই টাকার বেশি অর্ডারে ডেলিভারি ফ্রি
};

const CATEGORIES = [
  { id: "saree",       name: "শাড়ি",            en: "Saree Collection",    image: "images/products/saree-maroon.jpg" },
  { id: "three-piece", name: "থ্রি-পিস",         en: "Three Piece",         image: "images/products/three-piece-pink.jpg" },
  { id: "kurti",       name: "কুর্তি ও টু-পিস",  en: "Kurti & Two Piece",   image: "images/products/kurti-mustard.jpg" },
  { id: "accessories", name: "হিজাব ও ব্লাউজ",   en: "Hijab & Blouse",      image: "images/products/hijab-beige.jpg" },
  { id: "combo",       name: "কম্বো ও গিফট",     en: "Combo & Gift",        image: "images/products/gift-combo.jpg" }
];

/* price = এখনকার দাম, oldPrice = আগের দাম (ছাড় দেখাতে)
   freeShipping: true হলে কার্ডে "Free Shipping" ব্যাজ দেখাবে
   featured: true হলে "আজকের অফার" অংশে দেখাবে */
const PRODUCTS = [
  { id: 1,  name: "মেরুন সিল্ক শাড়ি — সোনালি জরি পাড়", en: "Maroon Silk Saree with Gold Zari Border", category: "saree", price: 2850, oldPrice: 3400, image: "images/products/saree-maroon.jpg", rating: 4.9, sold: 412, freeShipping: true, featured: true, sizes: ["ফ্রি সাইজ"], fabric: "প্রিমিয়াম সিল্ক", desc: "গভীর মেরুন রঙের সিল্ক শাড়ি, চওড়া সোনালি জরি পাড়। বিয়ে ও উৎসবের জন্য পারফেক্ট, ব্লাউজ পিসসহ।" },
  { id: 2,  name: "সবুজ জামদানি শাড়ি", en: "Emerald Green Jamdani Saree", category: "saree", price: 2450, oldPrice: 2900, image: "images/products/saree-green-jamdani.jpg", rating: 4.8, sold: 356, freeShipping: true, featured: true, sizes: ["ফ্রি সাইজ"], fabric: "হাফ সিল্ক জামদানি", desc: "ঐতিহ্যবাহী জামদানি নকশার সবুজ শাড়ি, হালকা ও আরামদায়ক। সারাদিন পরার উপযোগী।" },
  { id: 3,  name: "রয়েল ব্লু সিল্ক শাড়ি", en: "Royal Blue Silk Saree", category: "saree", price: 2650, oldPrice: 3100, image: "images/products/saree-royal-blue.jpg", rating: 4.8, sold: 289, freeShipping: false, featured: false, sizes: ["ফ্রি সাইজ"], fabric: "সিল্ক", desc: "উজ্জ্বল রয়েল ব্লু সিল্ক শাড়ি, ছোট সোনালি বুটি ও জরি পাড়। সন্ধ্যার অনুষ্ঠানে মানানসই।" },
  { id: 4,  name: "গোলাপি মসলিন শাড়ি — ফুলের এমব্রয়ডারি", en: "Pink Muslin Saree with Floral Embroidery", category: "saree", price: 3250, oldPrice: 3850, image: "images/products/saree-pink-muslin.jpg", rating: 5.0, sold: 198, freeShipping: true, featured: true, sizes: ["ফ্রি সাইজ"], fabric: "মসলিন", desc: "নরম গোলাপি মসলিনে হাতে করা ফুলের এমব্রয়ডারি। হালকা, মার্জিত ও প্রিমিয়াম ফিনিশিং।" },
  { id: 5,  name: "কালো শাড়ি — রুপালি পাড়", en: "Black Saree with Silver Border", category: "saree", price: 2250, oldPrice: 2650, image: "images/products/saree-black.jpg", rating: 4.7, sold: 264, freeShipping: false, featured: false, sizes: ["ফ্রি সাইজ"], fabric: "হাফ সিল্ক", desc: "ক্লাসিক কালো শাড়ি রুপালি জরি পাড়সহ। সব বয়সে মানানসই, যেকোনো অনুষ্ঠানের জন্য।" },
  { id: 6,  name: "হলুদ সুতি শাড়ি — লাল পাড়", en: "Yellow Cotton Saree with Red Border", category: "saree", price: 1450, oldPrice: 1750, image: "images/products/saree-yellow.jpg", rating: 4.7, sold: 521, freeShipping: false, featured: true, sizes: ["ফ্রি সাইজ"], fabric: "সুতি", desc: "হলুদ-লাল ঐতিহ্যবাহী সুতি শাড়ি। গায়ে হলুদ, পহেলা বৈশাখ ও ঘরোয়া অনুষ্ঠানের জন্য সেরা।" },

  { id: 7,  name: "গোলাপি এমব্রয়ডারি থ্রি-পিস", en: "Blush Pink Embroidered Three Piece", category: "three-piece", price: 2350, oldPrice: 2800, image: "images/products/three-piece-pink.jpg", rating: 4.9, sold: 438, freeShipping: true, featured: true, sizes: ["S", "M", "L", "XL"], fabric: "জর্জেট এমব্রয়ডারি", desc: "নরম গোলাপি থ্রি-পিস, গলায় ও হাতায় সূক্ষ্ম এমব্রয়ডারি, ম্যাচিং ওড়না ও প্যান্টসহ।" },
  { id: 8,  name: "টিল সবুজ প্রিন্ট থ্রি-পিস", en: "Teal Green Printed Three Piece", category: "three-piece", price: 1850, oldPrice: 2200, image: "images/products/three-piece-teal.jpg", rating: 4.8, sold: 367, freeShipping: false, featured: false, sizes: ["S", "M", "L", "XL"], fabric: "সুতি প্রিন্ট", desc: "টিল সবুজ পাতার প্রিন্ট থ্রি-পিস, গরমে আরামদায়ক সুতি কাপড়, বড় ওড়নাসহ।" },
  { id: 9,  name: "ল্যাভেন্ডার উৎসব থ্রি-পিস", en: "Lavender Festive Three Piece", category: "three-piece", price: 2750, oldPrice: 3300, image: "images/products/three-piece-lavender.jpg", rating: 4.9, sold: 176, freeShipping: true, featured: true, sizes: ["S", "M", "L", "XL"], fabric: "জর্জেট সিকুইন", desc: "ল্যাভেন্ডার রঙের উৎসব থ্রি-পিস, সোনালি সিকুইন ও জরি কাজ। ঈদ ও পার্টির জন্য।" },
  { id: 10, name: "সাদা-সোনালি এমব্রয়ডারি থ্রি-পিস", en: "Ivory White & Gold Three Piece", category: "three-piece", price: 2550, oldPrice: 3000, image: "images/products/three-piece-ivory.jpg", rating: 4.8, sold: 243, freeShipping: true, featured: false, sizes: ["S", "M", "L", "XL"], fabric: "সুতি এমব্রয়ডারি", desc: "আইভরি সাদা থ্রি-পিসে সোনালি এমব্রয়ডারি — মার্জিত ও রাজকীয় লুক।" },
  { id: 11, name: "কোরাল সুতি থ্রি-পিস", en: "Coral Cotton Three Piece", category: "three-piece", price: 1650, oldPrice: 1950, image: "images/products/three-piece-coral.jpg", rating: 4.7, sold: 402, freeShipping: false, featured: false, sizes: ["S", "M", "L", "XL"], fabric: "সুতি", desc: "কোরাল রঙের ফুলের প্রিন্ট সুতি থ্রি-পিস, লেসের কাজসহ। প্রতিদিনের জন্য আরামদায়ক।" },
  { id: 12, name: "নেভি-ম্যাজেন্টা থ্রি-পিস", en: "Navy & Magenta Three Piece", category: "three-piece", price: 2150, oldPrice: 2550, image: "images/products/three-piece-navy.jpg", rating: 4.8, sold: 298, freeShipping: false, featured: true, sizes: ["S", "M", "L", "XL"], fabric: "লিনেন প্রিন্ট", desc: "নেভি ব্লু কামিজে ম্যাজেন্টা ফুলের নকশা, বিপরীত রঙের ওড়না — চোখে পড়ার মতো কম্বিনেশন।" },

  { id: 13, name: "সরষে হলুদ এমব্রয়ডারি কুর্তি", en: "Mustard Yellow Embroidered Kurti", category: "kurti", price: 1250, oldPrice: 1500, image: "images/products/kurti-mustard.jpg", rating: 4.8, sold: 486, freeShipping: false, featured: true, sizes: ["S", "M", "L", "XL", "XXL"], fabric: "সুতি", desc: "সরষে হলুদ কুর্তি, গলায় সাদা এমব্রয়ডারি। অফিস ও প্রতিদিনের সাজে পারফেক্ট।" },
  { id: 14, name: "রাস্ট লাল লং কুর্তি", en: "Rust Red Long Kurti", category: "kurti", price: 1350, oldPrice: 1600, image: "images/products/kurti-rust.jpg", rating: 4.7, sold: 331, freeShipping: false, featured: false, sizes: ["S", "M", "L", "XL", "XXL"], fabric: "রেয়ন", desc: "রাস্ট লাল লং কুর্তি, সামনে লতাপাতার এমব্রয়ডারি। নরম ও ঝুলন্ত ফল।" },
  { id: 15, name: "মিন্ট সবুজ টু-পিস সেট", en: "Mint Green Two Piece Set", category: "kurti", price: 1550, oldPrice: 1850, image: "images/products/two-piece-mint.jpg", rating: 4.8, sold: 274, freeShipping: false, featured: false, sizes: ["S", "M", "L", "XL"], fabric: "সুতি", desc: "মিন্ট সবুজ কুর্তি ও ম্যাচিং প্যান্টের টু-পিস সেট, হালকা এমব্রয়ডারিসহ।" },

  { id: 16, name: "বেজ প্রিমিয়াম হিজাব", en: "Beige Premium Hijab", category: "accessories", price: 450, oldPrice: 600, image: "images/products/hijab-beige.jpg", rating: 4.9, sold: 892, freeShipping: false, featured: true, sizes: ["ফ্রি সাইজ"], fabric: "শিফন", desc: "নরম শিফন বেজ হিজাব, পিছলে যায় না, সব পোশাকের সঙ্গে মানানসই।" },
  { id: 17, name: "মেরুন এমব্রয়ডারি ব্লাউজ পিস", en: "Maroon Embroidered Blouse Piece", category: "accessories", price: 650, oldPrice: 800, image: "images/products/blouse-maroon.jpg", rating: 4.7, sold: 215, freeShipping: false, featured: false, sizes: ["ফ্রি সাইজ"], fabric: "সিল্ক এমব্রয়ডারি", desc: "মেরুন ব্লাউজ পিস, হাতায় সোনালি এমব্রয়ডারি। শাড়ির সঙ্গে মিলিয়ে সেলাই করে নিন।" },

  { id: 18, name: "উৎসব গিফট কম্বো — শাড়ি ও চুড়ি", en: "Festive Gift Combo — Saree & Bangles", category: "combo", price: 3450, oldPrice: 4200, image: "images/products/gift-combo.jpg", rating: 5.0, sold: 143, freeShipping: true, featured: true, sizes: ["ফ্রি সাইজ"], fabric: "সিল্ক শাড়ি + চুড়ি সেট", desc: "প্রিমিয়াম গিফট বক্সে মেরুন সিল্ক শাড়ি ও ম্যাচিং চুড়ি সেট। প্রিয়জনকে উপহারের জন্য তৈরি প্যাকেজ।" }
];

const REVIEWS = [
  { name: "ফাতেমা রহমান", area: "ধানমন্ডি, ঢাকা", stars: 5, text: "মেরুন সিল্ক শাড়িটা ছবির চেয়েও সুন্দর। কাপড়ের মান খুব ভালো, ডেলিভারি পেয়েছি ২ দিনে।" },
  { name: "আয়েশা সিদ্দিকা", area: "চট্টগ্রাম", stars: 5, text: "থ্রি-পিসের সাইজ একদম ঠিকঠাক এসেছে। এমব্রয়ডারির কাজ দেখে সবাই প্রশংসা করেছে।" },
  { name: "নুসরাত জাহান", area: "উত্তরা, ঢাকা", stars: 5, text: "মায়ের জন্য গিফট কম্বো নিয়েছিলাম, প্যাকেজিংটা ছিল দারুণ। মা খুব খুশি হয়েছেন।" },
  { name: "শারমিন আক্তার", area: "খুলনা", stars: 4, text: "কুর্তির কাপড় নরম আর রঙটা হুবহু ছবির মতো। ক্যাশ অন ডেলিভারি থাকায় নিশ্চিন্তে অর্ডার করেছি।" }
];
