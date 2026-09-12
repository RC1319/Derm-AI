export interface Remedy {
  id: string;
  name: string;
  category: "acne" | "eczema" | "psoriasis" | "sunburn" | "irritation" | "barrier";
  categoryLabel: string;
  tagline: string;
  rating: number;
  preparationTime: string;
  difficulty: "Easy" | "Moderate" | "Quick";
  imageBg: string;
  ingredients: { item: string; amount: string; purpose: string }[];
  steps: string[];
  scientificBenefits: string[];
  precautions: string[];
  bestFor: string;
  contraindications?: string;
}

export const CATEGORIES = [
  { id: "all", label: "All Remedies", icon: "Sparkles" },
  { id: "acne", label: "Acne & Blemishes", icon: "Flame" },
  { id: "eczema", label: "Eczema & Dryness", icon: "Droplets" },
  { id: "psoriasis", label: "Psoriasis & Flaking", icon: "Layers" },
  { id: "sunburn", label: "Sunburn & UV Recovery", icon: "Sun" },
  { id: "irritation", label: "Rashes & Irritation", icon: "ShieldAlert" },
  { id: "barrier", label: "Barrier Repair & Anti-Aging", icon: "ShieldCheck" },
] as const;

export const NATURAL_REMEDIES: Remedy[] = [
  {
    id: "aloe-vera-soothe",
    name: "Pure Cold-Pressed Aloe Vera Gel",
    category: "sunburn",
    categoryLabel: "Sunburn & UV Recovery",
    tagline: "Instant cellular hydration, cooling relief & erythema reduction",
    rating: 4.9,
    preparationTime: "2 mins",
    difficulty: "Easy",
    imageBg: "from-emerald-500/20 to-teal-500/20",
    ingredients: [
      { item: "Fresh Aloe Vera Leaf Gel (or 99% pure gel)", amount: "2 tablespoons", purpose: "Active acemannan & glycoprotein cooling agent" },
      { item: "Pure Vitamin E Oil", amount: "3 drops (optional)", purpose: "Lipid barrier antioxidant support" },
    ],
    steps: [
      "Scoop clear inner gel from an organic aloe leaf (avoid yellow latex near rind).",
      "Chill the gel in refrigerator for 15-20 minutes for maximum anti-inflammatory cooling.",
      "Gently pat onto clean, sunburnt or irritated skin without aggressive rubbing.",
      "Allow to air-dry naturally; reapply every 3-4 hours as needed.",
    ],
    scientificBenefits: [
      "Rich in Acemannan (polysaccharide) that accelerates skin re-epithelialization.",
      "Contains bradykinase enzyme which reduces excessive vascular inflammation.",
      "Provides natural humectant hydration without clogging sebaceous pores.",
    ],
    precautions: [
      "Perform a 15-minute patch test on the inner wrist if you have onion/garlic allergies.",
      "Do not apply to deep, open bleeding wounds.",
    ],
    bestFor: "Mild to moderate UV sunburn, thermal redness, irritated post-procedure skin.",
  },
  {
    id: "colloidal-oatmeal-bath",
    name: "Colloidal Oatmeal Anti-Pruritic Soak",
    category: "eczema",
    categoryLabel: "Eczema & Dryness",
    tagline: "Clinically proven barrier defense & intense anti-itch relief",
    rating: 4.95,
    preparationTime: "5 mins",
    difficulty: "Easy",
    imageBg: "from-amber-500/20 to-orange-500/20",
    ingredients: [
      { item: "Finely ground Colloidal Oatmeal (Avena Sativa)", amount: "1 cup (or 2 tbsp for paste)", purpose: "Avenanthramide anti-inflammatory compounds" },
      { item: "Lukewarm distilled water", amount: "1 bath (or 1/4 cup)", purpose: "Gentle solvent without thermal irritation" },
      { item: "Raw Organic Jojoba Oil", amount: "1 teaspoon (optional)", purpose: "Biomimetic sebum replenishment" },
    ],
    steps: [
      "For a bath: sprinkle finely ground colloidal oatmeal into lukewarm running water and stir until milky.",
      "Soak for 10-15 minutes (avoid hot water as it strips natural skin lipids).",
      "For spot-treatment: mix oatmeal with lukewarm water to form a smooth paste and apply to itchy plaques for 15 mins.",
      "Gently pat dry with a soft microfiber towel and lock in moisture immediately with a ceramide cream or pure jojoba.",
    ],
    scientificBenefits: [
      "Avenanthramides selectively inhibit NF-κB inflammatory signaling in keratinocytes.",
      "Forms an occlusive hydrophilic gel layer that locks moisture into the stratum corneum.",
      "Buffers skin surface pH to its optimal mildly acidic state (4.5 - 5.5).",
    ],
    precautions: [
      "Water should never be steaming hot — excessive heat triggers histamine release.",
      "Pat skin dry gently; avoid aggressive towel friction.",
    ],
    bestFor: "Atopic dermatitis flare-ups, severe dry itching, contact dermatitis, winter scaling.",
  },
  {
    id: "tea-tree-spot-treatment",
    name: "Diluted Tea Tree & Jojoba Clarifying Serum",
    category: "acne",
    categoryLabel: "Acne & Blemishes",
    tagline: "Natural antimicrobial targeting Propionibacterium acnes",
    rating: 4.8,
    preparationTime: "2 mins",
    difficulty: "Quick",
    imageBg: "from-green-500/20 to-emerald-500/20",
    ingredients: [
      { item: "100% Pure Organic Melaleuca (Tea Tree) Essential Oil", amount: "1-2 drops", purpose: "Terpinen-4-ol broad-spectrum antimicrobial" },
      { item: "Cold-Pressed Jojoba or Rosehip Carrier Oil", amount: "12 drops (approx. 1 tsp)", purpose: "Safe 2.5-5% dilution and non-comedogenic carrier" },
    ],
    steps: [
      "Never apply 100% pure undiluted tea tree directly to raw skin.",
      "Mix 1-2 drops of Tea Tree oil into 1 teaspoon of Jojoba oil in a sterile glass dropper.",
      "Using a clean cotton swab, dab directly onto active blemishes and whiteheads after evening cleansing.",
      "Leave on overnight and cleanse thoroughly in the morning with a gentle foaming cleanser.",
    ],
    scientificBenefits: [
      "Terpinen-4-ol disrupts bacterial cell membrane integrity of C. acnes.",
      "Clinical trials show 5% tea tree oil is comparable to 5% benzoyl peroxide with fewer drying side effects.",
      "Reduces papule and pustule counts while accelerating blemish resolution.",
    ],
    precautions: [
      "Always dilute in a carrier oil — undiluted essential oils can cause severe allergic contact dermatitis.",
      "Avoid eye contour area and mucous membranes.",
    ],
    bestFor: "Inflammatory acne, hormonal breakouts, clogged comedones, oily T-zone spots.",
  },
  {
    id: "turmeric-honey-antiinflammatory-mask",
    name: "Golden Turmeric & Raw Manuka Honey Mask",
    category: "psoriasis",
    categoryLabel: "Psoriasis & Flaking",
    tagline: "Powerful antioxidant curcumin & methylglyoxal cellular repair",
    rating: 4.85,
    preparationTime: "5 mins",
    difficulty: "Moderate",
    imageBg: "from-yellow-500/20 to-amber-500/20",
    ingredients: [
      { item: "Organic Turmeric Root Powder (Curcuma Longa)", amount: "1/2 teaspoon", purpose: "Curcumin polyphenol NF-κB inhibitor" },
      { item: "Raw Organic Manuka or Wildflower Honey (UMF 10+)", amount: "1 tablespoon", purpose: "Methylglyoxal antibacterial & osmotic humectant" },
      { item: "Plain Greek Yogurt or Oat Milk", amount: "1 teaspoon", purpose: "Lactic acid micro-exfoliation & cooling" },
    ],
    steps: [
      "Blend turmeric, raw honey, and yogurt in a small ceramic bowl until homogenous.",
      "Apply an even layer over cleansed plaques or inflamed facial/body areas.",
      "Leave on for 15-20 minutes while avoiding active sunlight.",
      "Rinse with lukewarm water and a soft cloth (use an oil cleanser if slight yellow tint remains).",
    ],
    scientificBenefits: [
      "Curcumin downregulates pro-inflammatory cytokines TNF-alpha, IL-17, and IL-22.",
      "Raw honey provides non-peroxide antibacterial properties and stimulates collagen synthesis.",
      "Assists in softening hyperkeratotic scales and reducing plaque thickness.",
    ],
    precautions: [
      "Turmeric can temporarily stain fair skin and light-colored fabrics.",
      "Perform a patch test to rule out pollen or spice sensitivities.",
    ],
    bestFor: "Plaque psoriasis patches, persistent redness, dull uneven post-inflammatory marks.",
  },
  {
    id: "chamomile-green-tea-compress",
    name: "Antioxidant Green Tea & Chamomile Cold Compress",
    category: "irritation",
    categoryLabel: "Rashes & Irritation",
    tagline: "EGCG polyphenols & bisabolol vasoconstrictive redness relief",
    rating: 4.9,
    preparationTime: "10 mins",
    difficulty: "Easy",
    imageBg: "from-teal-500/20 to-cyan-500/20",
    ingredients: [
      { item: "Organic Green Tea Bags (Rich in EGCG)", amount: "2 bags", purpose: "Epigallocatechin gallate antioxidant" },
      { item: "Whole Chamomile Flower Infusion", amount: "1 bag / 1 tbsp", purpose: "Chamazulene & Bisabolol calming actives" },
      { item: "Distilled Ice Water", amount: "1 cup", purpose: "Vasoconstriction and swelling relief" },
    ],
    steps: [
      "Steep green tea and chamomile in 1/2 cup boiling water for 5 minutes to extract active bioflavonoids.",
      "Add ice water and refrigerate until thoroughly chilled (40°F / 4°C).",
      "Submerge sterile cotton pads or sterile gauze into the liquid.",
      "Rest cold compress over puffy, irritated, or rosacea-prone skin for 10-15 minutes.",
    ],
    scientificBenefits: [
      "EGCG inhibits UV-induced cellular DNA oxidation and cellular stress cascades.",
      "Bisabolol directly suppresses leukotriene B4 production to relieve burning sensations.",
      "Cold temperature contracts superficial dermal capillaries, diminishing erythema.",
    ],
    precautions: [
      "Use fresh brew within 24 hours; do not store prolonged unpreserved botanical waters.",
      "Discard immediately if signs of mold or cloudiness appear.",
    ],
    bestFor: "Rosacea flushing, under-eye puffiness, razor burn, insect bites, post-sun heat.",
  },
  {
    id: "rosehip-ceramide-barrier-elixir",
    name: "Cold-Pressed Rosehip & Squalane Lipid Elixir",
    category: "barrier",
    categoryLabel: "Barrier Repair & Anti-Aging",
    tagline: "Pro-Vitamin A trans-retinoic acid & essential fatty acid renewal",
    rating: 4.92,
    preparationTime: "1 min",
    difficulty: "Quick",
    imageBg: "from-rose-500/20 to-pink-500/20",
    ingredients: [
      { item: "Unrefined Cold-Pressed Rosehip Seed Oil", amount: "4 drops", purpose: "Linoleic acid (omega-6), alpha-linolenic acid (omega-3)" },
      { item: "Plant-Derived Sugarcane Squalane", amount: "3 drops", purpose: "Skin-identical lipid preventing transepidermal water loss" },
    ],
    steps: [
      "Cleanse and hydrate face with a gentle hydrating mist or damp skin.",
      "Warm 3-5 drops of the blend between clean palms.",
      "Press gently into face, neck, and affected barrier-compromised zones as the final PM routine step.",
      "Use nightly to rebuild lipid bilayers and accelerate scar repair.",
    ],
    scientificBenefits: [
      "High natural ratio of Linoleic acid replenishes ceramide EOS complexes in the stratum corneum.",
      "Natural carotenoids and tocopherols neutralize free radicals and promote cellular turnover.",
      "Improves micro-elasticity and reduces transepidermal water loss (TEWL) by up to 35%.",
    ],
    precautions: [
      "Store in a dark, amber glass bottle away from direct sunlight to prevent oxidation.",
      "Avoid if dealing with fungal acne (Malassezia folliculitis).",
    ],
    bestFor: "Compromised skin barrier, fine lines, post-acne pigmentation, peeling from over-exfoliation.",
  },
];

export const HOLISTIC_NUTRITION_GUIDE = [
  {
    title: "Skin-Regenerating Superfoods",
    icon: "HeartPulse",
    description: "Bioactive nutrients that build resilient cellular membranes and combat systemic inflammation.",
    foods: [
      { name: "Wild-Caught Salmon & Mackerel", benefit: "High in EPA/DHA Omega-3s that decrease inflammatory leukotriene production." },
      { name: "Wild Blueberries & Dark Berries", benefit: "Dense anthocyanins and Vitamin C essential for collagen synthesis." },
      { name: "Raw Walnuts & Flaxseeds", benefit: "Plant-based ALA fatty acids that reinforce dermal lipid structures." },
      { name: "Fermented Foods (Kefir, Kimchi)", benefit: "Optimizes gut-skin microbiome axis, directly reducing eczema and acne severity." },
      { name: "Organic Bone Broth or Tremella Mushroom", benefit: "Bioavailable amino acids (glycine, proline) for rapid dermis repair." },
    ]
  },
  {
    title: "Inflammatory Triggers to Moderate",
    icon: "AlertOctagon",
    description: "Common dietary elements that spike IGF-1, insulin, and trigger systemic dermatological flare-ups.",
    foods: [
      { name: "High-Glycemic Refined Sugars", benefit: "Triggers advanced glycation end-products (AGEs) and spikes sebum production." },
      { name: "Conventional Skim Dairy", benefit: "High androgen content and whey fractions linked to inflammatory cystic acne." },
      { name: "Trans-Fats & Refined Seed Oils", benefit: "Elevates arachidonic acid cascade, worsening psoriasis and eczema redness." },
      { name: "Excess Alcohol & Dehydration", benefit: "Depletes Vitamin A, dilates micro-capillaries, and exacerbates rosacea." },
    ]
  },
  {
    title: "Daily DermAI Lifestyle Habits",
    icon: "SunDim",
    description: "Clinically backed lifestyle protocols to maintain peak barrier defense year-round.",
    foods: [
      { name: "Broad-Spectrum SPF 50+ Daily", benefit: "Prevents 90% of photoaging, cellular mutations, and melanoma risk factors." },
      { name: "Hydration with Electrolytes", benefit: "Maintains optimal turgor pressure and toxin clearance in epidermal layers." },
      { name: "7-8 Hours Restorative Sleep", benefit: "Peak growth hormone (GH) secretion occurs during NREM sleep for cellular renewal." },
      { name: "Stress Reduction (Breathwork & Yoga)", benefit: "Lowers serum cortisol, preventing stress-induced barrier breakdown and hives." },
    ]
  }
];

export const DERMATOLOGY_EMERGENCY_RULES = [
  { letter: "A", name: "Asymmetry", desc: "One half of the mole or spot does not match the other half." },
  { letter: "B", name: "Border", desc: "Edges are irregular, ragged, notched, or blurred." },
  { letter: "C", name: "Color", desc: "The color is not uniform across the lesion; shades of black, brown, red, white or blue appear." },
  { letter: "D", name: "Diameter", desc: "The spot is larger than 6mm across (approx. size of a pencil eraser), though melanomas can be smaller." },
  { letter: "E", name: "Evolving", desc: "The mole is changing in size, shape, elevation, color, or exhibits new symptoms like bleeding or itching." }
];
