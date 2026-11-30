const STORE_CONFIG = {
  whatsappNumber: "917478145664",
  storeName: "Maa Annapurna Kirana & General Store",
  locationSubtitle: "Ward 9, Ramnagar Bankat • +91 7478145664"
};

// ADD, EDIT, OR REMOVE PRODUCTS, SIZES, CATEGORIES, AND PRICES HERE
const PRODUCTS = [
// ==================== 1. ATTA & FLOURS ====================
  {
    name: "Aata (Packed)",
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "5 Kg", price: 0 },
      { size: "15 Kg", price: 0 },
      { size: "23 Kg", price: 0 },
      { size: "50 Kg", price: 0 }
    ]
  },
  {
    name: "Aata (Loose)",
    category: "Atta & Flours",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chakki Fresh Aata",
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "10 Kg", price: 0 }
    ]
  },
  {
    name: "Besan (Matar)",
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Besan (Loose)",
    category: "Atta & Flours",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Besan',
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Ruchi</span> Gehu Chawal',
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Maida (Loose)",
    category: "Atta & Flours",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Sattu',
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Sooji (Packed)",
    category: "Atta & Flours",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Sooji (Loose)",
    category: "Atta & Flours",
    image: "",
    loose: true,
    pricePerKg: 0
  },

  // ==================== 2. RICE, POHA & GRAINS ====================
  {
    name: '<span class="notranslate" translate="no">Apple</span> Parmal Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "28 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Apple</span> Parmal Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chiwra (Loose)",
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Hulas</span> Chiwra',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Daliya",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 1N</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 2N</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 4N</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 6 No.</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Goldiee</span> Sewai',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Rs 10 Pouch", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">India Gate</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Jow",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kalash</span> Parmal Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kalash</span> Parmal Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kashmiri Keshar Rice",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Kasturi Kesar Rice",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Kaynat Katarni Rice",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Bag", price: 0 }
    ]
  },
  {
    name: "Lajawab Mansuri Rice",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "23 Kg", price: 0 }
    ]
  },
  {
    name: "Lakho Rice (Bag)",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Lakho Rice (Loose)",
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lal Bazaar Rice",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Mahavat Rice (Loose)",
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mahavat Tejas Rice",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Murmura",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Ramdana",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "300 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Ripuraj</span> Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Ripuraj</span> Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Sabudana (Chak)",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sathi Chawal",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sewai",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Rs 10 Pouch", price: 10 },
      { size: "Roasted Rs 10 Pouch", price: 10 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Super Gold</span> Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "23 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Super Gold</span> Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Teena Chawal",
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">White Tiger</span> Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yarana 1N</span> Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yarana New</span> Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yarana</span> Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Yes 6N</span> Basmati Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yes 6N</span> Basmati Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Zeeba</span> Mini Mogra Basmati (Bag)',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "5 Kg", price: 0 },
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Zeeba</span> Mini Mogra Basmati (Loose)',
    category: "Rice, Poha & Grains",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Zeeba</span> Rozana Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 },
      { size: "5 Kg", price: 0 }
    ]
  },

  // ==================== 3. PULSES, LENTILS & BEANS ====================
  {
    name: "Adauri",
    category: "Pulses, Lentils & Beans",
    image: "",
    variants: [
      { size: "Regular", price: 0 },
      { size: "Urad Daal", price: 0 }
    ]
  },
  {
    name: "Bakla Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chana Whole (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chana Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Hara Matar (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kabuli Chana (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lal Masur Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Masur Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Matar (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Moong Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Rahar Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Soyabean (Packed)",
    category: "Pulses, Lentils & Beans",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Soyabean (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Urad Daal With Skin (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Urad Daal Without Skin (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "",
    loose: true,
    pricePerKg: 0
  },

  // ==================== 4. REFINED & SOYABEAN OILS ====================
  {
    name: '<span class="notranslate" translate="no">Amrit</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "",
    variants: [
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Best Choice</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "1 Litre", price: 0 },
      { size: "15 Kg Tin", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "910 gm", price: 0 },
      { size: "5 Litre Jar", price: 0 },
      { size: "15 Kg Tin", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Soyabean Oil',
    category: "Refined & Soyabean Oils",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kalika</span> Refined Oil (Local)',
    category: "Refined & Soyabean Oils",
    image: "",
    variants: [
      { size: "16 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kolhu</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "",
    variants: [
      { size: "5 Litre Jar", price: 0 }
    ]
  },

  // ==================== 5. MUSTARD & OTHER EDIBLE OILS ====================
  {
    name: "Amla Sarso Oil",
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "200 ml", price: 0 },
      { size: "500 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dhara</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Litre Pouch", price: 0 },
      { size: "5 Litre Jar", price: 0 },
      { size: "15 Litre Tin", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Emami</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "1 Litre Pouch", price: 0 },
      { size: "5 Litre Jar", price: 0 },
      { size: "15 Kg Tin", price: 0 },
      { size: "15 Litre Tin", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kolhu</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "200 ml", price: 0 },
      { size: "500 ml Bottle", price: 0 },
      { size: "1 Litre Bottle", price: 0 },
      { size: "2 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rani</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "15 Kg", price: 0 }
    ]
  },
  {
    name: "Sarso Kolhu Oil (Packed)",
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sarso Kolhu Oil (Loose)",
    category: "Mustard & Other Edible Oils",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Super Kolhu</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "15 Kg Tin", price: 0 }
    ]
  },
  {
    name: "Teel Oil",
    category: "Mustard & Other Edible Oils",
    image: "",
    variants: [
      { size: "200 ml", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Litre", price: 0 }
    ]
  },

  // ==================== 6. GHEE ====================
  {
    name: "Pure Ghee",
    category: "Ghee",
    image: "",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Pooja Ghee",
    category: "Ghee",
    image: "",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "250 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },

  // ==================== 7. MASALA POWDERS ====================
  {
    name: '<span class="notranslate" translate="no">BLG</span> Meat Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Chat Masala",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Chola Masala",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Dhaniya Powder",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Fish Masala",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Garam Masala",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 25 Pack", price: 25 },
      { size: "Mix 100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Goldiee</span> Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Jaljeera",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Small Pouch", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: "Jeera Powder",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kashmiri Chilli Powder",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: "Marich Powder",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Panchforan",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Paneer Masala",
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Chicken Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Garam Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Haldi Powder (Pouch)',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Haldi Powder (Loose)',
    category: "Masala Powders",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Kitchen Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Meat Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Mirch Powder (Pouch)',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Mirch Powder (Loose)',
    category: "Masala Powders",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Sabji Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Samrat</span> Mirch Powder',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Trissan</span> Mix Masala',
    category: "Masala Powders",
    image: "",
    variants: [
      { size: "25 gm (Rs 10)", price: 10 },
      { size: "50 gm (Rs 20)", price: 20 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">VRD</span> Dhaniya Powder (Loose)',
    category: "Masala Powders",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">VRD</span> Haldi Powder (Loose)',
    category: "Masala Powders",
    image: "",
    loose: true,
    pricePerKg: 0
  },

  // ==================== 8. WHOLE SPICES & HERBS ====================
  {
    name: "Ajwain (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Bada Elaichi",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Chakra Phool",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Daalchini",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Elaichi (Pouch)",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Small Pouch", price: 0 },
      { size: "VRD Rs 10", price: 10 }
    ]
  },
  {
    name: "Elaichi (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Hing",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "25 gm", price: 0 },
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Jaifar",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Jawitri",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kabab Chini",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kashmiri Keshar (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kasuri Methi",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: "Khada Dhaniya (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Khada Garam Masala",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Rs 10 Pouch", price: 10 }
    ]
  },
  {
    name: "Khada Haldi",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Khada Jeera (Packet)",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Khada Jeera (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Khada Marich",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Lowng (Pouch)",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Small Pouch", price: 0 },
      { size: "VRD Rs 10", price: 10 }
    ]
  },
  {
    name: "Lowng (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mangrail (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Methi",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Nawabi Zeera",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Patthar Phool",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sahjeera",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Saunf",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Teel Whole (Loose)",
    category: "Whole Spices & Herbs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Tej Patta",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Teja Marcha",
    category: "Whole Spices & Herbs",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 9. SALT, SUGAR & SWEETENERS ====================
  {
    name: '<span class="notranslate" translate="no">Captain</span> Salt',
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Tata</span> Salt',
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Herbal Salt",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "Tohfa Rs 5", price: 5 },
      { size: "Tohfa Rs 10", price: 10 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Kala Namak (Pouch)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: "Kala Namak (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Sendha Namak (Pouch)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: "Sendha Namak (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chini / Sugar (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Meetha / Gud (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mishri (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mishridana",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Taal Mishri",
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Tata</span> Meetha Soda',
    category: "Salt, Sugar & Sweeteners",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 10. SAUCES, PICKLES & COOKING AIDS ====================
  {
    name: "Ajinomoto",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Bel Murabba",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Seb Murabba",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Chilli Sauce",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nilon\'s</span> Chilli Sauce',
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: "Soya Sauce",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "700 gm", price: 0 }
    ]
  },
  {
    name: "Tomato Sauce",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Vinegar",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "630 ml", price: 0 }
    ]
  },
  {
    name: "Elaichi Essence",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Kewra Essence",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Mirch Aachar",
    category: "Sauces, Pickles & Cooking Aids",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 11. BISCUITS, RUSKS & CAKES ====================
  {
    name: '<span class="notranslate" translate="no">2 in 1</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Britannia Toastea</span> Rusk',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Elaichi Rusk",
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Butter Biscuit",
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: "Cake",
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Choco Pie</span>',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Cookies",
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 2 Pack", price: 2 },
      { size: "Badam Cookies", price: 0 },
      { size: "New Cookies", price: 0 },
      { size: "Regular Cookies", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Cook Easy</span> Katarni Cookies',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dark Fantasy</span>',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Doodh Biscuit",
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dream Lite</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Good Day</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Horlicks</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Krackjack</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Linc 50-50</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Black", price: 0 },
      { size: "Blue", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Marie Gold</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Parle-G</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "",
    variants: [
      { size: "Rs 3 Pack", price: 3 },
      { size: "Rs 5 Pack", price: 5 }
    ]
  },

  // ==================== 12. CHOCOLATES, CANDIES & MOUTH FRESHENERS ====================
  {
    name: 'Cadbury <span class="notranslate" translate="no">5 Star</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">7 Star</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Butter Scotch",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 30 Pack", price: 30 }
    ]
  },
  {
    name: 'Cadbury <span class="notranslate" translate="no">Celebrations</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 50 Box", price: 50 },
      { size: "Rs 110 Box", price: 110 },
      { size: "Rs 160 Box", price: 160 }
    ]
  },
  {
    name: "Toffee / Chocolate",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 1 Piece", price: 1 }
    ]
  },
  {
    name: "Chocolate Powder",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: 'Cadbury <span class="notranslate" translate="no">Dairy Milk</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 },
      { size: "Rs 20 Bar", price: 20 }
    ]
  },
  {
    name: 'Cadbury <span class="notranslate" translate="no">Gems</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: "Gold Chocolate",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">IndieMint</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Kaju Kishmish Mix",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">KitKat</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lahori</span> Jeera',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: "Masti Zeera",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Munch</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pass Pass</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 1 Pouch", price: 1 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Silver Pearls</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 1 Pouch", price: 1 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vicks</span> Tablet',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "",
    variants: [
      { size: "Rs 2 Piece", price: 2 }
    ]
  },

  // ==================== 13. NAMKEEN, CHIPS, PAPAD & NOODLES ====================
  {
    name: "Bhindi Chips",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Bhujia',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "400 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Kuch Kuch',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "400 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Moong Daal',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "400 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Papad',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "250 gm", price: 0 },
      { size: "400 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Soanpapdi',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "450 gm", price: 0 }
    ]
  },
  {
    name: "Chanachur / Mixture",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Golgappa",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Kurkura",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lijjat</span> Papad',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: "Local Papad (Shyam, Cherry, Chaman)",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Machli Chips",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Maggi</span> Noodles',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Rs 7 Pack", price: 7 }
    ]
  },
  {
    name: 'Makhana (<span class="notranslate" translate="no">Maharaj Ji</span>)',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "250 gm", price: 0 }
    ]
  },
  {
    name: "Noodles",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Pani Puri Kit",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Pasta (Packed)",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Pasta (Loose)",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Phophi Chips",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Players</span>',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Rs 15 Pack", price: 15 }
    ]
  },
  {
    name: "Popcorn",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Snakker</span>',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 14. DRY FRUITS, NUTS & COCONUT ====================
  {
    name: "Badam (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chilka Nariyal",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Khopda Nariyal",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Chohra (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Gadi Chohra Mix",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kaju (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kaju (Packed)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "250 gm", price: 0 },
      { size: "Nutkhat 250 gm", price: 0 },
      { size: "Rimjhim Pack", price: 0 }
    ]
  },
  {
    name: "Kheera Beej / Magaj",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kishmish (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kismis Pack",
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "250 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Arabian Dates',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Kalmi Dates',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Australian Almond',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> California Almond',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "15 gm", price: 0 },
      { size: "250 gm", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Irani Pista',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Kaju',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "15 gm", price: 0 },
      { size: "250 gm", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Kishmish',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "15 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Panchmeva',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Walnut',
    category: "Dry Fruits, Nuts & Coconut",
    image: "",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },

  // ==================== 15. COLD DRINKS, JUICES & PACKAGED WATER ====================
  {
    name: '<span class="notranslate" translate="no">Appy Fizz</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Rs 10 Bottle", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Aquafina</span> Water Bottle',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bisleri</span> Water Bottle',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sudha</span> Water Bottle',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Campa</span> Energy Drink',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Can", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Cipla ORSL</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">ORSL</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Lassi",
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Maaza</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "600 ml", price: 0 },
      { size: "2 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Mountain Dew</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Glass Bottle", price: 0 },
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nimbooz</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Predator</span> Energy Drink',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Can", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Red Bull</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Can", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rooh Afza</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sprite</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "250 ml", price: 0 },
      { size: "750 ml", price: 0 },
      { size: "2 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sting</span> Energy Drink',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "Glass Bottle", price: 0 },
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Thums Up</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "",
    variants: [
      { size: "250 ml", price: 0 },
      { size: "750 ml", price: 0 },
      { size: "2 Litre", price: 0 }
    ]
  },

  // ==================== 16. TEA, COFFEE & HEALTH DRINKS ====================
  {
    name: '<span class="notranslate" translate="no">Amulspray</span> Milk Powder',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sagar</span> Doodh Powder',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Milk Shakti",
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bournvita</span>',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Chyawanprash',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "900 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Glucon-D</span>',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "250 gm", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Horlicks</span>',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nescafe</span> Coffee Powder',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Taaza</span> Chaipatti',
    category: "Tea, Coffee & Health Drinks",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Rs 10 Pack", price: 10 },
      { size: "Elaichi Rs 10 Pack", price: 10 },
      { size: "250 gm", price: 0 }
    ]
  },

  // ==================== 17. VEGETABLES, FRUITS & EGGS ====================
  {
    name: "Aalu (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Pyaaz (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lahsun (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Gedar (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Egg",
    category: "Vegetables, Fruits & Eggs",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 },
      { size: "6 Pieces", price: 0 },
      { size: "1 Tray (30 Eggs)", price: 0 }
    ]
  },

  // ==================== 18. BATH SOAPS & HANDWASH ====================
  {
    name: '<span class="notranslate" translate="no">Dettol</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Big Pack", price: 0 },
      { size: "Cool Soap", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dettol</span> Handwash',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Liquid Pack", price: 0 },
      { size: "Powder Pouch", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dove</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lifebuoy</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Single", price: 0 },
      { size: "3+1 Combo Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lux</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "International", price: 0 },
      { size: "3+1 Combo Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nycil</span>',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pears</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "",
    variants: [
      { size: "Rs 20 Pack", price: 20 },
      { size: "Rs 52 Pack", price: 52 }
    ]
  },

  // ==================== 19. HAIR OILS, SHAMPOOS & HAIR COLOR ====================
  {
    name: "Amla Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "50 ml", price: 0 },
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 },
      { size: "500 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bajaj</span> Almond Hair Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 1 Pouch", price: 1 },
      { size: "50 ml", price: 0 },
      { size: "100 ml", price: 0 },
      { size: "500 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Clinic Plus</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 1 Pouch", price: 1 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Coco Shree</span> Coconut Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Lal Tel',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "50 ml", price: 0 },
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dove</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 2 Pouch", price: 2 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Godrej</span> Hair Color',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Shampoo Hair Color", price: 0 },
      { size: "Rich Creme", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Head & Shoulders</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Pouch", price: 0 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Heemgange Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 1 Pouch", price: 1 },
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: "Jasmine Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: "Jhatpat Mehendi",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kaveri Mehendi",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nisha</span> Mehendi',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Black", price: 0 },
      { size: "Brown", price: 0 }
    ]
  },
  {
    name: "Navratan Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 },
      { size: "500 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nihar</span> Hair Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Parachute</span> Coconut Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sunsilk</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 1 Pouch", price: 1 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">TRESemme</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Rs 2 Pouch", price: 2 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vasmol</span> Hair Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "",
    variants: [
      { size: "Pouch", price: 0 },
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },

  // ==================== 20. ORAL CARE ====================
  {
    name: '<span class="notranslate" translate="no">Ajay</span> Toothbrush',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Baby Toothbrush",
    category: "Oral Care",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Oxy Fresh</span> Toothbrush',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Oral-B</span> Toothbrush',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "Rs 18 Brush", price: 18 },
      { size: "Rs 30 Brush", price: 30 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Colgate</span> Toothpaste',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Rs 20 Pack", price: 20 },
      { size: "Large Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Lal Toothpaste',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "Rs 20 Pack", price: 20 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Dant Kanti Toothpaste",
    category: "Oral Care",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Rs 20 Pack", price: 20 },
      { size: "Large Pack", price: 0 }
    ]
  },
  {
    name: "Jeeva Tongue Cleaner",
    category: "Oral Care",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pepsodent</span> Toothpaste',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pepsodent</span> Toothbrush',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sensodyne</span> Toothpaste',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "Rs 20 Pack", price: 20 },
      { size: "Rs 85 Pack", price: 85 },
      { size: "Regular Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sensodyne</span> Toothbrush',
    category: "Oral Care",
    image: "",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },

  // ==================== 21. SKIN CARE, TALC & PERFUMES ====================
  {
    name: '<span class="notranslate" translate="no">BoroPlus</span> Cream',
    category: "Skin Care, Talc & Perfumes",
    image: "",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Lal Powder',
    category: "Skin Care, Talc & Perfumes",
    image: "",
    variants: [
      { size
  }
];

