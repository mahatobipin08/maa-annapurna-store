const STORE_CONFIG = {
  whatsappNumber: "917478145664",
  storeName: "Maa Annapurna Kirana & General Store",
  locationSubtitle: "+91 7478145664"
};

const PRODUCTS = [
  // ==================== 1. ATTA & FLOURS ====================
  {
    name: "Aata (Packed)",
    category: "Atta & Flours",
    image: "images/aata.png",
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
    image: "images/aata-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chakki Fresh Aata",
    category: "Atta & Flours",
    image: "images/chakki-fresh-aata.png",
    variants: [
      { size: "10 Kg", price: 0 }
    ]
  },
  {
    name: "Besan (Matar)",
    category: "Atta & Flours",
    image: "images/besan-matar.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Besan (Loose)",
    category: "Atta & Flours",
    image: "images/besan-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Besan',
    category: "Atta & Flours",
    image: "images/fortune-besan.png",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Ruchi</span> Gehu Chawal',
    category: "Atta & Flours",
    image: "images/ruchi-gehu-chawal.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Maida (Loose)",
    category: "Atta & Flours",
    image: "images/maida-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Sattu',
    category: "Atta & Flours",
    image: "images/rakesh-sattu.png",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Sooji (Packed)",
    category: "Atta & Flours",
    image: "images/sooji.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Sooji (Loose)",
    category: "Atta & Flours",
    image: "images/sooji-loose.png",
    loose: true,
    pricePerKg: 0
  },

  // ==================== 2. RICE, POHA & GRAINS ====================
  {
    name: '<span class="notranslate" translate="no">Apple</span> Parmal Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "images/apple-parmal-rice.png",
    variants: [
      { size: "28 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Apple</span> Parmal Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/apple-parmal-rice-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chiwra (Loose)",
    category: "Rice, Poha & Grains",
    image: "images/chiwra-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Hulas</span> Chiwra',
    category: "Rice, Poha & Grains",
    image: "images/hulas-chiwra.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Daliya",
    category: "Rice, Poha & Grains",
    image: "images/daliya.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 1N</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "images/golden-1n-rice.png",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 2N</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "images/golden-2n-rice.png",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 4N</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "images/golden-4n-rice.png",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Golden 6 No.</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "images/golden-6-no-rice.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Goldiee</span> Sewai',
    category: "Rice, Poha & Grains",
    image: "images/goldiee-sewai.png",
    variants: [
      { size: "Rs 10 Pouch", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">India Gate</span> Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "images/indiagate-basmati.png",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Jow",
    category: "Rice, Poha & Grains",
    image: "images/jow.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kalash</span> Parmal Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "images/kalash-parmal.png",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kalash</span> Parmal Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/kalash-parmal-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kashmiri Keshar Rice",
    category: "Rice, Poha & Grains",
    image: "images/kashmiri-keshar-rice.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Kasturi Kesar Rice",
    category: "Rice, Poha & Grains",
    image: "images/kasturi-kesar.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Kaynat Katarni Rice",
    category: "Rice, Poha & Grains",
    image: "images/kaynat-katarni.png",
    variants: [
      { size: "Standard Bag", price: 0 }
    ]
  },
  {
    name: "Lajawab Mansuri Rice",
    category: "Rice, Poha & Grains",
    image: "images/lajawab-mansuri.png",
    variants: [
      { size: "23 Kg", price: 0 }
    ]
  },
  {
    name: "Lakho Rice (Bag)",
    category: "Rice, Poha & Grains",
    image: "images/lakho.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Lakho Rice (Loose)",
    category: "Rice, Poha & Grains",
    image: "images/lakho-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lal Bazaar Rice",
    category: "Rice, Poha & Grains",
    image: "images/lal-bazaar.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Mahavat Rice (Loose)",
    category: "Rice, Poha & Grains",
    image: "images/mahavat-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mahavat Tejas Rice",
    category: "Rice, Poha & Grains",
    image: "images/mahavat-tejas.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: "Murmura",
    category: "Rice, Poha & Grains",
    image: "images/murmura.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Ramdana",
    category: "Rice, Poha & Grains",
    image: "images/ramdana.png",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "300 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Ripuraj</span> Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "images/ripuraj.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Ripuraj</span> Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/ripuraj-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Sabudana (Chak)",
    category: "Rice, Poha & Grains",
    image: "images/sabudana.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sathi Chawal",
    category: "Rice, Poha & Grains",
    image: "images/sathi-chawal.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sewai",
    category: "Rice, Poha & Grains",
    image: "images/sewai.png",
    variants: [
      { size: "Rs 10 Pouch", price: 10 },
      { size: "Roasted Rs 10 Pouch", price: 10 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Super Gold</span> Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "images/super-gold-rice.png",
    variants: [
      { size: "23 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Super Gold</span> Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/super-gold-rice-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Teena Chawal",
    category: "Rice, Poha & Grains",
    image: "images/teena-chawal.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">White Tiger</span> Rice',
    category: "Rice, Poha & Grains",
    image: "images/white-tiger-rice.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yarana 1N</span> Rice',
    category: "Rice, Poha & Grains",
    image: "images/yarana-1n.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yarana New</span> Rice',
    category: "Rice, Poha & Grains",
    image: "images/yarana-new.png",
    variants: [
      { size: "26 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yarana</span> Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/yarana-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Yes 6N</span> Basmati Rice (Bag)',
    category: "Rice, Poha & Grains",
    image: "images/yes-6n-rice.png",
    variants: [
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Yes 6N</span> Basmati Rice (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/yes-6n-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Zeeba</span> Mini Mogra Basmati (Bag)',
    category: "Rice, Poha & Grains",
    image: "images/zeeba-mini-mogra.png",
    variants: [
      { size: "5 Kg", price: 0 },
      { size: "30 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Zeeba</span> Mini Mogra Basmati (Loose)',
    category: "Rice, Poha & Grains",
    image: "images/zeeba-mini-mogra-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Zeeba</span> Rozana Basmati Rice',
    category: "Rice, Poha & Grains",
    image: "images/zeeba-rozana-basmati.png",
    variants: [
      { size: "1 Kg", price: 0 },
      { size: "5 Kg", price: 0 }
    ]
  },

  // ==================== 3. PULSES, LENTILS & BEANS ====================
  {
    name: "Adauri",
    category: "Pulses, Lentils & Beans",
    image: "images/adauri.png",
    variants: [
      { size: "Regular", price: 0 },
      { size: "Urad Daal", price: 0 }
    ]
  },
  {
    name: "Bakla Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/bakla-daal.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chana Whole (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/chana.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chana Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/chana-daal.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Hara Matar (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/hara-matar.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kabuli Chana (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/kabuli-chana.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lal Masur Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/lal-masur-daal.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Masur Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/masur-daal.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Matar (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/matar.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Moong Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/moong-daal.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Rahar Daal (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/rahar-daal.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Soyabean (Packed)",
    category: "Pulses, Lentils & Beans",
    image: "images/soyabean.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Soyabean (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/soyabean-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Urad Daal With Skin (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/urad-daal-skin.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Urad Daal Without Skin (Loose)",
    category: "Pulses, Lentils & Beans",
    image: "images/urad-daal-dhuli.png",
    loose: true,
    pricePerKg: 0
  },

  // ==================== 4. REFINED & SOYABEAN OILS ====================
  {
    name: '<span class="notranslate" translate="no">Amrit</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "images/amrit-refine.png",
    variants: [
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Best Choice</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "images/best-choice.png",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "1 Litre", price: 0 },
      { size: "15 Kg Tin", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "images/fortune-refine.png",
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
    image: "images/fortune-soyabean.png",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kalika</span> Refined Oil (Local)',
    category: "Refined & Soyabean Oils",
    image: "images/kalika-refine.png",
    variants: [
      { size: "16 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kolhu</span> Refined Oil',
    category: "Refined & Soyabean Oils",
    image: "images/kolhu-refine.png",
    variants: [
      { size: "5 Litre Jar", price: 0 }
    ]
  },

  // ==================== 5. MUSTARD & OTHER EDIBLE OILS ====================
  {
    name: "Amla Sarso Oil",
    category: "Mustard & Other Edible Oils",
    image: "images/amla-sarso.png",
    variants: [
      { size: "200 ml", price: 0 },
      { size: "500 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dhara</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "images/dhara-mustard.png",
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
    image: "images/emami-mustard.png",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fortune</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "images/fortune-mustard.png",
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
    image: "images/kolhu-mustard.png",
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
    image: "images/rani-mustard.png",
    variants: [
      { size: "15 Kg", price: 0 }
    ]
  },
  {
    name: "Sarso Kolhu Oil (Packed)",
    category: "Mustard & Other Edible Oils",
    image: "images/sarso-kolhu.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sarso Kolhu Oil (Loose)",
    category: "Mustard & Other Edible Oils",
    image: "images/sarso-kolhu-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Super Kolhu</span> Mustard Oil',
    category: "Mustard & Other Edible Oils",
    image: "images/super-kolhu.png",
    variants: [
      { size: "15 Kg Tin", price: 0 }
    ]
  },
  {
    name: "Teel Oil",
    category: "Mustard & Other Edible Oils",
    image: "images/teel-oil.png",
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
    image: "images/ghee.png",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Pooja Ghee",
    category: "Ghee",
    image: "images/pooja-ghee.png",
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
    image: "images/blg-meat-masala.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Chat Masala",
    category: "Masala Powders",
    image: "images/chat-masala.png",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Chola Masala",
    category: "Masala Powders",
    image: "images/chola-masala.png",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Dhaniya Powder",
    category: "Masala Powders",
    image: "images/dhaniya-powder.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Fish Masala",
    category: "Masala Powders",
    image: "images/fish-masala.png",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Garam Masala",
    category: "Masala Powders",
    image: "images/garam-masala.png",
    variants: [
      { size: "Rs 25 Pack", price: 25 },
      { size: "Mix 100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Goldiee</span> Masala',
    category: "Masala Powders",
    image: "images/goldiee-masala.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Jaljeera",
    category: "Masala Powders",
    image: "images/jaljeera.png",
    variants: [
      { size: "Small Pouch", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: "Jeera Powder",
    category: "Masala Powders",
    image: "images/jeera-powder.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kashmiri Chilli Powder",
    category: "Masala Powders",
    image: "images/kashmiri-chilli-powder.png",
    variants: [
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: "Marich Powder",
    category: "Masala Powders",
    image: "images/marich-powder.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Panchforan",
    category: "Masala Powders",
    image: "images/panchforan.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Paneer Masala",
    category: "Masala Powders",
    image: "images/paneer-masala.png",
    variants: [
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Chicken Masala',
    category: "Masala Powders",
    image: "images/rakesh-chicken-masala.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Garam Masala',
    category: "Masala Powders",
    image: "images/rakesh-garam-masala.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Haldi Powder (Pouch)',
    category: "Masala Powders",
    image: "images/rakesh-haldi-pouch.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Haldi Powder (Loose)',
    category: "Masala Powders",
    image: "images/rakesh-haldi-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Kitchen Masala',
    category: "Masala Powders",
    image: "images/rakesh-kitchen-masala.png",
    variants: [
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Meat Masala',
    category: "Masala Powders",
    image: "images/rakesh-meat-masala.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "50 gm", price: 0 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Mirch Powder (Pouch)',
    category: "Masala Powders",
    image: "images/rakesh-mirch-pouch.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Mirch Powder (Loose)',
    category: "Masala Powders",
    image: "images/rakesh-mirch-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Sabji Masala',
    category: "Masala Powders",
    image: "images/rakesh-sabji-masala.png",
    variants: [
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Samrat</span> Mirch Powder',
    category: "Masala Powders",
    image: "images/samrat-mirch-powder.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Trissan</span> Mix Masala',
    category: "Masala Powders",
    image: "images/trissan-mix-masala.png",
    variants: [
      { size: "25 gm (Rs 10)", price: 10 },
      { size: "50 gm (Rs 20)", price: 20 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">VRD</span> Dhaniya Powder (Loose)',
    category: "Masala Powders",
    image: "images/vrd-dhaniya-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: '<span class="notranslate" translate="no">VRD</span> Haldi Powder (Loose)',
    category: "Masala Powders",
    image: "images/vrd-haldi-loose.png",
    loose: true,
    pricePerKg: 0
  },

  // ==================== 8. WHOLE SPICES & HERBS ====================
  {
    name: "Ajwain (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/ajwain-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Bada Elaichi",
    category: "Whole Spices & Herbs",
    image: "images/bada-elaichi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Chakra Phool",
    category: "Whole Spices & Herbs",
    image: "images/chakra-phool.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Daalchini",
    category: "Whole Spices & Herbs",
    image: "images/daalchini.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Elaichi (Pouch)",
    category: "Whole Spices & Herbs",
    image: "images/elaichi-pouch.png",
    variants: [
      { size: "Small Pouch", price: 0 },
      { size: "VRD Rs 10", price: 10 }
    ]
  },
  {
    name: "Elaichi (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/elaichi-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Hing",
    category: "Whole Spices & Herbs",
    image: "images/hing.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "25 gm", price: 0 },
      { size: "50 gm", price: 0 }
    ]
  },
  {
    name: "Jaifar",
    category: "Whole Spices & Herbs",
    image: "images/jaifar.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Jawitri",
    category: "Whole Spices & Herbs",
    image: "images/jawitri.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kabab Chini",
    category: "Whole Spices & Herbs",
    image: "images/kabab-chini.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kashmiri Keshar (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/kashmiri-keshar-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kasuri Methi",
    category: "Whole Spices & Herbs",
    image: "images/kasuri-methi.png",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: "Khada Dhaniya (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/khada-dhaniya-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Khada Garam Masala",
    category: "Whole Spices & Herbs",
    image: "images/khada-garam-masala.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Rs 10 Pouch", price: 10 }
    ]
  },
  {
    name: "Khada Haldi",
    category: "Whole Spices & Herbs",
    image: "images/khada-haldi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Khada Jeera (Packet)",
    category: "Whole Spices & Herbs",
    image: "images/khada-jeera.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Khada Jeera (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/khada-jeera-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Khada Marich",
    category: "Whole Spices & Herbs",
    image: "images/khada-marich.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Lowng (Pouch)",
    category: "Whole Spices & Herbs",
    image: "images/lowng-pouch.png",
    variants: [
      { size: "Small Pouch", price: 0 },
      { size: "VRD Rs 10", price: 10 }
    ]
  },
  {
    name: "Lowng (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/lowng-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mangrail (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/mangrail-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Methi",
    category: "Whole Spices & Herbs",
    image: "images/methi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Nawabi Zeera",
    category: "Whole Spices & Herbs",
    image: "images/nawabi-zeera.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Patthar Phool",
    category: "Whole Spices & Herbs",
    image: "images/patthar-phool.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Sahjeera",
    category: "Whole Spices & Herbs",
    image: "images/sahjeera.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Saunf",
    category: "Whole Spices & Herbs",
    image: "images/saunf.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Teel Whole (Loose)",
    category: "Whole Spices & Herbs",
    image: "images/teel-whole-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Tej Patta",
    category: "Whole Spices & Herbs",
    image: "images/tej-patta.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Teja Marcha",
    category: "Whole Spices & Herbs",
    image: "images/teja-marcha.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 9. SALT, SUGAR & SWEETENERS ====================
  {
    name: '<span class="notranslate" translate="no">Captain</span> Salt',
    category: "Salt, Sugar & Sweeteners",
    image: "images/captain-salt.png",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Tata</span> Salt',
    category: "Salt, Sugar & Sweeteners",
    image: "images/tata-salt.png",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Herbal Salt",
    category: "Salt, Sugar & Sweeteners",
    image: "images/herbal-salt.png",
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
    image: "images/kala-namak-pouch.png",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: "Kala Namak (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "images/kala-namak-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Sendha Namak (Pouch)",
    category: "Salt, Sugar & Sweeteners",
    image: "images/sendha-namak-pouch.png",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: "Sendha Namak (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "images/sendha-namak-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chini / Sugar (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "images/chini.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Meetha / Gud (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "images/meetha-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mishri (Loose)",
    category: "Salt, Sugar & Sweeteners",
    image: "images/mishri-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Mishridana",
    category: "Salt, Sugar & Sweeteners",
    image: "images/mishridana.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Taal Mishri",
    category: "Salt, Sugar & Sweeteners",
    image: "images/taal-mishri.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Tata</span> Meetha Soda',
    category: "Salt, Sugar & Sweeteners",
    image: "images/tata-meetha-soda.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 10. SAUCES, PICKLES & COOKING AIDS ====================
  {
    name: "Ajinomoto",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/ajini-moto.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Bel Murabba",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/bel-murabba.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Seb Murabba",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/seb-murabba.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Chilli Sauce",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/chilli-sauce.png",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nilon\'s</span> Chilli Sauce',
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/nilons-chilli-sauce.png",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: "Soya Sauce",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/soya-sauce.png",
    variants: [
      { size: "700 gm", price: 0 }
    ]
  },
  {
    name: "Tomato Sauce",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/tomato-sauce.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Vinegar",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/vinegar.png",
    variants: [
      { size: "630 ml", price: 0 }
    ]
  },
  {
    name: "Elaichi Essence",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/elaichi-essence.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Kewra Essence",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/kewra-essence.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Mirch Aachar",
    category: "Sauces, Pickles & Cooking Aids",
    image: "images/mirch-aachar.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 11. BISCUITS, RUSKS & CAKES ====================
  {
    name: '<span class="notranslate" translate="no">2 in 1</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/2-in-1-biscuit.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Britannia Toastea</span> Rusk',
    category: "Biscuits, Rusks & Cakes",
    image: "images/britannia-toastea-rusk.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Elaichi Rusk",
    category: "Biscuits, Rusks & Cakes",
    image: "images/elaichi-rusk.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Butter Biscuit",
    category: "Biscuits, Rusks & Cakes",
    image: "images/butter-biscuit.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: "Cake",
    category: "Biscuits, Rusks & Cakes",
    image: "images/cake.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Choco Pie</span>',
    category: "Biscuits, Rusks & Cakes",
    image: "images/chocopie.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Cookies",
    category: "Biscuits, Rusks & Cakes",
    image: "images/cookies.png",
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
    image: "images/cook-easy-katarni-cookies.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dark Fantasy</span>',
    category: "Biscuits, Rusks & Cakes",
    image: "images/dark-fantasy.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Doodh Biscuit",
    category: "Biscuits, Rusks & Cakes",
    image: "images/doodh-biscuit.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dream Lite</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/dream-biscuit.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Good Day</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/good-day-biscuit.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Horlicks</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/horlicks-biscuit.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Krackjack</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/krack-jack.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Linc 50-50</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/link-50-50.png",
    variants: [
      { size: "Black", price: 0 },
      { size: "Blue", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Marie Gold</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/marie-gold.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Parle-G</span> Biscuit',
    category: "Biscuits, Rusks & Cakes",
    image: "images/parle-g.png",
    variants: [
      { size: "Rs 3 Pack", price: 3 },
      { size: "Rs 5 Pack", price: 5 }
    ]
  },

  // ==================== 12. CHOCOLATES, CANDIES & MOUTH FRESHENERS ====================
  {
    name: 'Cadbury <span class="notranslate" translate="no">5 Star</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/5star.png",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">7 Star</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/7-star.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Butter Scotch",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/butter-scotch.png",
    variants: [
      { size: "Rs 30 Pack", price: 30 }
    ]
  },
  {
    name: 'Cadbury <span class="notranslate" translate="no">Celebrations</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/celebration.png",
    variants: [
      { size: "Rs 50 Box", price: 50 },
      { size: "Rs 110 Box", price: 110 },
      { size: "Rs 160 Box", price: 160 }
    ]
  },
  {
    name: "Toffee / Chocolate",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/chocolate.png",
    variants: [
      { size: "Rs 1 Piece", price: 1 }
    ]
  },
  {
    name: "Chocolate Powder",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/chocolate-powder.png",
    variants: [
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: 'Cadbury <span class="notranslate" translate="no">Dairy Milk</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/dairymilk.png",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 },
      { size: "Rs 20 Bar", price: 20 }
    ]
  },
  {
    name: 'Cadbury <span class="notranslate" translate="no">Gems</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/cadbury-gems.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 }
    ]
  },
  {
    name: "Gold Chocolate",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/gold-chocolate.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">IndieMint</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/indiemint.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Kaju Kishmish Mix",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/kaju-kishmish-mix.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">KitKat</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/kitkat.png",
    variants: [
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lahori</span> Jeera',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/lahori-jeera.png",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: "Masti Zeera",
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/masti-zeera.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Munch</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/munch.png",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pass Pass</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/pass-pass.png",
    variants: [
      { size: "Rs 1 Pouch", price: 1 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Silver Pearls</span>',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/silver-pearls.png",
    variants: [
      { size: "Rs 1 Pouch", price: 1 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vicks</span> Tablet',
    category: "Chocolates, Candies & Mouth Fresheners",
    image: "images/vicks-tablet.png",
    variants: [
      { size: "Rs 2 Piece", price: 2 }
    ]
  },

  // ==================== 13. NAMKEEN, CHIPS, PAPAD & NOODLES ====================
  {
    name: "Bhindi Chips",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/bhindi-chips.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Bhujia',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/bikaji-bhujia.png",
    variants: [
      { size: "400 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Kuch Kuch',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/bikaji-kuch-kuch.png",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "400 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Moong Daal',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/bikaji-moong-daal.png",
    variants: [
      { size: "400 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Papad',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/bikaji-papad.png",
    variants: [
      { size: "250 gm", price: 0 },
      { size: "400 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bikaji</span> Soanpapdi',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/bikaji-soanpapdi.png",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "450 gm", price: 0 }
    ]
  },
  {
    name: "Chanachur / Mixture",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/chanachur-mixture.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: "Golgappa",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/golgappa.png",
    variants: [
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Kurkura",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/kurkura.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lijjat</span> Papad',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/lizzat-papad.png",
    variants: [
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: "Local Papad (Shyam, Cherry, Chaman)",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/local-papad.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Machli Chips",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/machli-chips.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Maggi</span> Noodles',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/maggie.png",
    variants: [
      { size: "Rs 7 Pack", price: 7 }
    ]
  },
  {
    name: 'Makhana (<span class="notranslate" translate="no">Maharaj Ji</span>)',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/makhana.png",
    variants: [
      { size: "250 gm", price: 0 }
    ]
  },
  {
    name: "Noodles",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/noodles.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Pani Puri Kit",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/pani-puri-kit.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Pasta (Packed)",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/pasta.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Pasta (Loose)",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/pasta-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Phophi Chips",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/phophi-chips.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Players</span>',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/players.png",
    variants: [
      { size: "Rs 15 Pack", price: 15 }
    ]
  },
  {
    name: "Popcorn",
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/popcorn.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Snakker</span>',
    category: "Namkeen, Chips, Papad & Noodles",
    image: "images/snakker.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 14. DRY FRUITS, NUTS & COCONUT ====================
  {
    name: "Badam (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/badam-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Chilka Nariyal",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/chilka-nariyal.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Khopda Nariyal",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/khopda-nariyal.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Chohra (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/chohra-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Gadi Chohra Mix",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/gadi-chohra-mix.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kaju (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/kaju-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kaju (Packed)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/kaju-packed.png",
    variants: [
      { size: "250 gm", price: 0 },
      { size: "Nutkhat 250 gm", price: 0 },
      { size: "Rimjhim Pack", price: 0 }
    ]
  },
  {
    name: "Kheera Beej / Magaj",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/kheera-beej.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kishmish (Loose)",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/kishmish-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Kismis Pack",
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/kismis-pack.png",
    variants: [
      { size: "250 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Arabian Dates',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-arabian-dates.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Kalmi Dates',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-kalmi-dates.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Australian Almond',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-australian-almond.png",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> California Almond',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-california-almond.png",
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
    image: "images/nutraj-irani-pista.png",
    variants: [
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Kaju',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-kaju.png",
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
    image: "images/nutraj-kishmish.png",
    variants: [
      { size: "15 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Panchmeva',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-panchmeva.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nutraj</span> Walnut',
    category: "Dry Fruits, Nuts & Coconut",
    image: "images/nutraj-walnut.png",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },

  // ==================== 15. COLD DRINKS, JUICES & PACKAGED WATER ====================
  {
    name: '<span class="notranslate" translate="no">Appy Fizz</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/appy-fizz.png",
    variants: [
      { size: "Rs 10 Bottle", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Aquafina</span> Water Bottle',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/aquafina.png",
    variants: [
      { size: "500 ml", price: 0 },
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bisleri</span> Water Bottle',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/bisleri.png",
    variants: [
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sudha</span> Water Bottle',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/sudha-water.png",
    variants: [
      { size: "1 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Campa</span> Energy Drink',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/campa-energy-drink.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Can", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Cipla ORSL</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/cipla-orsl.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">ORSL</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/orsl.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Lassi",
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/lassi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Maaza</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/maaza.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "600 ml", price: 0 },
      { size: "2 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Mountain Dew</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/mountain-dew.png",
    variants: [
      { size: "Glass Bottle", price: 0 },
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nimbooz</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/nimbooz.png",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Predator</span> Energy Drink',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/predator.png",
    variants: [
      { size: "Can", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Red Bull</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/redbull.png",
    variants: [
      { size: "Can", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rooh Afza</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/roohafza.png",
    variants: [
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sprite</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/sprite.png",
    variants: [
      { size: "250 ml", price: 0 },
      { size: "750 ml", price: 0 },
      { size: "2 Litre", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sting</span> Energy Drink',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/sting.png",
    variants: [
      { size: "Glass Bottle", price: 0 },
      { size: "Standard Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Thums Up</span>',
    category: "Cold Drinks, Juices & Packaged Water",
    image: "images/thums-up.png",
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
    image: "images/amulspray.png",
    variants: [
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sagar</span> Doodh Powder',
    category: "Tea, Coffee & Health Drinks",
    image: "images/sagar-dhoodh-powder.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Milk Shakti",
    category: "Tea, Coffee & Health Drinks",
    image: "images/milk-shakti.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Bournvita</span>',
    category: "Tea, Coffee & Health Drinks",
    image: "images/bournvita.png",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Chyawanprash',
    category: "Tea, Coffee & Health Drinks",
    image: "images/dabur-chyawanprash.png",
    variants: [
      { size: "900 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Glucon-D</span>',
    category: "Tea, Coffee & Health Drinks",
    image: "images/glucon-d.png",
    variants: [
      { size: "250 gm", price: 0 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Horlicks</span>',
    category: "Tea, Coffee & Health Drinks",
    image: "images/horlicks.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nescafe</span> Coffee Powder',
    category: "Tea, Coffee & Health Drinks",
    image: "images/nescafe.png",
    variants: [
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Taaza</span> Chaipatti',
    category: "Tea, Coffee & Health Drinks",
    image: "images/taaza-chaipatti.png",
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
    image: "images/aalu.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Pyaaz (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "images/pyaaz.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lahsun (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "images/lahsun.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Gedar (Loose)",
    category: "Vegetables, Fruits & Eggs",
    image: "images/gedar.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Egg",
    category: "Vegetables, Fruits & Eggs",
    image: "images/egg.png",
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
    image: "images/dettol-soap.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Big Pack", price: 0 },
      { size: "Cool Soap", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dettol</span> Handwash',
    category: "Bath Soaps & Handwash",
    image: "images/dettol-handwash.png",
    variants: [
      { size: "Liquid Pack", price: 0 },
      { size: "Powder Pouch", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dove</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "images/dove-soap.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lifebuoy</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "images/lifebuoy.png",
    variants: [
      { size: "Single", price: 0 },
      { size: "3+1 Combo Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Lux</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "images/lux.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "International", price: 0 },
      { size: "3+1 Combo Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nycil</span>',
    category: "Bath Soaps & Handwash",
    image: "images/nycil.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pears</span> Soap',
    category: "Bath Soaps & Handwash",
    image: "images/pears.png",
    variants: [
      { size: "Rs 20 Pack", price: 20 },
      { size: "Rs 52 Pack", price: 52 }
    ]
  },

  // ==================== 19. HAIR OILS, SHAMPOOS & HAIR COLOR ====================
  {
    name: "Amla Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/amla-oil.png",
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
    image: "images/bajaj-almond.png",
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
    image: "images/clinic-plus.png",
    variants: [
      { size: "Rs 1 Pouch", price: 1 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Coco Shree</span> Coconut Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/coco-shree.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Lal Tel',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/dabur-lal-tel.png",
    variants: [
      { size: "50 ml", price: 0 },
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dove</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/dove-shampoo.png",
    variants: [
      { size: "Rs 2 Pouch", price: 2 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Godrej</span> Hair Color',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/godrej-hair-color.png",
    variants: [
      { size: "Shampoo Hair Color", price: 0 },
      { size: "Rich Creme", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Head & Shoulders</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/head-shoulders.png",
    variants: [
      { size: "Pouch", price: 0 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Heemgange Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/heemgange.png",
    variants: [
      { size: "Rs 1 Pouch", price: 1 },
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: "Jasmine Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/jasmine-oil.png",
    variants: [
      { size: "100 gm", price: 0 },
      { size: "200 gm", price: 0 }
    ]
  },
  {
    name: "Jhatpat Mehendi",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/jhatpat-mehendi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kaveri Mehendi",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/kaveri-mehendi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nisha</span> Mehendi',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/nisha-mehendi.png",
    variants: [
      { size: "Black", price: 0 },
      { size: "Brown", price: 0 }
    ]
  },
  {
    name: "Navratan Hair Oil",
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/navratan-oil.png",
    variants: [
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 },
      { size: "500 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nihar</span> Hair Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/nihar-oil.png",
    variants: [
      { size: "200 gm", price: 0 },
      { size: "500 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Parachute</span> Coconut Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/parachute.png",
    variants: [
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sunsilk</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/sunsilk.png",
    variants: [
      { size: "Rs 1 Pouch", price: 1 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">TRESemme</span> Shampoo',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/tresemme.png",
    variants: [
      { size: "Rs 2 Pouch", price: 2 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vasmol</span> Hair Oil',
    category: "Hair Oils, Shampoos & Hair Color",
    image: "images/vasmol.png",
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
    image: "images/ajay-toothbrush.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Baby Toothbrush",
    category: "Oral Care",
    image: "images/baby-toothbrush.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Oxy Fresh</span> Toothbrush',
    category: "Oral Care",
    image: "images/oxy-fresh-brush.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Oral-B</span> Toothbrush',
    category: "Oral Care",
    image: "images/oral-b-brush.png",
    variants: [
      { size: "Rs 18 Brush", price: 18 },
      { size: "Rs 30 Brush", price: 30 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Colgate</span> Toothpaste',
    category: "Oral Care",
    image: "images/colgate.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Rs 20 Pack", price: 20 },
      { size: "Large Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Lal Toothpaste',
    category: "Oral Care",
    image: "images/dabur-lal-paste.png",
    variants: [
      { size: "Rs 20 Pack", price: 20 },
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Dant Kanti Toothpaste",
    category: "Oral Care",
    image: "images/dant-kanti.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "Rs 20 Pack", price: 20 },
      { size: "Large Pack", price: 0 }
    ]
  },
  {
    name: "Jeeva Tongue Cleaner",
    category: "Oral Care",
    image: "images/jeeva-cleaner.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pepsodent</span> Toothpaste',
    category: "Oral Care",
    image: "images/pepsodent-paste.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pepsodent</span> Toothbrush',
    category: "Oral Care",
    image: "images/pepsodent-brush.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sensodyne</span> Toothpaste',
    category: "Oral Care",
    image: "images/sensodyne-paste.png",
    variants: [
      { size: "Rs 20 Pack", price: 20 },
      { size: "Rs 85 Pack", price: 85 },
      { size: "Regular Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sensodyne</span> Toothbrush',
    category: "Oral Care",
    image: "images/sensodyne-brush.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },

  // ==================== 21. SKIN CARE, TALC & PERFUMES ====================
  {
    name: '<span class="notranslate" translate="no">BoroPlus</span> Cream',
    category: "Skin Care, Talc & Perfumes",
    image: "images/boroplus.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dabur</span> Lal Powder',
    category: "Skin Care, Talc & Perfumes",
    image: "images/daburlal-powder.png",
    variants: [
      { size: "Regular", price: 0 },
      { size: "Big", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Dermi Cool</span> Powder',
    category: "Skin Care, Talc & Perfumes",
    image: "images/dermi-cool.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fair & Handsome</span> Facewash',
    category: "Skin Care, Talc & Perfumes",
    image: "images/fair-handsome.png",
    variants: [
      { size: "Big", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fair & Lovely</span> Cream',
    category: "Skin Care, Talc & Perfumes",
    image: "images/fair-lovely.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "25 gm", price: 0 },
      { size: "50 gm", price: 0 },
      { size: "80 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Garnier</span> Facewash',
    category: "Skin Care, Talc & Perfumes",
    image: "images/garnier-facewash.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Big", price: 0 }
    ]
  },
  {
    name: "Gulab Jal",
    category: "Skin Care, Talc & Perfumes",
    image: "images/gulab-jal.png",
    variants: [
      { size: "100 ml", price: 0 },
      { size: "200 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Himalaya</span> Facewash',
    category: "Skin Care, Talc & Perfumes",
    image: "images/himalaya-facewash.png",
    variants: [
      { size: "50 ml", price: 0 },
      { size: "100 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">KamaSutra</span> Perfume / Deo',
    category: "Skin Care, Talc & Perfumes",
    image: "images/kama-sutra.png",
    variants: [
      { size: "Spark Pocket Perfume", price: 0 },
      { size: "Travel Pack", price: 0 },
      { size: "Rs 99 Pack", price: 99 },
      { size: "Sparx 120 ml", price: 0 },
      { size: "Sparx 150 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Magix</span> Cream (Orange)',
    category: "Skin Care, Talc & Perfumes",
    image: "images/magix-cream.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Navratan Talc Powder",
    category: "Skin Care, Talc & Perfumes",
    image: "images/navratan-powder.png",
    variants: [
      { size: "Rs 1 Pouch", price: 1 },
      { size: "Rs 10 Pack", price: 10 },
      { size: "100 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nivea</span> Cocoa Body Lotion',
    category: "Skin Care, Talc & Perfumes",
    image: "images/nivea-lotion.png",
    variants: [
      { size: "400 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Parachute</span> Body Lotion',
    category: "Skin Care, Talc & Perfumes",
    image: "images/parachute-lotion.png",
    variants: [
      { size: "400 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Park Avenue</span> Perfume',
    category: "Skin Care, Talc & Perfumes",
    image: "images/park-avenue.png",
    variants: [
      { size: "Pocket Perfume", price: 0 },
      { size: "150 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Pond\'s</span> Cream',
    category: "Skin Care, Talc & Perfumes",
    image: "images/ponds-cream.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Rs 10 Pack", price: 10 },
      { size: "Winter Cream", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vaseline</span>',
    category: "Skin Care, Talc & Perfumes",
    image: "images/vaseline.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Cocoa Body Lotion 400 ml", price: 0 },
      { size: "Deep Moisturising Lotion 400 ml", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vicco Turmeric</span> Cream',
    category: "Skin Care, Talc & Perfumes",
    image: "images/vicco-turmeric.png",
    variants: [
      { size: "Regular", price: 0 },
      { size: "Big", price: 0 }
    ]
  },

  // ==================== 22. SHAVING & GROOMING ====================
  {
    name: '<span class="notranslate" translate="no">Gillette</span> Blade',
    category: "Shaving & Grooming",
    image: "images/gillette-blade.png",
    variants: [
      { size: "Regular", price: 0 },
      { size: "365 Blade", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Gillette</span> Razor',
    category: "Shaving & Grooming",
    image: "images/gillette-razor.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">RK</span> Blade',
    category: "Shaving & Grooming",
    image: "images/rk-blade.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 23. BABY CARE & SANITARY PADS ====================
  {
    name: "Doodh Pilai Bottle",
    category: "Baby Care & Sanitary Pads",
    image: "images/dhoodh-pilai.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Baby Feeding Nipple",
    category: "Baby Care & Sanitary Pads",
    image: "images/nipple.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Baby Diaper",
    category: "Baby Care & Sanitary Pads",
    image: "images/diaper.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Medium", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sofy</span> XL Sanitary Pads',
    category: "Baby Care & Sanitary Pads",
    image: "images/sofy-xl.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Stayfree</span> XL Sanitary Pads',
    category: "Baby Care & Sanitary Pads",
    image: "images/stayfree-xl.png",
    variants: [
      { size: "Pack of 40", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Wizfree</span> Sanitary Pads',
    category: "Baby Care & Sanitary Pads",
    image: "images/wizfree.png",
    variants: [
      { size: "Rs 30 Pack", price: 30 },
      { size: "Rs 65 Pack", price: 65 }
    ]
  },

  // ==================== 24. OTC MEDICINES & OINTMENTS ====================
  {
    name: '<span class="notranslate" translate="no">Betnovate-C</span> Cream',
    category: "OTC Medicines & Ointments",
    image: "images/betnovate-c.png",
    variants: [
      { size: "Tube", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Betnovate-GM</span> Cream',
    category: "OTC Medicines & Ointments",
    image: "images/betnovate-gm.png",
    variants: [
      { size: "Tube", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Betnovate-N</span> Cream',
    category: "OTC Medicines & Ointments",
    image: "images/betnovate-n.png",
    variants: [
      { size: "Tube", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Clop-G</span> Cream',
    category: "OTC Medicines & Ointments",
    image: "images/clop-g.png",
    variants: [
      { size: "Tube", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Eno</span> Fruit Salt',
    category: "OTC Medicines & Ointments",
    image: "images/eno.png",
    variants: [
      { size: "Sachet", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Handyplast</span> Bandage',
    category: "OTC Medicines & Ointments",
    image: "images/handiplast.png",
    variants: [
      { size: "Strip", price: 0 }
    ]
  },

  // ==================== 25. DETERGENTS & DISHWASH ====================
  {
    name: '<span class="notranslate" translate="no">Ezee</span> Liquid Detergent',
    category: "Detergents & Dishwash",
    image: "images/ezee.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 },
      { size: "Rs 10 Pouch", price: 10 },
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Ghadi Detergent Powder",
    category: "Detergents & Dishwash",
    image: "images/ghadi-powder.png",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 },
      { size: "3 Kg", price: 0 },
      { size: "5 Kg", price: 0 }
    ]
  },
  {
    name: "Ghadi Detergent Soap Bar",
    category: "Detergents & Dishwash",
    image: "images/ghadi-soap.png",
    variants: [
      { size: "1 Bar", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">K.D</span> Dishwasher',
    category: "Detergents & Dishwash",
    image: "images/kd-dishwasher.png",
    variants: [
      { size: "900 gm", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Neel',
    category: "Detergents & Dishwash",
    image: "images/rakesh-neel.png",
    variants: [
      { size: "10 ml Pouch", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rin Ala</span> Fabric Whitener',
    category: "Detergents & Dishwash",
    image: "images/rin-ala.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rin</span> Soap Bar',
    category: "Detergents & Dishwash",
    image: "images/rin-soap.png",
    variants: [
      { size: "Rs 5 Bar", price: 5 },
      { size: "Rs 10 Bar", price: 10 }
    ]
  },
  {
    name: "Safed Surf",
    category: "Detergents & Dishwash",
    image: "images/safed-surf.png",
    variants: [
      { size: "Rs 10 Pack", price: 10 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: "Scrubber",
    category: "Detergents & Dishwash",
    image: "images/scrubber.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Surf Excel</span> Detergent Powder',
    category: "Detergents & Dishwash",
    image: "images/surf-excel.png",
    variants: [
      { size: "Rs 10 Pouch", price: 10 },
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Surf Excel</span> Soap Bar',
    category: "Detergents & Dishwash",
    image: "images/surf-excel-soap.png",
    variants: [
      { size: "1 Bar", price: 0 }
    ]
  },
  {
    name: "Ujala Liquid",
    category: "Detergents & Dishwash",
    image: "images/ujala.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Vim</span> Dishwash Bar',
    category: "Detergents & Dishwash",
    image: "images/vim-bar.png",
    variants: [
      { size: "1 Bar", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Active Wheel</span> Detergent Powder',
    category: "Detergents & Dishwash",
    image: "images/wheel.png",
    variants: [
      { size: "500 gm", price: 0 },
      { size: "1 Kg", price: 0 }
    ]
  },

  // ==================== 26. HOME CLEANERS, BROOMS & PEST CONTROL ====================
  {
    name: '<span class="notranslate" translate="no">Dettol</span> Antiseptic Liquid',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/dettol-liquid.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Fitkiri",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/fitkiri.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Good Knight</span> Flash Machine',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/good-knight-flash.png",
    variants: [
      { size: "Machine + Refill", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Good Knight</span> Liquid Refill',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/good-knight-liquid.png",
    variants: [
      { size: "1 Refill", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Harpic</span> Toilet Cleaner',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/harpic.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Big", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Spic</span> Toilet Cleaner',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/spic-cleaner.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Khajur Jhadu",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/khajur-jhadu.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Nariyal Jhadu",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/nariyal-jhadu.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Local Phool Jhadu",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/local-phool-jhadu.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Thakural Phool Jhadu",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/thakural-phool-jhadu.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">King Cobra</span> Coil',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/king-cobra.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Laxmanrekha Chalk",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/laxmanrekha.png",
    variants: [
      { size: "1 Stick", price: 0 }
    ]
  },
  {
    name: "Machis (Matchbox)",
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/machis.png",
    variants: [
      { size: "1 Box", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Maxo</span> Coil / Liquid',
    category: "Home Cleaners, Brooms & Pest Control",
    image: "images/maxo.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },

  // ==================== 27. POOJA SAMAGRI ====================
  {
    name: "Aarta Ka Patta",
    category: "Pooja Samagri",
    image: "images/aarta-ka-patta.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Black Kasturi Agarbatti",
    category: "Pooja Samagri",
    image: "images/black-kasturi-agarbatti.png",
    variants: [
      { size: "Rs 30 Pack", price: 30 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Cycle</span> Naivedya Dhoop',
    category: "Pooja Samagri",
    image: "images/cycle-dhup.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Dhoop Gedi",
    category: "Pooja Samagri",
    image: "images/dhoop-gedi.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Dhoop Mix",
    category: "Pooja Samagri",
    image: "images/dhoop-mix.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Dhoop Patti",
    category: "Pooja Samagri",
    image: "images/dhoop-patti.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Dora Batti",
    category: "Pooja Samagri",
    image: "images/dora-batti.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Rui Batti",
    category: "Pooja Samagri",
    image: "images/rui-batti.png",
    variants: [
      { size: "Rs 5 Pack", price: 5 },
      { size: "Rs 10 Pack", price: 10 }
    ]
  },
  {
    name: "Gadi (Pooja)",
    category: "Pooja Samagri",
    image: "images/gadi-pooja.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Good Knight</span> Agarbatti',
    category: "Pooja Samagri",
    image: "images/good-knight-agarbatti.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Gugul",
    category: "Pooja Samagri",
    image: "images/gugul.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Gulab Agarbatti",
    category: "Pooja Samagri",
    image: "images/gulab-agarbatti.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Hawan Samagri",
    category: "Pooja Samagri",
    image: "images/hawan-samagri.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Jatamasi",
    category: "Pooja Samagri",
    image: "images/jatamasi.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kapoor (Packed)",
    category: "Pooja Samagri",
    image: "images/kapoor-pack.png",
    variants: [
      { size: "Rs 10 Box", price: 10 },
      { size: "Regular Pack", price: 0 }
    ]
  },
  {
    name: "Kapoor (Loose)",
    category: "Pooja Samagri",
    image: "images/kapoor-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Lohban",
    category: "Pooja Samagri",
    image: "images/lohban.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Madh / Honey (Pooja)",
    category: "Pooja Samagri",
    image: "images/madh-pooja.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  },
  {
    name: "Marigold Agarbatti",
    category: "Pooja Samagri",
    image: "images/marigold-agarbatti.png",
    variants: [
      { size: "Big Size", price: 0 }
    ]
  },
  {
    name: "Mombatti (Candles)",
    category: "Pooja Samagri",
    image: "images/mombatti.png",
    variants: [
      { size: "Rs 15 Pack", price: 15 },
      { size: "Rs 25 Pack", price: 25 },
      { size: "Rs 50 Pack", price: 50 }
    ]
  },
  {
    name: "Peela Chandan",
    category: "Pooja Samagri",
    image: "images/peela-chandan.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Pooja Samagri Mix",
    category: "Pooja Samagri",
    image: "images/pooja-samagri.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Rakesh</span> Kumkum',
    category: "Pooja Samagri",
    image: "images/rakesh-kumkum.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Rakshasutra / Maulijar",
    category: "Pooja Samagri",
    image: "images/rakshasutra.png",
    variants: [
      { size: "1 Roll", price: 0 }
    ]
  },
  {
    name: "Shalimaar Agarbatti",
    category: "Pooja Samagri",
    image: "images/shalimaar-agarbatti.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Sindoor",
    category: "Pooja Samagri",
    image: "images/sindoor.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Zed</span> Agarbatti',
    category: "Pooja Samagri",
    image: "images/zed-agarbatti.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Zed Black</span> Manthan Dhoop',
    category: "Pooja Samagri",
    image: "images/zedblack-dhoop.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Zipper</span> Agarbatti',
    category: "Pooja Samagri",
    image: "images/zipper-agarbatti.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },

  // ==================== 28. HOLI COLOURS & FIREWORKS ====================
  {
    name: "500 Wala Ladi",
    category: "Holi Colours & Fireworks",
    image: "images/500-wala.png",
    variants: [
      { size: "1 Pack", price: 0 }
    ]
  },
  {
    name: "Bahubali Bomb",
    category: "Holi Colours & Fireworks",
    image: "images/bahubali-bomb.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Bijli Crackers",
    category: "Holi Colours & Fireworks",
    image: "images/bijli-crackers.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Chakri",
    category: "Holi Colours & Fireworks",
    image: "images/chakri.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Champai Rang",
    category: "Holi Colours & Fireworks",
    image: "images/champai-rang.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Classic Phooljhadi",
    category: "Holi Colours & Fireworks",
    image: "images/classic-phooljhadi.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Deluxe Bomb",
    category: "Holi Colours & Fireworks",
    image: "images/deluxe-bomb.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Flower Pot (Anar)",
    category: "Holi Colours & Fireworks",
    image: "images/flower-pot.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Gandhki Rang",
    category: "Holi Colours & Fireworks",
    image: "images/gandhki-rang.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Green Bomb",
    category: "Holi Colours & Fireworks",
    image: "images/green-bomb.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Gulabi Rang",
    category: "Holi Colours & Fireworks",
    image: "images/gulabi-rang.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Hara Rang",
    category: "Holi Colours & Fireworks",
    image: "images/hara-rang.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Lahsun Patakha",
    category: "Holi Colours & Fireworks",
    image: "images/lahsun-patakha.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Mahavir Phooljhadi",
    category: "Holi Colours & Fireworks",
    image: "images/mahavir-phooljhadi.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Modi Crackers",
    category: "Holi Colours & Fireworks",
    image: "images/modi-crackers.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Phooljhadi 12 cm",
    category: "Holi Colours & Fireworks",
    image: "images/phooljhadi-12cm.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Rajkumari Phooljhari",
    category: "Holi Colours & Fireworks",
    image: "images/rajkumari-phooljhari.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Rocket Bomb",
    category: "Holi Colours & Fireworks",
    image: "images/rocket-bomb.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Snow Spray",
    category: "Holi Colours & Fireworks",
    image: "images/snow-spray.png",
    variants: [
      { size: "1 Can", price: 0 }
    ]
  },

  // ==================== 29. NOTEBOOKS & PAPER ====================
  {
    name: '<span class="notranslate" translate="no">Century</span> A4 Paper Sheet',
    category: "Notebooks & Paper",
    image: "images/century-a4-sheet.png",
    variants: [
      { size: "Ream / Pack", price: 0 }
    ]
  },
  {
    name: "Chauda Copy",
    category: "Notebooks & Paper",
    image: "images/copy-chauda.png",
    variants: [
      { size: "Rs 20 Copy", price: 20 }
    ]
  },
  {
    name: "Exam Pad",
    category: "Notebooks & Paper",
    image: "images/exam-pad.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Galaxy</span> Plain Copy',
    category: "Notebooks & Paper",
    image: "images/galaxy-plain-copy.png",
    variants: [
      { size: "1 Copy", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kailash</span> Notebook (Rs 20)',
    category: "Notebooks & Paper",
    image: "images/kailash-copy.png",
    variants: [
      { size: "English - Rs 20", price: 20 },
      { size: "Hindi - Rs 20", price: 20 },
      { size: "Math - Rs 20", price: 20 },
      { size: "Mix - Rs 20", price: 20 },
      { size: "Plain - Rs 20", price: 20 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Navdeep</span> Notebook (Rs 10)',
    category: "Notebooks & Paper",
    image: "images/navdeep-copy-10.png",
    variants: [
      { size: "English - Rs 10", price: 10 },
      { size: "Hindi - Rs 10", price: 10 },
      { size: "Math - Rs 10", price: 10 },
      { size: "Mix - Rs 10", price: 10 },
      { size: "Plain - Rs 10", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Navdeep</span> Notebook (Rs 20)',
    category: "Notebooks & Paper",
    image: "images/navdeep-copy-20.png",
    variants: [
      { size: "English - Rs 20", price: 20 },
      { size: "Hindi - Rs 20", price: 20 },
      { size: "Math - Rs 20", price: 20 }
    ]
  },
  {
    name: "Paper (Loose)",
    category: "Notebooks & Paper",
    image: "images/paper-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Rough Copy",
    category: "Notebooks & Paper",
    image: "images/rough-copy.png",
    variants: [
      { size: "Rs 10", price: 10 },
      { size: "Rs 20", price: 20 },
      { size: "Rs 30", price: 30 },
      { size: "Rs 40", price: 40 },
      { size: "Rs 50", price: 50 },
      { size: "Rs 70", price: 70 }
    ]
  },
  {
    name: "Spiral Copy",
    category: "Notebooks & Paper",
    image: "images/spiral-copy.png",
    variants: [
      { size: "Rs 50", price: 50 },
      { size: "Rs 80", price: 80 },
      { size: "Rs 100", price: 100 },
      { size: "Rs 120", price: 120 },
      { size: "Rs 150", price: 150 }
    ]
  },

  // ==================== 30. PENS, PENCILS, COLOURS & OFFICE SUPPLIES ====================
  {
    name: '<span class="notranslate" translate="no">Apsara</span> Pencil',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/apsara-pencil.png",
    variants: [
      { size: "1 Piece", price: 0 },
      { size: "1 Box (10 Pencils)", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Pencil',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-pencil.png",
    variants: [
      { size: "A1 Pencil", price: 0 },
      { size: "X1 Pencil", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Natraj</span> Pencil',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/natraj-pencil.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Eraser',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-eraser.png",
    variants: [
      { size: "Rs 1", price: 1 },
      { size: "Rs 3", price: 3 },
      { size: "Rs 5", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Sharpener',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-sharpener.png",
    variants: [
      { size: "Rs 3", price: 3 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Scale',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-scale.png",
    variants: [
      { size: "Rs 5", price: 5 },
      { size: "Rs 10", price: 10 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Colours',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-colours.png",
    variants: [
      { size: "Pencil Colour", price: 0 },
      { size: "Sketch Colour", price: 0 },
      { size: "Wax Colour", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Geometry Box',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-geometry-box.png",
    variants: [
      { size: "Rs 80 Box", price: 80 },
      { size: "Rs 100 Box", price: 100 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Natraj</span> Geometry Box',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/natraj-geometry-box.png",
    variants: [
      { size: "Regular", price: 0 },
      { size: "Senior", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Sonata</span> Geometry Box',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/sonata-geometry-box.png",
    variants: [
      { size: "1 Box", price: 0 }
    ]
  },
  {
    name: "Pencil Box",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/pencil-box.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Big", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Blast</span> Pen',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/blast-pen.png",
    variants: [
      { size: "Blue", price: 0 },
      { size: "Black", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Linc Glycer</span> Pen',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/linc-glycer.png",
    variants: [
      { size: "Blue", price: 0 },
      { size: "Black", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Natraj</span> Allrounder Pen',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/natraj-allrounder-pen.png",
    variants: [
      { size: "1 Pen", price: 0 }
    ]
  },
  {
    name: "Pen Rs 5 Mix (BBR, Gel)",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/pen-rs5-mix.png",
    variants: [
      { size: "Rs 5 Pen", price: 5 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Riton</span> Titanic Pen',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/riton-titanic-pen.png",
    variants: [
      { size: "1 Pen", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">XO Hauser</span> Pen',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/xo-hauser.png",
    variants: [
      { size: "1 Pen", price: 0 }
    ]
  },
  {
    name: "Board Marker",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/board-marker.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Bitter Glue",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/bitter-glue.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Large", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Doms</span> Glue',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/doms-glue.png",
    variants: [
      { size: "1 Bottle", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Premier</span> White Glue',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/premier-white-glue.png",
    variants: [
      { size: "Rs 10", price: 10 },
      { size: "Rs 15", price: 15 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">FeviKwik</span>',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/feviquick.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Cello Tape",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/cello-tape.png",
    variants: [
      { size: "1 Roll", price: 0 }
    ]
  },
  {
    name: "Double Tape",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/double-tape.png",
    variants: [
      { size: "1 Roll", price: 0 }
    ]
  },
  {
    name: "Glitter Tape",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/glitter-tape.png",
    variants: [
      { size: "1 Roll", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Cello</span> Whitener',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/cello-whitner.png",
    variants: [
      { size: "Rs 20", price: 20 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Reynolds</span> Whitener',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/reynolds-whitner.png",
    variants: [
      { size: "Rs 30", price: 30 }
    ]
  },
  {
    name: "Chinese Stapler",
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/chinese-stapler.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kangaro</span> Stapler',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/kangaroo-stapler.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Kangaro</span> Stapler Pin',
    category: "Pens, Pencils, Colours & Office Supplies",
    image: "images/kangaroo-stapler-pin.png",
    variants: [
      { size: "1 Box", price: 0 }
    ]
  },

  // ==================== 31. UTENSILS, DISPOSABLES & HOUSEHOLD UTILITY ====================
  {
    name: "Aluminium Container",
    category: "Utensils, Disposables & Household Utility",
    image: "images/aluminium-container.png",
    variants: [
      { size: "450 ml", price: 0 }
    ]
  },
  {
    name: "Black Filter",
    category: "Utensils, Disposables & Household Utility",
    image: "images/black-filter.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Black Rubber",
    category: "Utensils, Disposables & Household Utility",
    image: "images/black-rubber.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Buffer Plate",
    category: "Utensils, Disposables & Household Utility",
    image: "images/buffer-plate.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Chowmein Katori",
    category: "Utensils, Disposables & Household Utility",
    image: "images/chawmin-katori.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Naav Katori",
    category: "Utensils, Disposables & Household Utility",
    image: "images/naav-katori.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Panipuri Katori",
    category: "Utensils, Disposables & Household Utility",
    image: "images/panipuri-katori.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Coffee Glass",
    category: "Utensils, Disposables & Household Utility",
    image: "images/coffee-glass.png",
    variants: [
      { size: "60 ml Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Cromax</span> Glass',
    category: "Utensils, Disposables & Household Utility",
    image: "images/glass-cromax.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Supreme</span> Disposable Glass',
    category: "Utensils, Disposables & Household Utility",
    image: "images/supreme-glass.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Disposable Spoon",
    category: "Utensils, Disposables & Household Utility",
    image: "images/spoon.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Disposable Fork",
    category: "Utensils, Disposables & Household Utility",
    image: "images/fork.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Silver Donna Plate",
    category: "Utensils, Disposables & Household Utility",
    image: "images/silver-donna-plate.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Silver Thali",
    category: "Utensils, Disposables & Household Utility",
    image: "images/silver-thali.png",
    variants: [
      { size: "Regular", price: 0 },
      { size: "Good Quality", price: 0 },
      { size: "Red", price: 0 }
    ]
  },
  {
    name: "Tissue Paper",
    category: "Utensils, Disposables & Household Utility",
    image: "images/tissue-paper.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Toothpick",
    category: "Utensils, Disposables & Household Utility",
    image: "images/toothpick.png",
    variants: [
      { size: "Box", price: 0 }
    ]
  },
  {
    name: "Hilam Atoot Lock",
    category: "Utensils, Disposables & Household Utility",
    image: "images/hilam-atoot.png",
    variants: [
      { size: "60 mm", price: 0 }
    ]
  },
  {
    name: "Laltern",
    category: "Utensils, Disposables & Household Utility",
    image: "images/laltern.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nippo</span> Gas Lighter',
    category: "Utensils, Disposables & Household Utility",
    image: "images/nippo-gas-lighter.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Nippo</span> Pencil Battery',
    category: "Utensils, Disposables & Household Utility",
    image: "images/nippo-pencil-battery.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Panasonic</span> Remote Battery (AAA)',
    category: "Utensils, Disposables & Household Utility",
    image: "images/panasonic-battery.png",
    variants: [
      { size: "1 Piece", price: 0 }
    ]
  },
  {
    name: "Pashu Aahar",
    category: "Utensils, Disposables & Household Utility",
    image: "images/pashu-aahar.png",
    variants: [
      { size: "25 Kg Bag", price: 0 }
    ]
  },
  {
    name: "Sui (Needle)",
    category: "Utensils, Disposables & Household Utility",
    image: "images/sui.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Medium", price: 0 },
      { size: "Big", price: 0 }
    ]
  },

  // ==================== 32. TOBACCO, PAN MASALA & PLAYING CARDS ====================
  {
    name: "Bhola Munakka",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/bhola-munakka.png",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Brilliant</span> Taas (Playing Cards)',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/brilliant-taas.png",
    variants: [
      { size: "1 Deck", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Fouji</span> Taas (Playing Cards)',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/fouji-taas.png",
    variants: [
      { size: "1 Deck", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Gold Flake</span>',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/gold-flake.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Gul",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/gul.png",
    variants: [
      { size: "Tin / Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Hunter</span>',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/hunter.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Kamla Pasand",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/kamla-pasand.png",
    variants: [
      { size: "Retail Pouch", price: 0 },
      { size: "Wholesale Pack", price: 0 }
    ]
  },
  {
    name: "Karayal",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/karayal.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kiri Kasaili",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/kiri-kasaili.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Marlboro Advance</span>',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/marlboro-advance.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },
  {
    name: "Raj Niwas (Loose)",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/raj-niwas-loose.png",
    loose: true,
    pricePerKg: 0
  },
  {
    name: "Rajnigandha",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/rajnigandha.png",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Royal</span> Cigarette',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/royal-cigarette.png",
    variants: [
      { size: "Rs 5", price: 5 }
    ]
  },
  {
    name: "Saraisa Khaini",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/saraisa-khaini.png",
    variants: [
      { size: "Rs 5 Pouch", price: 5 }
    ]
  },
  {
    name: "Shikhar",
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/shikhar.png",
    variants: [
      { size: "Pouch", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Signature</span>',
    category: "Tobacco, Pan Masala & Playing Cards",
    image: "images/signature.png",
    variants: [
      { size: "Pack", price: 0 }
    ]
  },

  // ==================== 33. SERVICES & OTHER ITEMS ====================
  {
    name: '<span class="notranslate" translate="no">Airtel Payments Bank</span> Service',
    category: "Services & Other Items",
    image: "images/airtel-bank.png",
    variants: [
      { size: "Cash Withdrawal / Transfer / Recharge", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Indane</span> Gas Cylinder',
    category: "Services & Other Items",
    image: "images/indane-gas.png",
    variants: [
      { size: "14.5 Kg", price: 0 }
    ]
  },
  {
    name: '<span class="notranslate" translate="no">Classic</span> Clove / Connect',
    category: "Services & Other Items",
    image: "images/classic.png",
    variants: [
      { size: "Classic Clove", price: 0 },
      { size: "Classic Connect", price: 0 }
    ]
  },
  {
    name: "Director",
    category: "Services & Other Items",
    image: "images/director.png",
    variants: [
      { size: "Standard Pack", price: 0 }
    ]
  },
  {
    name: "Kharahra",
    category: "Services & Other Items",
    image: "images/kharahra.png",
    variants: [
      { size: "Small", price: 0 },
      { size: "Big", price: 0 }
    ]
  },
  {
    name: "Majmua",
    category: "Services & Other Items",
    image: "images/majmua.png",
    variants: [
      { size: "Bottle", price: 0 }
    ]
  }
];
