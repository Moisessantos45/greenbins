const BIN_CONFIG = {
  recycle: {
    id: 'recycle',
    title: 'RECYCLE',
    subtitle: 'Plastic • Paper • Metal • Glass',
    accent: '#0B6E60',
    light: '#E2F3F0'
  },
  reuse: {
    id: 'reuse',
    title: 'REUSE',
    subtitle: 'Jars • Bags • Containers • Notebooks',
    accent: '#1E6B31',
    light: '#E5F4E8'
  },
  reduce: {
    id: 'reduce',
    title: 'REDUCE',
    subtitle: 'Single-use • Soiled • Hazardous',
    accent: '#B54736',
    light: '#FCEAE6'
  }
};

const TRASH_ITEMS = [
  {
    id: 'plastic-bottle',
    name: 'Plastic Bottle',
    bin: 'recycle',
    correctMsg: 'Helpful action! If we recycle clean plastic bottles, we will reduce park pollution.',
    wrongHint: 'Clean PET bottles can be reprocessed into new materials. Try the Recycle bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="26" y="6" width="12" height="6" rx="2" fill="#0B6E60"/><path d="M26 12h12l4 9v31a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V21l4-9Z" fill="#CFEFF2" stroke="#2D7D87" stroke-width="2.5"/><rect x="22" y="27" width="20" height="13" fill="#2A9D8F"/><path d="M27 21v28" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.7"/></svg>`
  },
  {
    id: 'aluminum-can',
    name: 'Aluminum Can',
    bin: 'recycle',
    correctMsg: 'Great preservation! If people recycle aluminum cans, we save huge amounts of energy.',
    wrongHint: 'Aluminum cans can be melted and recycled endlessly. Place it in the Recycle bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="20" y="13" width="24" height="39" rx="5" fill="#D9E2EC" stroke="#486581" stroke-width="2.5"/><ellipse cx="32" cy="13" rx="12" ry="3.5" fill="#BCCCDC" stroke="#486581" stroke-width="2"/><rect x="20" y="23" width="24" height="18" fill="#E05A47"/><circle cx="32" cy="32" r="5" fill="#FCEAE6"/><path d="M29 12.5h6" stroke="#334E68" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'old-newspaper',
    name: 'Old Newspaper',
    bin: 'recycle',
    correctMsg: 'Smart prevention! If we recycle old newspapers, we protect forests from unnecessary logging.',
    wrongHint: 'Clean newsprint is a classic recyclable paper material. Try the Recycle bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="11" y="15" width="42" height="34" rx="3" fill="#F2EFE6" stroke="#6E6A5E" stroke-width="2.5"/><rect x="16" y="20" width="15" height="11" rx="1.5" fill="#7D8C7D"/><path d="M35 21h13M35 26h13M35 31h10M16 36h32M16 41h24" stroke="#6E6A5E" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'glass-bottle',
    name: 'Glass Soda Bottle',
    bin: 'recycle',
    correctMsg: 'Excellent protection! If we sort glass bottles properly, glass can be recycled without losing quality.',
    wrongHint: 'Empty narrow-neck glass bottles belong in the Recycle bin for reprocessing!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M28 7h8v12l6 10v22a5 5 0 0 1-5 5H27a5 5 0 0 1-5-5V29l6-10V7Z" fill="#76B07B" stroke="#23572C" stroke-width="2.5"/><rect x="27" y="5" width="10" height="4" rx="1.5" fill="#C9A227"/><rect x="24" y="33" width="16" height="11" rx="1.5" fill="#F6F1DC"/><path d="M28 24v22" stroke="#D9F0DC" stroke-width="2" stroke-linecap="round" opacity="0.75"/></svg>`
  },
  {
    id: 'flattened-cardboard',
    name: 'Flattened Cardboard',
    bin: 'recycle',
    correctMsg: 'Big improvement! If students recycle clean cardboard, we reduce landfill volume significantly.',
    wrongHint: 'Clean flattened cardboard is made of wood fibers that belong in the Recycle bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 22 32 13l22 9v21L32 52 10 43V22Z" fill="#D4A373" stroke="#7F5539" stroke-width="2.5"/><path d="M10 22 32 31l22-9M32 31v21" stroke="#7F5539" stroke-width="2.2"/><path d="M21 17.5 43 26.5" stroke="#B07D52" stroke-width="2"/></svg>`
  },
  {
    id: 'campus-flyer',
    name: 'Campus Paper Flyer',
    bin: 'recycle',
    correctMsg: 'Helpful habit! If we recycle paper flyers, our university will cut paper waste every semester.',
    wrongHint: 'Loose paper flyers are clean and easy to pulp into new paper. Try the Recycle bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 10h22l10 10v34H18V10Z" fill="#FFFDF7" stroke="#4D6652" stroke-width="2.5"/><path d="M40 10v10h10" fill="#DCE8DC" stroke="#4D6652" stroke-width="2"/><rect x="23" y="23" width="18" height="7" rx="1.5" fill="#2A9D8F"/><path d="M23 36h20M23 42h16M23 48h12" stroke="#6B7F6E" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'metal-tin',
    name: 'Steel Food Tin',
    bin: 'recycle',
    correctMsg: 'Great waste prevention! If we recycle steel tins, less raw metal ore needs to be mined.',
    wrongHint: 'Rinsed steel food cans are 100% recyclable metal. Move it to the Recycle bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="17" y="16" width="30" height="34" rx="4" fill="#CBD2D9" stroke="#52606D" stroke-width="2.5"/><ellipse cx="32" cy="16" rx="15" ry="4.5" fill="#E4E7EB" stroke="#52606D" stroke-width="2.2"/><path d="M17 26h30M17 34h30M17 42h30" stroke="#7B8794" stroke-width="1.8"/></svg>`
  },
  {
    id: 'milk-carton',
    name: 'Clean Paper Carton',
    bin: 'recycle',
    correctMsg: 'Eco-friendly protection! If we rinse and recycle beverage cartons, their fibers get a second life.',
    wrongHint: 'Clean drink cartons go into the Recycle bin so their paper fibers can be recovered!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M21 22h22v32H21V22Z" fill="#FFFFFF" stroke="#2D6A8A" stroke-width="2.5"/><path d="M21 22 27 11h10l6 11H21Z" fill="#D5ECF7" stroke="#2D6A8A" stroke-width="2.5"/><rect x="27" y="7" width="10" height="4" fill="#2D6A8A"/><rect x="21" y="31" width="22" height="11" fill="#4FA3D1"/></svg>`
  },
  {
    id: 'glass-jar',
    name: 'Mason Glass Jar',
    bin: 'reuse',
    correctMsg: 'Clever preservation! If you wash and reuse glass jars, you avoid buying new storage containers.',
    wrongHint: 'A sturdy jar with a screw lid is ideal for storing food, pencils, or plants. Try Reuse!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="21" y="9" width="22" height="7" rx="2" fill="#C9A227" stroke="#7A5C12" stroke-width="2"/><path d="M22 16h20l3 6v27a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V22l3-6Z" fill="#E6F4F1" stroke="#357A6F" stroke-width="2.5"/><rect x="24" y="28" width="16" height="13" rx="2" fill="#FFFDF5" stroke="#9FB7B0" stroke-width="1.5"/><path d="M27 34h10M29 38h6" stroke="#357A6F" stroke-width="1.8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'cloth-tote',
    name: 'Cloth Tote Bag',
    bin: 'reuse',
    correctMsg: 'Awesome prevention! If everyone brings a reusable cloth tote, we prevent thousands of plastic bags.',
    wrongHint: 'A cotton tote bag is meant to be washed and used hundreds of times. Try the Reuse bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M24 23v-6a8 8 0 0 1 16 0v6" stroke="#8C6D46" stroke-width="3" stroke-linecap="round"/><path d="M15 23h34l-3 31H18l-3-31Z" fill="#EFE4CC" stroke="#8C6D46" stroke-width="2.5"/><path d="M32 31c5 1 7 5 6 10-5 1-9-2-9-7 0-2 1-3 3-3Z" fill="#2E7D32"/></svg>`
  },
  {
    id: 'half-notebook',
    name: 'Half-Used Notebook',
    bin: 'reuse',
    correctMsg: 'Smart improvement! If students reuse clean pages from old notebooks, we save trees and money.',
    wrongHint: 'This notebook still has plenty of blank sheets left for notes! Put it in the Reuse bin.',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="17" y="10" width="32" height="44" rx="4" fill="#2F6F4E" stroke="#18422B" stroke-width="2.5"/><rect x="24" y="18" width="18" height="10" rx="2" fill="#F6F4EC"/><path d="M14 17h6M14 25h6M14 33h6M14 41h6M14 49h6" stroke="#18422B" stroke-width="2.5" stroke-linecap="round"/><path d="M27 23h12" stroke="#2F6F4E" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'refill-flask',
    name: 'Steel Water Flask',
    bin: 'reuse',
    correctMsg: 'Helpful choice! If you carry a refillable flask, you will eliminate hundreds of disposable bottles.',
    wrongHint: 'A durable stainless steel flask is designed to be refilled daily. Place it in the Reuse bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M27 8h10v6H27V8Z" fill="#2B4C59"/><circle cx="32" cy="7" r="3" stroke="#2B4C59" stroke-width="2"/><path d="M24 18a8 8 0 0 1 16 0v32a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V18Z" fill="#3A8E7E" stroke="#1E5248" stroke-width="2.5"/><path d="M28 24v22" stroke="#9EE0D3" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/></svg>`
  },
  {
    id: 'ceramic-mug',
    name: 'Ceramic Coffee Mug',
    bin: 'reuse',
    correctMsg: 'Wonderful protection! If campus cafes serve drinks in reusable mugs, single-use cup waste drops fast.',
    wrongHint: 'Ceramic mugs are washable and meant for everyday reuse. Try the Reuse bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M44 24h5a6 6 0 0 1 0 12h-5" stroke="#9B4D36" stroke-width="3.2"/><path d="M16 20h28v24a9 9 0 0 1-9 9H25a9 9 0 0 1-9-9V20Z" fill="#E8A87C" stroke="#9B4D36" stroke-width="2.5"/><path d="M25 14c0-3 2-3 2-5M33 14c0-3 2-3 2-5" stroke="#8A817C" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'food-container',
    name: 'Lunch Container',
    bin: 'reuse',
    correctMsg: 'Great preservation! If you wash and reuse lunch containers, your meals produce zero packaging trash.',
    wrongHint: 'Durable snap-lid lunchboxes can be washed and reused for years. Try the Reuse bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="11" y="24" width="42" height="24" rx="5" fill="#DCEFF2" stroke="#2E7D87" stroke-width="2.5"/><rect x="9" y="18" width="46" height="8" rx="3" fill="#2A9D8F" stroke="#1D6B62" stroke-width="2.2"/><path d="M18 33h28" stroke="#85C1C9" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'gift-bag',
    name: 'Sturdy Gift Bag',
    bin: 'reuse',
    correctMsg: 'Thoughtful reuse! If we fold and save sturdy gift bags, we avoid wasting fresh paper resources.',
    wrongHint: 'Intact gift bags with rope handles can be passed along again and again. Try Reuse!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M25 22v-4a7 7 0 0 1 14 0v4" stroke="#B54736" stroke-width="2.5"/><rect x="16" y="21" width="32" height="33" rx="3" fill="#F4C95D" stroke="#A67C1E" stroke-width="2.5"/><path d="M32 21v33M16 36h32" stroke="#C8553D" stroke-width="3"/></svg>`
  },
  {
    id: 'storage-shoebox',
    name: 'Sturdy Shoebox',
    bin: 'reuse',
    correctMsg: 'Creative reuse! If we repurpose sturdy boxes as organizers, we extend their useful lifespan.',
    wrongHint: 'A solid box with a fitted lid is perfect for organizing supplies or cables. Try Reuse!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="25" width="40" height="26" rx="2.5" fill="#C99364" stroke="#6F4726" stroke-width="2.5"/><rect x="9" y="17" width="46" height="9" rx="2" fill="#DFAF82" stroke="#6F4726" stroke-width="2.5"/><circle cx="32" cy="38" r="3" fill="#6F4726"/></svg>`
  },
  {
    id: 'plastic-straw',
    name: 'Plastic Straw',
    bin: 'reduce',
    correctMsg: 'Vital prevention! If we refuse single-use straws, marine animals suffer far less harmful pollution.',
    wrongHint: 'Tiny single-use plastic straws cannot be sorted by recycling machines—we must Reduce them!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 54 36 16l13 4" stroke="#E05A47" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 54 36 16l13 4" stroke="#FFE0DB" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'styrofoam-cup',
    name: 'Styrofoam Cup',
    bin: 'reduce',
    correctMsg: 'Important awareness! Styrofoam is harmful and rarely recycled—reducing it protects our soil and water.',
    wrongHint: 'Expanded foam cups break into microplastics and are not recyclable here. Use Reduce!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M19 16h26l-4 37H23l-4-37Z" fill="#F8F9FA" stroke="#7B8794" stroke-width="2.5"/><rect x="16" y="13" width="32" height="5" rx="2" fill="#E4E7EB" stroke="#7B8794" stroke-width="2"/><path d="M22 29h20M23 35h18" stroke="#CBD2D9" stroke-width="2"/></svg>`
  },
  {
    id: 'used-tissue',
    name: 'Used Paper Tissue',
    bin: 'reduce',
    correctMsg: 'Careful sorting! If soiled tissues enter recycling bins, they contaminate clean paper fibers.',
    wrongHint: 'Used tissues have broken fibers and germs—they cannot be recycled. Place in Reduce!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M14 36c2-11 9-19 18-17 7 1 11-5 16 1 5 6 4 19-3 25-7 5-25 7-31-9Z" fill="#FAF8F5" stroke="#9AA5B1" stroke-width="2.5"/><path d="M24 31c5 2 9 1 14-3M27 39c4 1 8 0 11-2" stroke="#CBD2D9" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'greasy-pizza-box',
    name: 'Greasy Pizza Box',
    bin: 'reduce',
    correctMsg: 'Sharp eye! Grease ruins paper pulp, so avoiding extra disposable food packaging helps reduce waste.',
    wrongHint: 'Oil and cheese contaminate cardboard so paper mills reject it. Sort it into Reduce!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 30 32 18l22 12-22 12-22-12Z" fill="#D9A875" stroke="#7C5027" stroke-width="2.5"/><path d="M10 30v8l22 12 22-12v-8" fill="#C48F59" stroke="#7C5027" stroke-width="2.5"/><circle cx="31" cy="29" r="6" fill="#A87439" opacity="0.55"/><circle cx="38" cy="31" r="3" fill="#A87439" opacity="0.55"/></svg>`
  },
  {
    id: 'dead-battery',
    name: 'Dead AA Battery',
    bin: 'reduce',
    correctMsg: 'Critical protection! Disposable batteries leak harmful chemicals—switch to rechargeable ones to reduce waste!',
    wrongHint: 'Single-use batteries are hazardous waste; we must reduce them and use rechargeables!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="22" y="14" width="20" height="39" rx="3" fill="#323F4B" stroke="#1F2933" stroke-width="2.5"/><rect x="27" y="9" width="10" height="5" rx="1" fill="#9AA5B1" stroke="#1F2933" stroke-width="2"/><rect x="22" y="14" width="20" height="14" rx="2" fill="#D97706"/><path d="M32 18v6M29 21h6M29 41h6" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'broken-pen',
    name: 'Broken Plastic Pen',
    bin: 'reduce',
    correctMsg: 'Helpful awareness! Mixed plastic, ink, and springs cannot be recycled—refillable pens reduce waste.',
    wrongHint: 'Broken disposable pens mix ink, metal, and plastic. They belong in the Reduce bin!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="m14 48 28-28 7 7-28 28-9 2 2-9Z" fill="#3E7CB1" stroke="#1D4363" stroke-width="2.3"/><path d="m42 20 5-5 7 7-5 5" fill="#1D4363"/><path d="m26 36 8 8" stroke="#FCEAE6" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'foil-wrapper',
    name: 'Foil Snack Wrapper',
    bin: 'reduce',
    correctMsg: 'Smart prevention! Multi-layer snack wrappers cannot be separated—buying bulk snacks reduces pollution.',
    wrongHint: 'Crinkly foil-lined chip wrappers mix plastic and metal film. Sort them into Reduce!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="m14 21 6 3 6-3 6 3 6-3 6 3 6-3v24l-6-3-6 3-6-3-6 3-6-3-6 3V21Z" fill="#C8553D" stroke="#7A2D1E" stroke-width="2.4"/><rect x="21" y="28" width="22" height="10" rx="2" fill="#F4D35E"/></svg>`
  },
  {
    id: 'plastic-fork',
    name: 'Disposable Plastic Fork',
    bin: 'reduce',
    correctMsg: 'Great improvement! If we bring metal utensils instead of disposable cutlery, our park stays cleaner.',
    wrongHint: 'Single-use plastic cutlery is too lightweight to recycle—choose reusable utensils to Reduce!',
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M24 10v14a8 8 0 0 0 16 0V10M29 10v13M35 10v13M32 32v23" stroke="#52606D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  }
];
