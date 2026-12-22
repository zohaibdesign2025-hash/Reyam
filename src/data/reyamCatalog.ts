import type { Branch, CategoryId, DeliveryArea, Lang, Product, ThreadColor } from '../types';

export const FREE_DELIVERY_THRESHOLD = 50;

export const PROMO_CODES: Record<string, { discount: number; labelEn: string; labelAr: string }> = {
  REYAM10: { discount: 0.1, labelEn: '10% off welcome order', labelAr: 'خصم 10٪ ترحيبي' },
  BABY5: { discount: 5, labelEn: '5.000 BD off gift sets', labelAr: 'خصم 5.000 د.ب على الأطقم' },
};

export const THREAD_COLORS: ThreadColor[] = [
  { id: 'sage', labelEn: 'Sage', labelAr: 'زيتوني', hex: '#5E7361' },
  { id: 'blush', labelEn: 'Blush', labelAr: 'وردي', hex: '#C98A9E' },
  { id: 'taupe', labelEn: 'Linen', labelAr: 'بيج', hex: '#9E907E' },
  { id: 'clay', labelEn: 'Clay', labelAr: 'طيني', hex: '#B85A3A' },
];

export const CATEGORIES: { id: CategoryId; labelEn: string; labelAr: string }[] = [
  { id: 'all', labelEn: 'All', labelAr: 'الكل' },
  { id: 'knitwear', labelEn: 'Knits', labelAr: 'تريكو' },
  { id: 'named', labelEn: 'Named', labelAr: 'بالاسم' },
  { id: 'reception', labelEn: 'Reception', labelAr: 'الاستقبال' },
  { id: 'keepsakes', labelEn: 'Keepsakes', labelAr: 'تذكارات' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'saif-keepsake-box',
    category: 'named',
    nameEn: 'Wreath Box Set',
    nameAr: 'صندوق الإكليل بالاسم',
    shortEn: 'Custom Box · 4 pcs',
    shortAr: 'صندوق مخصص · 4 قطع',
    descriptionEn:
      'Linen-lined keepsake chest custom-embroidered with your baby’s name inside a floral bird wreath, styled with collared sage knitwear, beanie, and matching throw.',
    descriptionAr:
      'صندوق تذكاري مبطن بالكتان ومطرز باسم المولود داخل إكليل نباتي مع أفرول زيتوني بياقة وقبعة وبطانية متناسقة.',
    specEn: 'Box + Knit Set · 4 pcs',
    specAr: 'صندوق مع طقم · 4 قطع',
    leadTimeEn: '3–4 days',
    leadTimeAr: '3–4 أيام',
    price: 78.0,
    images: [
      '/assets/aistudio/958181765_1077801498661694_4586932500108301491_n_39bf9039.png',
      '/assets/aistudio/958152045_1677408480425101_8405467366635958328_n_46e6b66e.png',
      '/assets/aistudio/958174399_1799735207786820_1523518203773574489_n_ed15e51d.png',
    ],
    personalizable: true,
    defaultNameSample: 'سيف',
    variants: [
      { id: 'full-gift', labelEn: 'Full Box Set', labelAr: 'الطقم الكامل', priceDelta: 0 },
      { id: 'box-only', labelEn: 'Box Only', labelAr: 'الصندوق فقط', priceDelta: -36 },
    ],
  },
  {
    id: 'sage-lace-knit',
    category: 'knitwear',
    nameEn: 'Sage Cable Knit Set',
    nameAr: 'طقم تريكو زيتوني',
    shortEn: 'Romper · Bonnet · Booties',
    shortAr: 'أفرول · قبعة · جوارب',
    descriptionEn:
      'Breathable cotton cable-knit romper paired with scalloped lace bonnet and matching knit booties. Crafted for the baby’s first homecoming.',
    descriptionAr:
      'أفرول قطني بنقشة الضفيرة باللون الزيتوني الهادئ مع قبعة مزينة بالدانتيل وجوارب متناسقة لاستقبال المولود.',
    specEn: '3-Piece Cotton Knit',
    specAr: 'طقم قطني 3 قطع',
    leadTimeEn: 'Ready today',
    leadTimeAr: 'جاهز اليوم',
    price: 34.0,
    images: [
      '/assets/aistudio/958367765_1712962500477577_3596439046641521988_n_bfae8ced.png',
    ],
    personalizable: false,
    variants: [
      { id: 'nb', labelEn: 'Newborn', labelAr: 'حديث الولادة', priceDelta: 0 },
      { id: '0-3', labelEn: '0–3 Months', labelAr: '0–3 أشهر', priceDelta: 0 },
      { id: 'gift-box', labelEn: '+ Gift Box', labelAr: '+ صندوق هدايا', priceDelta: 8 },
    ],
  },
  {
    id: 'maha-butterfly-set',
    category: 'named',
    nameEn: 'Butterfly Name Set',
    nameAr: 'طقم الفراشات بالاسم',
    shortEn: 'Custom Name · Nursery',
    shortAr: 'تطريز بالاسم · للغرفة',
    descriptionEn:
      'Bespoke Arabic calligraphy embroidery surrounded by delicate pink butterflies — available across knit blanket, pillow, linen bedside lamp, and framed keepsake.',
    descriptionAr:
      'تطريز اسم المولود بالخط العربي مع فراشات وردية ناعمة على بطانية، وسادة، أباجورة طاولة، ولوحة تذكارية مؤطرة.',
    specEn: 'Blanket · Lamp · Frame',
    specAr: 'بطانية · أباجورة · لوحة',
    leadTimeEn: '3–5 days',
    leadTimeAr: '3–5 أيام',
    price: 48.0,
    images: [
      '/assets/aistudio/958136962_1513572067546512_8524878808796101704_n_4f86b755.png',
      '/assets/aistudio/952214674_1861476848397866_8360138831204889773_n_cb0a5c75.png',
      '/assets/aistudio/948801004_1690009266183852_2927539968820779288_n_18860014.png',
      '/assets/aistudio/958181651_29489545004020289_8358231790589243109_n_1bd5a1c1.png',
    ],
    personalizable: true,
    defaultNameSample: 'مها',
    variants: [
      { id: 'lamp', labelEn: 'Lamp Only', labelAr: 'الأباجورة', priceDelta: 0 },
      { id: 'blanket', labelEn: 'Blanket & Pillow', labelAr: 'بطانية ووسادة', priceDelta: 14 },
      { id: 'full-suite', labelEn: '4-Pc Suite', labelAr: 'طقم 4 قطع', priceDelta: 46 },
    ],
  },
  {
    id: 'wicker-bassinet-set',
    category: 'reception',
    nameEn: 'Wicker Bassinet Set',
    nameAr: 'سرير خوص للاستقبال',
    shortEn: 'Hospital Reception',
    shortAr: 'استقبال المستشفى',
    descriptionEn:
      'Signature ivory wicker Moses bassinet dressed with double sage linen bows, embroidered name pennant banner, and a soft woven knit blanket.',
    descriptionAr:
      'سرير خوص عاجي مزين بفيونكات كتان زيتونية وراية مطرزة باسم المولود وبطانية تريكو فاخرة للاستقبال.',
    specEn: 'Bassinet · Banner · Throw',
    specAr: 'سرير · راية · بطانية',
    leadTimeEn: '5–7 days',
    leadTimeAr: '5–7 أيام',
    price: 165.0,
    images: [
      '/assets/aistudio/954251224_1892983265387139_7991511020167577095_n_1a78ca5d.png',
      '/assets/aistudio/956076696_1299321509083581_1503554320346800531_n_c2459d76.png',
      '/assets/aistudio/952326761_1525345352830396_6304009437068046855_n_73ee815c.png',
    ],
    personalizable: true,
    defaultNameSample: 'سيف',
    variants: [
      { id: 'full-bassinet', labelEn: 'Full Bassinet', labelAr: 'الطقم الكامل', priceDelta: 0 },
      { id: 'banner-only', labelEn: 'Banner & Bows', labelAr: 'الراية والفيونكات', priceDelta: -127 },
    ],
  },
  {
    id: 'ivory-cable-5pc',
    category: 'knitwear',
    nameEn: 'Ivory 5-Pc Layette',
    nameAr: 'طقم تريكو عاجي 5 قطع',
    shortEn: '100% Cotton Knit',
    shortAr: 'قطن ناعم 100٪',
    descriptionEn:
      'Heirloom ivory knit collection featuring a collared button romper, beanie, ribbed mittens, booties, headband, and matching cable blanket with the Reyam charm.',
    descriptionAr:
      'طقم تريكو عاجي أنيق يضم أفرولاً بياقة، قبعة، قفازات، جوارب، ربطة رأس، وبطانية متناسقة بشعار ريام.',
    specEn: 'Romper · Hat · Mittens · Booties',
    specAr: 'طقم متكامل بشعار ريام',
    leadTimeEn: 'Ready today',
    leadTimeAr: 'جاهز اليوم',
    price: 46.0,
    images: [
      '/assets/aistudio/958607811_1518837736869277_8339251546540609437_n_106730c5.png',
      '/assets/aistudio/958174047_1672101237558246_712819655464843116_n_c70affef.png',
    ],
    personalizable: false,
    variants: [
      { id: 'nb', labelEn: 'Newborn', labelAr: 'حديث الولادة', priceDelta: 0 },
      { id: '0-3', labelEn: '0–3 Months', labelAr: '0–3 أشهر', priceDelta: 0 },
      { id: 'plus-blanket', labelEn: '+ Blanket', labelAr: '+ بطانية', priceDelta: 22 },
    ],
  },
  {
    id: 'blush-bow-set',
    category: 'knitwear',
    nameEn: 'Blush Bow Knit Set',
    nameAr: 'طقم الفيونكة الوردية',
    shortEn: 'Ivory & Blush',
    shortAr: 'أبيض ووردي',
    descriptionEn:
      'Delicate textured knit romper accented with a hand-sewn blush gingham bow, pearl buttons, and scalloped lace bonnet for newborn girls.',
    descriptionAr:
      'أفرول تريكو أبيض ناعم مزين بفيونكة وردية وأزرار لؤلؤية مع قبعة متناسقة لمولودة أنيقة.',
    specEn: 'Romper · Lace Bonnet',
    specAr: 'أفرول · قبعة دانتيل',
    leadTimeEn: 'Ready today',
    leadTimeAr: 'جاهز اليوم',
    price: 32.0,
    images: [
      '/assets/aistudio/958136681_1693394285647309_4240572597704182486_n_33c7e87e.png',
    ],
    personalizable: false,
    variants: [
      { id: 'nb', labelEn: 'Newborn', labelAr: 'حديث الولادة', priceDelta: 0 },
      { id: '0-3', labelEn: '0–3 Months', labelAr: '0–3 أشهر', priceDelta: 0 },
    ],
  },
  {
    id: 'silver-name-brooch',
    category: 'keepsakes',
    nameEn: 'Silver Name Brooch',
    nameAr: 'بروش فضة بالاسم',
    shortEn: '925 Silver · Walnut Box',
    shortAr: 'فضة 925 · علبة خشبية',
    descriptionEn:
      'Hand-cut sterling silver Arabic calligraphy pin presented inside a magnetic walnut wood keepsake case — ideal for pinning on blankets or swaddles.',
    descriptionAr:
      'بروش مصنوع يدوياً من الفضة الإسترلينية بالخط العربي داخل علبة خشب الجوز المغناطيسية، مثالي لتزيين البطانية أو المهاد.',
    specEn: 'Sterling Silver · Custom',
    specAr: 'فضة إسترلينية · مخصص',
    leadTimeEn: '4–6 days',
    leadTimeAr: '4–6 أيام',
    price: 29.0,
    images: [
      '/assets/aistudio/958136635_1949834742785782_9183688934170628539_n_8efa72b8.png',
      '/assets/aistudio/958104116_2098374727788164_5904130072241855200_n_0abf0221.png',
    ],
    personalizable: true,
    defaultNameSample: 'سلمان',
    variants: [
      { id: 'silver', labelEn: '925 Silver', labelAr: 'فضي لامع', priceDelta: 0 },
      { id: 'gold', labelEn: '18K Gold-Plated', labelAr: 'مطلي ذهب', priceDelta: 7 },
    ],
  },
  {
    id: 'macaron-favor-box',
    category: 'reception',
    nameEn: 'Sage Macaron Box',
    nameAr: 'صندوق ماكرون بالاسم',
    shortEn: 'Pistachio · 30 pcs',
    shortAr: 'فستق · 30 قطعة',
    descriptionEn:
      'Pistachio-sage artisanal macarons custom-stamped with your newborn’s calligraphy name inside an embroidered linen presentation chest.',
    descriptionAr:
      'ماكرون فستق باللون الزيتوني الفاخر مطبوع عليه اسم المولود بالخط العربي داخل صندوق كتان مطرز جاهز للضيافة.',
    specEn: 'Stamped Name Favors',
    specAr: 'ضيافة مطبوعة بالاسم',
    leadTimeEn: '2–3 days',
    leadTimeAr: '2–3 أيام',
    price: 44.0,
    images: [
      '/assets/aistudio/952328125_1052080604579726_772541526189838894_n_91c02c64.png',
    ],
    personalizable: true,
    defaultNameSample: 'سيف',
    variants: [
      { id: '30', labelEn: '30 Pieces', labelAr: '30 قطعة', priceDelta: 0 },
      { id: '50', labelEn: '50 Pieces', labelAr: '50 قطعة', priceDelta: 22 },
    ],
  },
  {
    id: 'botanical-bedding',
    category: 'reception',
    nameEn: 'Vine Crib Bedding',
    nameAr: 'مفرش مطرز بالأغصان',
    shortEn: 'Sheet & Quilted Pillow',
    shortAr: 'مفرش مع وسادة فاخرة',
    descriptionEn:
      'Crisp white cotton receiving bedding and pleated linen pillows framed with silver-taupe vine embroidery and the delicate Reyam metal emblem.',
    descriptionAr:
      'طقم مفرش ووسادة من القطن الأبيض الفاخر بحواف مطرزة بأغصان ناعمة باللون البيج الفضي مع شعار ريام المعدني.',
    specEn: 'Sheet · Embroidered Pillow',
    specAr: 'مفرش · وسادة مطرزة',
    leadTimeEn: 'Ready today',
    leadTimeAr: 'جاهز اليوم',
    price: 38.0,
    images: [
      '/assets/aistudio/946954870_1569150151716058_11902528000118903_n_3164ddd9.png',
      '/assets/aistudio/966276491_1467520032027798_6601298742641663261_n_e2b1777e.png',
      '/assets/aistudio/954746445_3345355218997935_3891427291115762071_n_1582d5cd.png',
    ],
    personalizable: false,
    variants: [
      { id: 'bedding', labelEn: 'Sheet & Pillow', labelAr: 'مفرش ووسادة', priceDelta: 0 },
      { id: 'combo', labelEn: '+ Waffle Swaddle', labelAr: '+ مهاد وافل', priceDelta: 18 },
    ],
  },
  {
    id: 'waffle-swaddle',
    category: 'keepsakes',
    nameEn: 'Waffle Hooded Swaddle',
    nameAr: 'مهاد وافل بقبعة',
    shortEn: 'Ivory Textured Cotton',
    shortAr: 'قطن عاجي ناعم',
    descriptionEn:
      'Soft ivory honeycomb waffle swaddle lined with breathable jersey cotton, finished with covered snap buttons and the signature Reyam charm.',
    descriptionAr:
      'مهاد عاجي بنقشة الوافل الناعمة مبطن بالقطن المريح مع أزرار مغلفة بالقماش وشعار ريام الأنيق.',
    specEn: 'Breathable Lined Cotton',
    specAr: 'قطن مبطن مريح للمواليد',
    leadTimeEn: 'Ready today',
    leadTimeAr: 'جاهز اليوم',
    price: 22.0,
    images: [
      '/assets/aistudio/965658978_1810527330026599_8478532874621052330_n_d2c52e6d.png',
      '/assets/aistudio/958111149_2129761910989266_6902903787133395644_n_b69eab7e.png',
    ],
    personalizable: false,
    variants: [
      { id: 'ivory', labelEn: 'Classic Ivory', labelAr: 'عاجي كلاسيكي', priceDelta: 0 },
      { id: 'with-onesie', labelEn: '+ Paisley Onesie', labelAr: '+ أفرول أتولييه', priceDelta: 24 },
    ],
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'seef',
    nameEn: 'Reyam Boutique — Seef',
    nameAr: 'بوتيك ريام — السيف',
    addressEn: 'Al Aali Mall Area, Block 428, Bahrain',
    addressAr: 'منطقة مجمع العالي، مجمع 428، البحرين',
    hoursEn: 'Daily · 10 AM – 10 PM',
    hoursAr: 'يومياً · 10 ص – 10 م',
    phone: '+973 1758 1981',
  },
  {
    id: 'riffa',
    nameEn: 'Reyam Atelier — Riffa',
    nameAr: 'أتولييه ريام — الرفاع',
    addressEn: 'Bukowarah Avenue, East Riffa',
    addressAr: 'شارع بوكوارة، الرفاع الشرقي',
    hoursEn: 'Daily · 10 AM – 9:30 PM',
    hoursAr: 'يومياً · 10 ص – 9:30 م',
    phone: '+973 1776 1981',
  },
];

export const DELIVERY_AREAS: DeliveryArea[] = [
  { id: 'seef', nameEn: 'Seef & Sanabis', nameAr: 'السيف والسنابس', fee: 1.5, etaEn: 'Same-day', etaAr: 'نفس اليوم' },
  { id: 'manama', nameEn: 'Manama & Juffair', nameAr: 'المنامة والجفير', fee: 1.5, etaEn: 'Same-day', etaAr: 'نفس اليوم' },
  { id: 'riffa', nameEn: 'Riffa & Isa Town', nameAr: 'الرفاع ومدينة عيسى', fee: 2.0, etaEn: 'Same-day', etaAr: 'نفس اليوم' },
  { id: 'muharraq', nameEn: 'Muharraq & Amwaj', nameAr: 'المحرق وأمواج', fee: 2.0, etaEn: 'Same-day', etaAr: 'نفس اليوم' },
  { id: 'saar', nameEn: 'Saar & Budaiya', nameAr: 'سار والبديع', fee: 2.0, etaEn: 'Same-day', etaAr: 'نفس اليوم' },
];

export const PICKUP_SLOTS = [
  { id: 'today-4', labelEn: 'Today · 4 PM', labelAr: 'اليوم · 4 م' },
  { id: 'today-7', labelEn: 'Today · 7 PM', labelAr: 'اليوم · 7 م' },
  { id: 'tmr-11', labelEn: 'Tomorrow · 11 AM', labelAr: 'غداً · 11 ص' },
  { id: 'tmr-5', labelEn: 'Tomorrow · 5 PM', labelAr: 'غداً · 5 م' },
];

export const COPY: Record<
  Lang,
  {
    brand: string;
    since: string;
    searchPlaceholder: string;
    emptyCatalog: string;
    resetFilter: string;
    bagEmptyHint: string;
    checkoutCta: string;
    currency: string;
    itemsCount: (n: number) => string;
    variantLabel: string;
    embroideryLabel: string;
    embroideryPlaceholder: string;
    threadLabel: string;
    addToBag: string;
    buyNow: string;
    backToShop: string;
    checkoutTitle: string;
    yourBag: string;
    emptyBagTitle: string;
    emptyBagDesc: string;
    fulfillmentLabel: string;
    pickupLabel: string;
    deliveryLabel: string;
    branchLabel: string;
    slotLabel: string;
    areaLabel: string;
    block: string;
    road: string;
    house: string;
    contactLabel: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    paymentLabel: string;
    payBenefit: string;
    payCard: string;
    payCod: string;
    promoToggle: string;
    promoPlaceholder: string;
    promoApply: string;
    promoRemove: string;
    promoInvalid: string;
    subtotal: string;
    discount: string;
    delivery: string;
    free: string;
    freeHint: (amt: string) => string;
    freeUnlocked: string;
    total: string;
    placeOrder: string;
    validationError: string;
    confirmTitle: string;
    confirmDesc: string;
    orderRef: string;
    copySummary: string;
    copied: string;
    newOrder: string;
    customBadge: string;
    addedToast: string;
  }
> = {
  en: {
    brand: 'Reyam',
    since: 'Since 1981',
    searchPlaceholder: 'Search sets, names, keepsakes...',
    emptyCatalog: 'No items match your filter.',
    resetFilter: 'Show all',
    bagEmptyHint: 'Select a piece to preview or personalize',
    checkoutCta: 'Checkout',
    currency: 'BD',
    itemsCount: (n) => (n === 1 ? '1 item' : `${n} items`),
    variantLabel: 'Option',
    embroideryLabel: 'Personalize baby name',
    embroideryPlaceholder: 'e.g. سيف، مها، Salman',
    threadLabel: 'Thread',
    addToBag: 'Add to bag',
    buyNow: 'Buy now',
    backToShop: 'Back to shop',
    checkoutTitle: 'Express Checkout',
    yourBag: 'Your bag',
    emptyBagTitle: 'Your bag is empty',
    emptyBagDesc: 'Select any item from the shop to check out in seconds.',
    fulfillmentLabel: 'Receive order',
    pickupLabel: 'Pickup',
    deliveryLabel: 'Delivery',
    branchLabel: 'Boutique',
    slotLabel: 'Ready slot',
    areaLabel: 'Bahrain area',
    block: 'Block',
    road: 'Road',
    house: 'House / Flat',
    contactLabel: 'Contact',
    namePlaceholder: 'Your name',
    phonePlaceholder: '+973 3XXX XXXX',
    paymentLabel: 'Payment',
    payBenefit: 'BenefitPay',
    payCard: 'Card / Apple Pay',
    payCod: 'Cash',
    promoToggle: 'Promo code? (Try REYAM10)',
    promoPlaceholder: 'Code',
    promoApply: 'Apply',
    promoRemove: 'Remove',
    promoInvalid: 'Try REYAM10 or BABY5',
    subtotal: 'Subtotal',
    discount: 'Discount',
    delivery: 'Delivery',
    free: 'Free',
    freeHint: (amt) => `Add ${amt} BD more for free delivery`,
    freeUnlocked: 'Free delivery unlocked',
    total: 'Total',
    placeOrder: 'Place order',
    validationError: 'Enter your name and mobile number to confirm.',
    confirmTitle: 'Order placed',
    confirmDesc: 'Our atelier has received your order. A confirmation summary is ready to share.',
    orderRef: 'Order ref',
    copySummary: 'Copy WhatsApp summary',
    copied: 'Summary copied',
    newOrder: 'New order',
    customBadge: 'Optional',
    addedToast: 'Added to bag',
  },
  ar: {
    brand: 'ريام',
    since: 'منذ ١٩٨١',
    searchPlaceholder: 'ابحث عن أطقم، تطريز، تذكارات...',
    emptyCatalog: 'لا توجد قطع مطابقة لبحثك.',
    resetFilter: 'عرض الكل',
    bagEmptyHint: 'اختر أي قطعة للمعاينة والتخصيص',
    checkoutCta: 'إتمام الطلب',
    currency: 'د.ب',
    itemsCount: (n) => (n === 1 ? 'قطعة واحدة' : `${n} قطع`),
    variantLabel: 'الخيار',
    embroideryLabel: 'تطريز اسم المولود',
    embroideryPlaceholder: 'مثال: سيف، مها، سلمان',
    threadLabel: 'لون الخيط',
    addToBag: 'أضف للسلة',
    buyNow: 'اشترِ الآن',
    backToShop: 'العودة للمتجر',
    checkoutTitle: 'إتمام الطلب السريع',
    yourBag: 'مختاراتك',
    emptyBagTitle: 'السلة فارغة',
    emptyBagDesc: 'اختر أي قطعة من المتجر لإتمام الطلب خلال ثوانٍ.',
    fulfillmentLabel: 'الاستلام أو التوصيل',
    pickupLabel: 'استلام',
    deliveryLabel: 'توصيل',
    branchLabel: 'الفرع',
    slotLabel: 'وقت الجاهزية',
    areaLabel: 'المنطقة',
    block: 'المجمع',
    road: 'الطريق',
    house: 'المنزل / الشقة',
    contactLabel: 'التواصل',
    namePlaceholder: 'الاسم',
    phonePlaceholder: '+973 3XXX XXXX',
    paymentLabel: 'الدفع',
    payBenefit: 'بنفت باي',
    payCard: 'بطاقة / Apple Pay',
    payCod: 'نقداً',
    promoToggle: 'لديك رمز خصم؟ (جرّب REYAM10)',
    promoPlaceholder: 'الرمز',
    promoApply: 'تطبيق',
    promoRemove: 'إزالة',
    promoInvalid: 'جرّب REYAM10 أو BABY5',
    subtotal: 'المجموع الفرعي',
    discount: 'الخصم',
    delivery: 'التوصيل',
    free: 'مجاني',
    freeHint: (amt) => `أضف ${amt} د.ب للتوصيل المجاني`,
    freeUnlocked: 'التوصيل المجاني مفعّل',
    total: 'الإجمالي',
    placeOrder: 'تأكيد الطلب',
    validationError: 'يرجى إدخال الاسم ورقم الهاتف للتأكيد.',
    confirmTitle: 'تم استلام طلبك',
    confirmDesc: 'وصل طلبك إلى فريق ريام بنجاح. يمكنك نسخ ملخص الطلب لإرساله عبر واتساب.',
    orderRef: 'رقم الطلب',
    copySummary: 'نسخ ملخص واتساب',
    copied: 'تم النسخ',
    newOrder: 'طلب جديد',
    customBadge: 'اختياري',
    addedToast: 'تمت الإضافة للسلة',
  },
};

export function formatBHD(amount: number): string {
  return amount.toFixed(3);
}
