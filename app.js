// Official Wholesale Price List from Uni-Family & Company Quotation
const WHOLESALE_PRICE_LIST = [
  { sl: 1, name: "Detergent Powder", size: "1 Kg", priceText: "140 /=", priceNum: 140, channel: "b2c" },
  { sl: 2, name: "Detergent Powder", size: "1/2 Kg (500g)", priceText: "72 /=", priceNum: 72, channel: "b2c" },
  { sl: 3, name: "Dish Wash Liquid", size: "1/2 L (500 ml)", priceText: "90 /=", priceNum: 90, channel: "b2c" },
  { sl: 4, name: "Dish Wash Liquid", size: "1 L (5 L Can Available)", priceText: "140 /=", priceNum: 140, channel: "both" },
  { sl: 5, name: "Dish Wash Powder", size: "1/2 Kg (500g)", priceText: "55 /=", priceNum: 55, channel: "b2c" },
  { sl: 6, name: "Toilet Cleaner", size: "750 ml", priceText: "100 /=", priceNum: 100, channel: "both" },
  { sl: 7, name: "Toilet Cleaner", size: "500 ml", priceText: "85 /=", priceNum: 85, channel: "b2c" },
  { sl: 8, name: "Floor Cleaner", size: "1 L", priceText: "140 /=", priceNum: 140, channel: "b2c" },
  { sl: 9, name: "Floor Cleaner", size: "5 L Can", priceText: "650 /=", priceNum: 650, channel: "b2b" },
  { sl: 10, name: "Hand Wash", size: "1/2 L (with dispenser)", priceText: "140 /=", priceNum: 140, channel: "both" },
  { sl: 11, name: "Hand Wash", size: "5 L Can", priceText: "800 /= (160 x 5)", priceNum: 800, channel: "b2b" },
  { sl: 12, name: "Glass Cleaner", size: "350 ml", priceText: "70 /=", priceNum: 70, channel: "b2c" },
  { sl: 13, name: "Tiles Cleaner", size: "1 L", priceText: "100 /=", priceNum: 100, channel: "both" },
  { sl: 14, name: "Air Freshener", size: "300 ml", priceText: "185 /=", priceNum: 185, channel: "both" },
  { sl: 15, name: "Naphthalene", size: "1 Kg", priceText: "400 /=", priceNum: 400, channel: "both" }
];

// Studio Product Catalog mapped to downloaded Google Drive photos
const PRODUCTS = [
  {
    id: "zasma-dishwash-5l",
    brand: "Zasma Double Power",
    name: "Liquid Dishwash (5L Bulk Can)",
    category: ["laundry", "bulk"],
    channel: "b2b",
    channelLabel: "B2B Bulk Can",
    sizes: "5 L Can (1 L & 500 ml also available)",
    price: "140 /= (1 L) · 5L Can Available",
    desc: "Heavy-duty liquid dishwash engineered to cut burnt grease and eliminate germs. Ideal for restaurants, hotels, catering, and wholesale dealers.",
    images: ["images/web/DSC03660.jpg", "images/web/DSC03662.jpg", "images/web/DSC03665.jpg"]
  },
  {
    id: "zasma-handwash-5l",
    brand: "Zasma",
    name: "Hand Wash (5L Bulk Can)",
    category: ["hygiene", "bulk"],
    channel: "b2b",
    channelLabel: "B2B Bulk Can",
    sizes: "5 L Can (Refill for Dispensers)",
    price: "800 /= (160 x 5)",
    desc: "Germ-protecting liquid hand wash in an economical 5-liter jerrycan for offices, hospitals, factories, schools, and institutional washrooms.",
    images: ["images/web/DSC03663.jpg", "images/web/DSC03664.jpg", "images/web/DSC03665.jpg"]
  },
  {
    id: "uni-glazee-floor-5l",
    brand: "UNI Glazee",
    name: "Floor Cleaner (5L Bulk Can)",
    category: ["floor", "bulk"],
    channel: "b2b",
    channelLabel: "B2B Bulk Can",
    sizes: "5 L Can",
    price: "650 /=",
    desc: "Commercial-grade floor cleaner leaving tiles, marble, and mosaic floors sparkling clean with a pleasant lasting fragrance.",
    images: ["images/web/DSC03668.jpg", "images/web/DSC03669.jpg"]
  },
  {
    id: "uni-glazee-floor-1l",
    brand: "UNI Glazee",
    name: "Floor Cleaner (1L Bottle)",
    category: ["floor"],
    channel: "b2c",
    channelLabel: "B2C Home Pack",
    sizes: "1 L Bottle",
    price: "140 /=",
    desc: "Everyday household floor cleaner that removes tough dirt, stains, and germs while keeping your home fresh.",
    images: ["images/web/DSC03673.jpg", "images/web/DSC03672.jpg"]
  },
  {
    id: "quick-wash-tiles-pink",
    brand: "Quick Wash",
    name: "Tiles, Floor & Bathroom Cleaner (Pink)",
    category: ["floor", "bath"],
    channel: "both",
    channelLabel: "B2C & B2B",
    sizes: "1 L Bottle",
    price: "100 /=",
    desc: "Specialized pink formula for bathroom tiles, ceramic surfaces, and floors—removes soap scum and hard water marks fast.",
    images: ["images/web/DSC03675.jpg", "images/web/DSC03676.jpg", "images/web/DSC03678.jpg"]
  },
  {
    id: "zasma-toilet-cleaner",
    brand: "Zasma",
    name: "Toilet Cleaner",
    category: ["bath"],
    channel: "both",
    channelLabel: "B2C & B2B",
    sizes: "750 ml · 500 ml",
    price: "100 /= (750 ml) · 85 /= (500 ml)",
    desc: "Thick angled-neck toilet cleaner that clings to the bowl rim to dissolve stubborn stains, limescale, and 99.9% of germs.",
    images: ["images/web/DSC03679.jpg", "images/web/DSC03681.jpg"]
  },
  {
    id: "hand-wash-dispenser",
    brand: "Uni-Family",
    name: "Hand Wash (with Dispenser)",
    category: ["hygiene"],
    channel: "both",
    channelLabel: "B2C & Office",
    sizes: "1/2 L (500 ml) Pump Bottle",
    price: "140 /=",
    desc: "Ready-to-place 500 ml pump dispenser bottle for home sinks, office restrooms, and clinics. Refillable from our 5L Hand Wash Can.",
    images: ["images/web/DSC03682.jpg", "images/web/DSC03688.jpg"]
  },
  {
    id: "quick-dishwash-powder",
    brand: "Quick (কুইক)",
    name: "Dish Washing Powder (Lemon Flavour)",
    category: ["laundry"],
    channel: "b2c",
    channelLabel: "B2C Home Pack",
    sizes: "1/2 Kg (500g) Pouch",
    price: "55 /=",
    desc: "Double-power lemon dishwashing powder that effortlessly removes oil and grease from utensils at an affordable everyday price.",
    images: ["images/web/DSC03691.jpg", "images/web/DSC03692.jpg"]
  },
  {
    id: "quick-wash-detergent-lemon",
    brand: "Quick Wash (কুইক ওয়াশ)",
    name: "Synthetic Detergent Powder (Lemon)",
    category: ["laundry"],
    channel: "b2c",
    channelLabel: "B2C & Retail",
    sizes: "1 Kg · 1/2 Kg (500g)",
    price: "140 /= (1 Kg) · 72 /= (500g)",
    desc: "High-foam synthetic detergent powder with fresh lemon fragrance that lifts stubborn collar and cuff stains while keeping clothes bright.",
    images: ["images/web/DSC03694.jpg"]
  },
  {
    id: "quick-wash-detergent-blue",
    brand: "Quick Wash (কুইক ওয়াশ)",
    name: "Synthetic Detergent Powder (Ultra Bright)",
    category: ["laundry"],
    channel: "both",
    channelLabel: "B2C & B2B",
    sizes: "1 Kg · 1/2 Kg (500g)",
    price: "140 /= (1 Kg) · 72 /= (500g)",
    desc: "Ultra-bright technology synthetic detergent powder for both bucket wash and washing machines, delivering crisp whiteness and freshness.",
    images: ["images/web/DSC03697.jpg"]
  },
  {
    id: "uni-glaze-dishwash-500",
    brand: "UNI Glaze (ইউনি গ্লেইজ)",
    name: "Liquid Dishwash (500 ml / 1 L)",
    category: ["laundry"],
    channel: "b2c",
    channelLabel: "B2C Home Pack",
    sizes: "1/2 L (500 ml) · 1 L",
    price: "90 /= (500 ml) · 140 /= (1 L)",
    desc: "Concentrated green liquid dishwash gentle on hands yet tough on kitchen grease, leaving plates and glassware spotless.",
    images: ["images/web/DSC03793.jpg", "images/web/DSC03794.jpg", "images/web/DSC03797.jpg"]
  },
  {
    id: "glass-air-naphthalene",
    brand: "Uni-Family",
    name: "Glass Cleaner, Air Freshener & Naphthalene",
    category: ["bath", "hygiene"],
    channel: "both",
    channelLabel: "B2C & B2B",
    sizes: "Glass 350ml · Air 300ml · Naphthalene 1Kg",
    price: "70 /= · 185 /= · 400 /=",
    desc: "Complete home and facility finishing care: streak-free Glass Cleaner (350ml), refreshing Air Freshener (300ml), and pure 1 Kg Naphthalene.",
    images: ["images/web/DSC03672.jpg"]
  }
];

// Upcoming New Zasma Branded Lineup (Coming Soon)
const UPCOMING_PRODUCTS = [
  {
    id: "up-zasma-dishwash-5l",
    brand: "Zasma · Power Clean",
    name: "Liquid Dishwash (5L Can)",
    channelLabel: "B2B Bulk Can",
    sizes: "5 L · Fresh Citrus",
    price: "Coming Soon",
    desc: "Upcoming Zasma Power Clean 5L Liquid Dishwash in our new unified branding—cuts grease fast for sparkling clean dishes in commercial kitchens and bulk supply.",
    images: ["images/upcoming/zasma-dishwash-5l.jpg"]
  },
  {
    id: "up-zasma-dishwash-500",
    brand: "Zasma · Power Clean",
    name: "Liquid Dishwash (500 ml)",
    channelLabel: "B2C Home Pack",
    sizes: "500 ml · Fresh Citrus",
    price: "Coming Soon",
    desc: "New-look Zasma Power Clean 500 ml Liquid Dishwash bottle with Fresh Citrus formula—cuts grease fast and keeps household dishes sparkling clean.",
    images: ["images/upcoming/zasma-dishwash-500ml.jpg"]
  },
  {
    id: "up-zasma-glass-500",
    brand: "Zasma · Streak-Free Shine",
    name: "Glass Cleaner",
    channelLabel: "B2C & B2B",
    sizes: "500 ml · Ocean Fresh",
    price: "Coming Soon",
    desc: "Upcoming Zasma Glass Cleaner trigger spray—removes dirt and smudges for a crystal-clear, streak-free finish with Ocean Fresh scent.",
    images: ["images/upcoming/zasma-glass-cleaner-500ml.jpg"]
  },
  {
    id: "up-zasma-floor-500",
    brand: "Zasma · Premium Care",
    name: "Floor & Tiles Cleaner",
    channelLabel: "B2C & B2B",
    sizes: "500 ml · Lavender Fresh",
    price: "Coming Soon",
    desc: "Upcoming Zasma Floor & Tiles Cleaner in Lavender Fresh—cleans and disinfects floors and tiles with long-lasting freshness.",
    images: ["images/upcoming/zasma-floor-tiles-500ml.jpg"]
  },
  {
    id: "up-zasma-handwash-500",
    brand: "Zasma · 99.9% Hygiene",
    name: "Hand Wash",
    channelLabel: "B2C & Office",
    sizes: "500 ml · Aloe Fresh",
    price: "Coming Soon",
    desc: "Upcoming Zasma Aloe Fresh Hand Wash pump bottle—99.9% hygiene protection that keeps hands clean and gentle on skin.",
    images: ["images/upcoming/zasma-hand-wash-500ml.jpg"]
  },
  {
    id: "up-zasma-toilet-500",
    brand: "Zasma · 10X Power Clean",
    name: "Toilet Cleaner",
    channelLabel: "B2C & B2B",
    sizes: "500 ml · Deep Clean",
    price: "Coming Soon",
    desc: "Upcoming Zasma 10X Power Clean Toilet Cleaner—angled-neck bottle that removes tough stains and kills 99.9% germs.",
    images: ["images/upcoming/zasma-toilet-cleaner-500ml.jpg"]
  },
  {
    id: "up-zasma-quickwash-500g",
    brand: "Zasma · Quick Wash",
    name: "Detergent Powder",
    channelLabel: "B2C & Retail",
    sizes: "500 g · Fresh Floral",
    price: "Coming Soon",
    desc: "Upcoming Zasma Quick Wash Detergent Powder (Power Clean) in Fresh Floral—removes tough stains and keeps clothes bright.",
    images: ["images/upcoming/zasma-quick-wash-500g.jpg"]
  }
];

// Bilingual dictionary (EN / BN)
const I18N = {
  en: {
    topbar_factory: "Direct from Factory: Kalampur, Dhamrai, Dhaka",
    brand_sub: "Home & Commercial Hygiene",
    nav_products: "Products",
    nav_upcoming: "Coming Soon",
    nav_solutions: "B2B & B2C",
    nav_wholesale: "Wholesale Price List",
    nav_about: "Factory & About",
    nav_contact: "Contact",
    nav_cta: "Wholesale Quote",
    hero_badge_1: "B2C Home Care",
    hero_badge_2: "B2B Wholesale & Bulk Supply",
    hero_title: "Sparkling Clean Homes & Reliable Bulk Hygiene Supply",
    hero_desc: "Zasma delivers high-efficacy cleaning and hygiene solutions across Bangladesh. Trusted by households for everyday home care and by dealers, hotels, hospitals, and offices for 5L bulk supply at direct factory wholesale prices.",
    fork_all_title: "All Products",
    fork_all_sub: "15 SKUs · Retail & 5L Bulk",
    fork_b2c_title: "For Home (B2C)",
    fork_b2c_sub: "350ml – 1L Packs & Pouches",
    fork_b2b_title: "For Business (B2B)",
    fork_b2b_sub: "5L Jerrycans & Wholesale",
    hero_btn_1: "View Wholesale Price List",
    hero_btn_2: "Browse Product Catalog",
    stat_skus: "Product SKUs",
    stat_bulk: "Commercial Cans",
    stat_factory: "Own Manufacturing",
    sol_eyebrow: "DUAL-CHANNEL MODEL",
    sol_title: "Built for Both Everyday Families & Commercial Buyers",
    sol_desc: "Following global hygiene brand standards, we tailor pack sizes, pricing, and support for retail households and institutional partners.",
    b2c_title: "For Homes & Everyday Care",
    b2c_desc: "Convenient, easy-to-use packs designed for Bangladeshi kitchens, bathrooms, floors, and laundry.",
    b2c_cta: "Explore Home Packs",
    b2b_title: "For Dealers, Hotels, Hospitals & Offices",
    b2b_desc: "Cost-effective 5 Liter jerrycans and carton-level wholesale pricing directly from our Dhamrai factory.",
    b2b_cta: "See Wholesale Price List",
    prod_eyebrow: "PRODUCT PORTFOLIO",
    prod_title: "Recent Products & Studio Catalog",
    prod_desc: "Actual product photography from our production line. Click any product to inspect front/back packaging and wholesale rates.",
    up_eyebrow: "NEW BRANDING · COMING SOON",
    up_title: "Next-Generation Zasma Lineup",
    up_desc: "Introducing our upcoming unified Zasma packaging & product designs—launching soon for both retail shelves (B2C) and wholesale distribution (B2B).",
    wpl_eyebrow: "OFFICIAL QUOTATION",
    wpl_title: "Wholesale Price List",
    wpl_desc: "Official wholesale offering prices (BDT) from Uni-Family & Company. Select quantities below to build a quick wholesale inquiry for WhatsApp or Email.",
    th_product: "Product Name",
    th_size: "Size / Quantity",
    th_price: "Wholesale Offering Price (BDT)",
    th_qty: "Order Qty",
    wpl_notes_title: "Wholesale Price List Notes:",
    wpl_note_1: "Prices are wholesale offering prices.",
    wpl_note_2: "Delivery charge may apply depending on location & quantity.",
    wpl_note_3: "Prices may change based on market conditions.",
    quote_title: "Wholesale Order Builder",
    quote_sub: "Add quantities from the Wholesale Price List to estimate your order total and send directly to us.",
    quote_empty: "No items selected yet. Use the + / - buttons in the Wholesale Price List.",
    quote_est: "Estimated Subtotal",
    quote_disclaimer: "* Final delivery charge depends on location & quantity.",
    btn_whatsapp: "Send Wholesale Order via WhatsApp",
    btn_copy: "Copy Quotation Summary",
    btn_clear: "Clear Selection",
    about_eyebrow: "COMPANY & MANUFACTURING",
    contact_eyebrow: "GET IN TOUCH",
    contact_title: "Request a B2B Dealership or Place an Order",
    form_submit: "Send Inquiry via WhatsApp"
  },
  bn: {
    topbar_factory: "সরাসরি ফ্যাক্টরি থেকে: কালামপুর, ধামরাই, ঢাকা",
    brand_sub: "হোম ও কমার্শিয়াল হাইজিন",
    nav_products: "প্রোডাক্টসমূহ",
    nav_upcoming: "কামিং সুন",
    nav_solutions: "বিটুবি ও বিটুসি",
    nav_wholesale: "হোলসেল প্রাইস লিস্ট",
    nav_about: "ফ্যাক্টরি ও পরিচিতি",
    nav_contact: "যোগাযোগ",
    nav_cta: "হোলসেল কোটেশন",
    hero_badge_1: "বিটুসি হোম কেয়ার",
    hero_badge_2: "বিটুবি হোলসেল ও বাল্ক সাপ্লাই",
    hero_title: "পরিচ্ছন্ন ঘর ও নির্ভরযোগ্য বাল্ক হাইজিন সাপ্লাই",
    hero_desc: "Zasma বাংলাদেশের প্রতিটি পরিবারের দৈনন্দিন ব্যবহারের পাশাপাশি ডিলার, হোটেল, হাসপাতাল ও অফিসের জন্য সরাসরি ফ্যাক্টরি থেকে ৫ লিটার বাল্ক ও হোলসেল মূল্যে কার্যকরী ক্লিনিং ও হাইজিন পণ্য সরবরাহ করে।",
    fork_all_title: "সব প্রোডাক্ট",
    fork_all_sub: "১৫টি আইটেম · রিটেইল ও ৫ লিটার",
    fork_b2c_title: "ঘরের জন্য (B2C)",
    fork_b2c_sub: "৩৫০ মি.লি. – ১ লিটার প্যাক",
    fork_b2b_title: "ব্যবসার জন্য (B2B)",
    fork_b2b_sub: "৫ লিটার জেরিক্যান ও হোলসেল",
    hero_btn_1: "হোলসেল প্রাইস লিস্ট দেখুন",
    hero_btn_2: "প্রোডাক্ট ক্যাটালগ দেখুন",
    stat_skus: "প্রোডাক্ট আইটেম",
    stat_bulk: "বাল্ক জেরিক্যান",
    stat_factory: "নিজস্ব ফ্যাক্টরি",
    sol_eyebrow: "ডুয়াল-চ্যানেল মডেল",
    sol_title: "সাধারণ পরিবার ও কর্পোরেট ক্রেতা—উভয়ের জন্যই উপযোগী",
    sol_desc: "আন্তর্জাতিক হাইজিন ব্র্যান্ডগুলোর আদলে আমাদের প্যাক সাইজ, হোলসেল প্রাইসিং ও ডেলিভারি সুবিধা সাজানো হয়েছে।",
    b2c_title: "বাসাবাড়ি ও দৈনন্দিন ব্যবহারের জন্য (B2C)",
    b2c_desc: "রান্নাঘর, বাথরুম, ফ্লোর ও কাপড় ধোয়ার জন্য সাশ্রয়ী এবং কার্যকরী প্যাক।",
    b2c_cta: "হোম প্যাকগুলো দেখুন",
    b2b_title: "ডিলার, হোটেল, হাসপাতাল ও অফিসের জন্য (B2B)",
    b2b_desc: "ধামরাই ফ্যাক্টরি থেকে সরাসরি ৫ লিটার জেরিক্যান ও হোলসেল রেটে সাশ্রয়ী সরবরাহ।",
    b2b_cta: "হোলসেল প্রাইস লিস্ট দেখুন",
    prod_eyebrow: "প্রোডাক্ট পোর্টফোলিও",
    prod_title: "রিসেন্ট প্রোডাক্ট ও স্টুডিও ক্যাটালগ",
    prod_desc: "আমাদের প্রোডাকশন লাইনের আসল ছবি। প্যাকিং ও বিস্তারিত দেখতে যেকোনো প্রোডাক্টে ক্লিক করুন।",
    up_eyebrow: "নতুন ব্র্যান্ডিং · কামিং সুন",
    up_title: "Zasma-এর নতুন ডিজাইন ও আপকামিং প্রোডাক্ট",
    up_desc: "খুব শীঘ্রই এই নতুন Zasma ব্র্যান্ডিং ও প্যাকেজিংয়ে আমাদের প্রোডাক্টগুলো বাজারে আসছে (B2C ও B2B)।",
    wpl_eyebrow: "অফিশিয়াল কোটেশন",
    wpl_title: "হোলসেল প্রাইস লিস্ট (Wholesale Price List)",
    wpl_desc: "ইউনি-ফ্যামিলি এন্ড কোম্পানির অফিশিয়াল হোলসেল প্রাইস লিস্ট (BDT)। নিচে পরিমাণ সিলেক্ট করে সরাসরি WhatsApp-এ অর্ডার পাঠাতে পারেন।",
    th_product: "প্রোডাক্টের নাম",
    th_size: "সাইজ / পরিমাণ",
    th_price: "হোলসেল মূল্য (BDT)",
    th_qty: "অর্ডার সংখ্যা",
    wpl_notes_title: "হোলসেল প্রাইস লিস্ট নোটস:",
    wpl_note_1: "উল্লিখিত মূল্যসমূহ হোলসেল অফারিং প্রাইস।",
    wpl_note_2: "লোকেশন ও অর্ডারের পরিমাণের ওপর ভিত্তি করে ডেলিভারি চার্জ প্রযোজ্য হতে পারে।",
    wpl_note_3: "বাজার পরিস্থিতির ওপর ভিত্তি করে মূল্য পরিবর্তিত হতে পারে।",
    quote_title: "হোলসেল অর্ডার বিল্ডার",
    quote_sub: "হোলসেল প্রাইস লিস্ট থেকে পরিমাণ যোগ করে আনুমানিক হিসাব দেখুন এবং WhatsApp-এ পাঠান।",
    quote_empty: "এখনো কোনো প্রোডাক্ট সিলেক্ট করা হয়নি। প্রাইস লিস্টের + / - বাটন ব্যবহার করুন।",
    quote_est: "আনুমানিক মোট",
    quote_disclaimer: "* ডেলিভারি চার্জ লোকেশন ও পরিমাণের ওপর নির্ভরশীল।",
    btn_whatsapp: "WhatsApp-এ হোলসেল অর্ডার পাঠান",
    btn_copy: "কোটেশন কপি করুন",
    btn_clear: "সব মুছুন",
    about_eyebrow: "কোম্পানি ও ফ্যাক্টরি",
    contact_eyebrow: "যোগাযোগ করুন",
    contact_title: "ডিলারশিপ বা বাল্ক অর্ডারের জন্য যোগাযোগ করুন",
    form_submit: "WhatsApp-এ মেসেজ পাঠান"
  }
};

let currentLang = "en";
let activeChannel = "all";
let activeCategory = "all";
let searchTerm = "";
const quoteCart = {};

// DOM Elements
const productGrid = document.getElementById("productGrid");
const wholesaleTbody = document.getElementById("wholesaleTbody");
const quoteItemsEl = document.getElementById("quoteItems");
const quoteTotalEl = document.getElementById("quoteTotal");

// Render Product Cards
function renderProducts() {
  const filtered = PRODUCTS.filter((p) => {
    const matchChannel =
      activeChannel === "all" || p.channel === activeChannel || p.channel === "both";
    const matchCat =
      activeCategory === "all" || p.category.includes(activeCategory);
    const q = searchTerm.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.sizes.toLowerCase().includes(q);
    return matchChannel && matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:#64748b;">No matching products found. Try clearing your filter.</div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="product-img-wrap">
          <img src="${p.images[0]}" alt="${p.brand} ${p.name}" loading="lazy" />
          <span class="product-channel">${p.channelLabel}</span>
        </div>
        <div class="product-body">
          <div class="product-brand">${p.brand}</div>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-sizes">${p.sizes}</div>
          <div class="product-footer">
            <span class="product-price">BDT ${p.price}</span>
            <span class="product-more">Details →</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => openProductModal(card.dataset.id));
  });
}

// Render Upcoming Coming Soon Cards
function renderUpcomingProducts() {
  const upcomingGrid = document.getElementById("upcomingGrid");
  if (!upcomingGrid) return;
  upcomingGrid.innerHTML = UPCOMING_PRODUCTS.map(
    (p) => `
    <article class="product-card upcoming-card" data-upcoming-id="${p.id}">
      <div class="product-img-wrap">
        <img src="${p.images[0]}" alt="${p.brand} ${p.name}" loading="lazy" />
        <span class="product-channel">${p.channelLabel}</span>
        <span class="coming-soon-badge">Coming Soon</span>
      </div>
      <div class="product-body">
        <div class="product-brand">${p.brand}</div>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-sizes">${p.sizes}</div>
        <div class="product-footer">
          <span class="product-price">Coming Soon</span>
          <span class="product-more">Preview →</span>
        </div>
      </div>
    </article>
  `
  ).join("");

  document.querySelectorAll(".upcoming-card").forEach((card) => {
    card.addEventListener("click", () => openProductModal(card.dataset.upcomingId));
  });
}

// Render Wholesale Price List Table
function renderWholesaleTable() {
  wholesaleTbody.innerHTML = WHOLESALE_PRICE_LIST.map((row) => {
    const qty = quoteCart[row.sl] || 0;
    return `
      <tr>
        <td>${row.sl}</td>
        <td><strong>${row.name}</strong></td>
        <td>${row.size}</td>
        <td class="price-cell">${row.priceText}</td>
        <td>
          <div class="qty-ctrl">
            <button type="button" onclick="updateQty(${row.sl}, -1)" aria-label="Decrease">−</button>
            <span id="qty-${row.sl}">${qty}</span>
            <button type="button" onclick="updateQty(${row.sl}, 1)" aria-label="Increase">+</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

window.updateQty = function (sl, delta) {
  const next = Math.max(0, (quoteCart[sl] || 0) + delta);
  if (next === 0) delete quoteCart[sl];
  else quoteCart[sl] = next;

  const qtySpan = document.getElementById(`qty-${sl}`);
  if (qtySpan) qtySpan.textContent = next;
  renderQuoteSummary();
};

function renderQuoteSummary() {
  const entries = Object.entries(quoteCart);
  if (entries.length === 0) {
    quoteItemsEl.innerHTML = `<div class="quote-empty">${I18N[currentLang].quote_empty}</div>`;
    quoteTotalEl.textContent = "0 BDT";
    return;
  }

  let total = 0;
  quoteItemsEl.innerHTML = entries
    .map(([sl, qty]) => {
      const item = WHOLESALE_PRICE_LIST.find((r) => r.sl === Number(sl));
      const lineTotal = item.priceNum * qty;
      total += lineTotal;
      return `
        <div class="quote-line">
          <span>${item.name} (${item.size}) × ${qty}</span>
          <strong>${lineTotal.toLocaleString()} /=</strong>
        </div>
      `;
    })
    .join("");

  quoteTotalEl.textContent = `${total.toLocaleString()} BDT`;
}

function buildQuoteText() {
  const entries = Object.entries(quoteCart);
  if (entries.length === 0) {
    return "Hello Zasma, I would like to request your Wholesale Price List and place a bulk order.";
  }
  let total = 0;
  const lines = entries.map(([sl, qty]) => {
    const item = WHOLESALE_PRICE_LIST.find((r) => r.sl === Number(sl));
    const sub = item.priceNum * qty;
    total += sub;
    return `- ${item.name} (${item.size}) x ${qty} = ${sub} BDT`;
  });
  return `Hello Zasma,\nI would like to place a Wholesale Order:\n${lines.join("\n")}\nEstimated Subtotal: ${total.toLocaleString()} BDT\n(Subject to delivery charge & market confirmation)`;
}

// Product Modal
const modal = document.getElementById("productModal");
function openProductModal(id) {
  const p = PRODUCTS.find((item) => item.id === id) || UPCOMING_PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  document.getElementById("modalBadge").textContent = p.channelLabel;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalBrand").textContent = p.brand;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalSpecs").innerHTML = `
    <div><strong>Available Sizes:</strong> ${p.sizes}</div>
    <div><strong>Wholesale Rate (BDT):</strong> ${p.price}</div>
    <div><strong>Manufacturer:</strong> Zasma (Dhamrai, Dhaka)</div>
  `;

  const mainImg = document.getElementById("modalMainImg");
  mainImg.src = p.images[0];
  mainImg.alt = p.name;

  const thumbs = document.getElementById("modalThumbs");
  thumbs.innerHTML = p.images
    .map(
      (src, idx) =>
        `<img src="${src}" alt="${p.name} view ${idx + 1}" class="${idx === 0 ? "active" : ""}" />`
    )
    .join("");

  thumbs.querySelectorAll("img").forEach((img) => {
    img.addEventListener("click", () => {
      mainImg.src = img.src;
      thumbs.querySelectorAll("img").forEach((t) => t.classList.remove("active"));
      img.classList.add("active");
    });
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

document.getElementById("modalClose").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});
document.getElementById("modalQuoteBtn").addEventListener("click", () => {
  modal.classList.remove("open");
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

// Hero Thumbnail Switcher
document.querySelectorAll(".thumb-item").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    document.getElementById("heroMainImg").src = thumb.src;
    document.querySelector(".showcase-caption strong").textContent = thumb.dataset.title;
    document.querySelector(".showcase-caption .pill").textContent = thumb.dataset.pill;
    document.querySelectorAll(".thumb-item").forEach((t) => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});

// Audience Fork & Filters
window.setFilterMode = function (mode) {
  activeChannel = mode;
  document.querySelectorAll(".fork-card").forEach((c) => {
    c.classList.toggle("active", c.dataset.mode === mode);
  });
  renderProducts();
};

document.querySelectorAll(".fork-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilterMode(btn.dataset.mode);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("#categoryFilters .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.cat;
    document.querySelectorAll("#categoryFilters .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });
});

document.getElementById("productSearch").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderProducts();
});

// Wholesale Actions
document.getElementById("sendWhatsappBtn").addEventListener("click", () => {
  const text = encodeURIComponent(buildQuoteText());
  window.open(`https://wa.me/8801924788574?text=${text}`, "_blank");
});

document.getElementById("copyQuoteBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildQuoteText());
    const btn = document.getElementById("copyQuoteBtn");
    const old = btn.textContent;
    btn.textContent = currentLang === "en" ? "Copied!" : "কপি হয়েছে!";
    setTimeout(() => (btn.textContent = old), 1800);
  } catch {
    alert(buildQuoteText());
  }
});

document.getElementById("clearQuoteBtn").addEventListener("click", () => {
  Object.keys(quoteCart).forEach((k) => delete quoteCart[k]);
  renderWholesaleTable();
  renderQuoteSummary();
});

// Contact Form -> WhatsApp
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value;
  const phone = document.getElementById("cPhone").value;
  const type = document.getElementById("cType").value;
  const msg = document.getElementById("cMsg").value;
  const text = encodeURIComponent(
    `Website Inquiry - Zasma\nName/Business: ${name}\nPhone: ${phone}\nType: ${type}\nMessage: ${msg}`
  );
  window.open(`https://wa.me/8801924788574?text=${text}`, "_blank");
});

// Language Toggle
document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "bn" : "en";
  document.getElementById("langLabel").textContent = currentLang === "en" ? "বাংলা" : "English";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });
  renderQuoteSummary();
});

// Mobile Menu
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Init
renderProducts();
renderUpcomingProducts();
renderWholesaleTable();
renderQuoteSummary();
