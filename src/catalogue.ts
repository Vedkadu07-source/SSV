export type CategorySlug = "pipes" | "pipe-fittings" | "water-tanks" | "pp-ropes";

export type ProductPhotograph = { src: string; alt: string; width: number; height: number };
type Specification = { label: string; value: string };

type ProductContent = {
  navigationLabel?: string;
  heroDescription?: string;
  keyFeatures?: readonly string[];
  availableFittings?: readonly string[];
  description?: string;
  specifications?: readonly Specification[];
  applications?: readonly string[];
  images?: readonly ProductPhotograph[];
  relatedIds?: readonly string[];
  variants?: readonly Product[];
  catalogueOnly?: boolean;
  readiness: "pending" | "partial" | "verified";
};

export type Product = ProductContent & {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
};

export type ProductCategory = {
  slug: CategorySlug;
  name: "Pipes" | "Pipe Fittings" | "Water Tanks" | "PP Ropes";
  description: string;
  visual: "pipe" | "fitting" | "other";
  homepage: { title: string; description?: string; action: string };
  items: readonly Product[];
};

function product(category: CategorySlug) {
  return (id: string, name: string, options: Partial<ProductContent> & { slug?: string } = {}): Product => ({
    id,
    slug: id,
    name,
    category,
    readiness: "pending",
    ...options,
  });
}

const pipe = product("pipes");
const fitting = product("pipe-fittings");
const tank = product("water-tanks");
const rope = product("pp-ropes");

function tankCapacities(litres: readonly number[]): Partial<ProductContent> {
  return {
    readiness: "partial",
    specifications: [{ label: "Available capacities", value: `${litres.join(", ")} L` }],
  };
}

function fittingSpecifications(sizeRange = "Pending verification"): readonly Specification[] {
  return [
    { label: "Material / Grade", value: "Pending verification" },
    { label: "Size Range", value: sizeRange },
    { label: "Pressure / Class", value: "Pending verification" },
    { label: "Applicable Standard", value: "Pending verification" },
    { label: "Colour / Identification", value: "Pending verification" },
  ];
}

export const catalogue: readonly ProductCategory[] = [
  {
    slug: "pipes",
    name: "Pipes",
    description: "Pipe product groups for varied system requirements.",
    visual: "pipe",
    homepage: { title: "Reliable pipe systems for varied applications.", description: "Seven product categories", action: "Explore pipes" },
    items: [
      pipe("hdpe-pipes", "HDPE Pipes", {
        readiness: "partial",
        heroDescription: "HDPE pipes for water transportation and distribution.",
        description: "High-quality HDPE (High-Density Polyethylene) pipes designed for efficient water transportation and distribution. These pipes offer excellent strength, flexibility and corrosion resistance, making them suitable for agricultural, residential and industrial applications.",
        keyFeatures: [
          "High Strength and Durability",
          "Excellent Flexibility",
          "Corrosion Resistant",
          "Leak-Resistant Performance",
          "Long Service Life",
        ],
        applications: [
          "Water Supply",
          "Agriculture",
          "Irrigation",
          "Industrial Piping Systems",
        ],
        specifications: [
          { label: "Material / Grade", value: "High-Density Polyethylene (HDPE), grade pending verification" },
          { label: "Size Range", value: "20mm–200mm" },
          { label: "Pressure / Class", value: "Pending verification" },
          { label: "Applicable Standard", value: "Pending verification" },
          { label: "Colour / Identification", value: "Pending verification" },
        ],
        images: [{ src: "/assets/products/pipes/HDPE%20pipes.webp", alt: "Black pipes with blue stripes shown in coils, straight lengths and bundles.", width: 1254, height: 1254 }],
      }),
      pipe("mdpe-pipes", "MDPE Pipes", {
        images: [{ src: "/assets/products/pipes/MDPE%20pipes.webp", alt: "Blue pipe coils tied with black straps, shown upright and stacked.", width: 1278, height: 1230 }],
      }),
      pipe("sprinkler-pipes", "HDPE Sprinkler Pipes", {
        slug: "hdpe-sprinkler-pipes",
        navigationLabel: "Sprinkler Pipes",
        readiness: "partial",
        heroDescription: "HDPE sprinkler pipes for agricultural irrigation and uniform water distribution.",
        description: "High-quality HDPE sprinkler pipes designed for efficient agricultural irrigation and uniform water distribution. Manufactured for strength, flexibility and durability, these pipes provide reliable performance in various farming and irrigation applications.",
        keyFeatures: [
          "High Strength & Durability",
          "Excellent Flexibility",
          "Corrosion Resistant",
          "Easy Installation",
          "Reliable Water Flow",
        ],
        applications: [
          "Agricultural Irrigation",
          "Sprinkler Systems",
          "Farm Water Distribution",
        ],
        specifications: [
          { label: "Material / Grade", value: "HDPE, grade pending verification" },
          { label: "Size Range", value: "63mm–110mm" },
          { label: "Pressure / Class", value: "Class 1–4" },
          { label: "Applicable Standard", value: "Pending verification" },
          { label: "Colour / Identification", value: "Pending verification" },
        ],
        images: [{ src: "/assets/products/pipes/HDPE%20sprinkler%20pipes%20.webp", alt: "Black sprinkler pipe sections with threaded couplings and clasp connections.", width: 1600, height: 766 }],
      }),
      pipe("plb-duct-pipes", "HDPE PLB Duct Pipes", {
        slug: "hdpe-plb-duct-pipes",
        navigationLabel: "PLB Duct Pipes",
        readiness: "partial",
        heroDescription: "Permanently lubricated HDPE ducts for underground fiber and telecom cables.",
        description: "High-quality permanently lubricated (PLB) HDPE duct pipes designed for safe underground housing and smooth pulling of optical fiber and telecom cables. Manufactured with a low-friction inner silicone layer and high crush resistance, these color-coded ducts provide reliable long-term cable protection across infrastructure projects.",
        keyFeatures: [
          "Permanently Lubricated Inner Surface for Easy Cable Pulling",
          "High Crush & Impact Resistance",
          "Weather, UV & Corrosion Resistant",
          "Multi-Color Options for Easy Line Identification",
          "Flexible & Available in Long Coils for Fast Installation",
        ],
        applications: [
          "Optical Fiber Networks",
          "Telecom & Broadband Cabling",
          "Underground Power & Signal Ducting",
          "Smart City Infrastructure",
        ],
        specifications: [
          { label: "Material / Grade", value: "HDPE, grade pending verification" },
          { label: "Size Range", value: "20mm–200mm" },
          { label: "Pressure / Class", value: "Pending verification" },
          { label: "Applicable Standard", value: "Pending verification" },
          { label: "Colour / Identification", value: "Multiple colours; exact colour schedule pending verification" },
        ],
        images: [{ src: "/assets/products/pipes/HDPE%20PLB%20DUCT%20PIPES.webp", alt: "Multicoloured ducts in straight lengths and tied coils, with cut ends showing the lining.", width: 1278, height: 1230 }],
      }),
      pipe("pe-gas-pipes", "PE Gas Pipes", {
        readiness: "partial",
        heroDescription: "Polyethylene gas pipes for underground natural gas and LPG distribution.",
        description: "High-quality yellow polyethylene (PE) gas pipes designed for safe, leak-proof underground distribution of natural gas and LPG. Manufactured for superior crack resistance, flexibility, and long-term durability, these pipes ensure reliable performance across city gas and industrial piping networks.",
        keyFeatures: [
          "High-Visibility Yellow Color for Easy Underground Identification",
          "Leak-Proof Fusion Jointing & High Pressure Safety",
          "Excellent Resistance to Slow Crack Growth & Impact",
          "Corrosion, Chemical & Weather Resistant",
          "Flexible Long Coils for Faster Installation & Fewer Joints",
        ],
        applications: [
          "City Gas Distribution (CGD)",
          "Piped Natural Gas (PNG) Networks",
          "Industrial Gas Supply",
          "Underground Fuel Piping",
        ],
        specifications: [
          { label: "Material / Grade", value: "Polyethylene (PE), grade pending verification" },
          { label: "Size Range", value: "20mm–200mm" },
          { label: "Pressure / Class", value: "Pending verification" },
          { label: "Applicable Standard", value: "Pending verification" },
          { label: "Colour / Identification", value: "Yellow, as specified in supplied description" },
        ],
        images: [{ src: "/assets/products/pipes/pe%20gas%20PIPES.webp", alt: "Yellow gas pipe coils shown upright, stacked and lying flat.", width: 1254, height: 1254 }],
      }),
      pipe("ppr-c-pipes", "PPR-C Pipes", {
        slug: "ppr-pipes",
        readiness: "partial",
        heroDescription: "Heat-fusion pipes for hot and cold water plumbing.",
        description: "High-quality Polypropylene Random Copolymer (PPR-C) pipes designed for safe, hygienic hot and cold water supply systems. Manufactured for high temperature resistance, leak-proof heat fusion joints, and long service life, these pipes deliver reliable performance across residential, commercial, and industrial plumbing networks.",
        keyFeatures: [
          "Suitable for Both Hot & Cold Water Supply",
          "Non-Toxic, Food-Grade & Hygienic Inner Surface",
          "Leak-Proof Heat Fusion Jointing",
          "Corrosion, Scaling & Chemical Resistant",
          "Low Thermal Conductivity & Noise Reduction",
        ],
        applications: [
          "Residential & Commercial Plumbing",
          "Hot & Cold Water Distribution",
          "HVAC & Chilled Water Systems",
          "Industrial Fluid Transport",
        ],
        specifications: [
          { label: "Material / Grade", value: "Polypropylene Random Copolymer (PPR-C), grade pending verification" },
          { label: "Size Range", value: "20mm–200mm" },
          { label: "Pressure / Class", value: "Pending verification" },
          { label: "Applicable Standard", value: "Pending verification" },
          { label: "Colour / Identification", value: "Pending verification" },
        ],
        images: [{ src: "/assets/products/pipes/PPR%20pipes%20.webp", alt: "Green straight pipes alongside tees, threaded fittings and a red-handled valve.", width: 1254, height: 1254 }],
      }),
      pipe("g-pvc-pipes", "G PVC Pipes", {
        variants: [
          pipe("mayur-ruftuff", "Mayur Ruftuff"),
          pipe("mayur-premium", "Mayur Premium"),
          pipe("mayur-plus", "Mayur Plus"),
          pipe("mayur-foam", "Mayur Foam"),
          pipe("mayur-zebra", "Mayur Zebra"),
          pipe("mayur-black", "Mayur Black"),
          pipe("mayur-braided", "Mayur Braided"),
        ],
      }),
      pipe("garden-pipes", "Garden Pipes", { catalogueOnly: true }),
    ],
  },
  {
    slug: "pipe-fittings",
    name: "Pipe Fittings",
    description: "Seven fitting groups organised by connection type.",
    visual: "fitting",
    homepage: { title: "Connections designed to complete the system.", description: "Seven fitting categories", action: "Explore fittings" },
    items: [
      fitting("hdpe-butt-fusion-joints", "HDPE Butt Fusion Fittings", {
        slug: "hdpe-butt-fusion-fittings", navigationLabel: "HDPE Butt-fusion Joints",
        readiness: "partial",
        heroDescription: "Injection-molded fittings for butt-fusion pipeline connections.",
        description: "High-quality injection-molded HDPE butt-fusion fittings designed for strong, seamless, and leak-proof pipeline connections. Manufactured for high pressure resistance, durability, and chemical stability, these fittings ensure long-lasting performance across water, gas, and industrial piping networks.",
        keyFeatures: [
          "Homogeneous & Leak-Proof Butt-Fusion Jointing",
          "High Mechanical Strength & Pressure Resistance",
          "Corrosion, Chemical & UV Resistant",
          "Smooth Inner Bore for Uninterrupted Flow",
          "Long Service Life with Minimal Maintenance",
        ],
        applications: [
          "Water Supply Networks",
          "Agricultural Irrigation",
          "Industrial Piping",
          "Sewerage Systems",
          "Gas Distribution",
        ],
        availableFittings: [
          "HDPE Elbow",
          "HDPE Tee",
          "HDPE Reducing Tee",
          "HDPE Reducer",
          "HDPE Long Neck (Stub End)",
          "HDPE Long Neck With Flange",
          "HDPE Tail Piece With Flange",
          "HDPE Slip On Flange",
          "HDPE Blind Flange",
          "HDPE End Cap",
        ],
        specifications: fittingSpecifications("20mm–200mm"),
        images: [{ src: "/assets/products/pipe-fittings/HDPE%20butt%20fusion%20fittings.webp", alt: "HDPE Butt-Fusion Fittings product sheet showing multiple fitting types.", width: 1231, height: 1277 }],
      }),
      fitting("hdpe-spigot-fittings", "HDPE Spigot Fittings", {
        readiness: "partial",
        heroDescription: "Long spigot fittings for butt-fusion and electro-fusion connections.",
        description: "High-quality injection-molded HDPE long spigot fittings designed for both butt-fusion and electro-fusion pipeline connections. Manufactured for superior mechanical strength, flexibility, and leak-proof performance, these fittings ensure reliable long-term durability across water, gas, and industrial piping networks.",
        keyFeatures: [
          "Extended Spigot Length for Butt-Fusion & Electro-Fusion Jointing",
          "High Pressure Resistance & Structural Strength",
          "Corrosion, Chemical & UV Resistant",
          "Smooth Inner Surface for Optimal Flow Efficiency",
          "Leak-Proof Joints with Minimal Maintenance",
        ],
        applications: [
          "Water Supply Networks",
          "Gas Distribution",
          "Agricultural Irrigation",
          "Industrial Pipelines",
          "Sewerage Systems",
        ],
        availableFittings: [
          "HDPE Spigot Elbow",
          "HDPE Spigot Bends 45°",
          "HDPE Spigot Tee",
          "HDPE Spigot Cross Tee",
          "HDPE Spigot Reducer",
          "HDPE Spigot Tail Piece",
          "HDPE Spigot End Cap",
        ],
        specifications: fittingSpecifications("20mm–200mm"),
        images: [{ src: "/assets/products/pipe-fittings/HDPE%20SPIGOT%20FITTINGS.webp", alt: "HDPE Spigot Fittings product sheet showing multiple fitting types.", width: 1213, height: 1297 }],
      }),
      fitting("hdpe-fabricated-fittings", "Fabricated HDPE Fittings", {
        slug: "fabricated-hdpe-fittings", navigationLabel: "HDPE Fabricated Fittings",
        readiness: "partial",
        heroDescription: "Fabricated tees, elbows, Y fittings and four-way fittings.",
        description: "Pending verification",
        availableFittings: [
          "HDPE Fabricated Tee",
          "HDPE Fabricated Elbow (90°)",
          "HDPE Fabricated Elbow (11.25°, 22.50°, 30°, 45°, 60°)",
          "HDPE Fabricated Y",
          "HDPE Fabricated Four Way (Cross Tee)",
        ],
        specifications: fittingSpecifications(),
        images: [{ src: "/assets/products/pipe-fittings/HDPE%20Fabricated%20fittings.webp", alt: "HDPE Fabricated Fittings product sheet showing multiple fitting types.", width: 1212, height: 1297 }],
      }),
      fitting("electro-fusion-fittings", "Electrofusion Fittings", {
        slug: "electrofusion-fittings", navigationLabel: "Electro-fusion Fittings",
        readiness: "partial",
        heroDescription: "HDPE fittings with embedded heating coils for electrofusion jointing.",
        description: "High-quality HDPE electrofusion fittings with embedded heating coils designed for fast, automated, and completely leak-proof pipeline jointing. Manufactured for superior pressure resistance, precision, and long-term durability, these fittings deliver reliable performance across gas, water, and industrial piping systems.",
        keyFeatures: [
          "Built-in Heating Coils for Strong, Automated Fusion Joints",
          "100% Leak-Proof & High Pressure Resistance",
          "Easy Installation in Tight Spaces & Pipeline Repairs",
          "Corrosion, Chemical & UV Resistant",
          "Long Service Life with Consistent Joint Quality",
        ],
        applications: [
          "City Gas Distribution (CGD)",
          "Water Supply Networks",
          "Industrial Piping",
          "Pipeline Repairs",
          "Sewerage Systems",
        ],
        availableFittings: [
          "Electrofusion Coupler",
          "Electrofusion Elbow 90°",
          "Electrofusion Elbow 45° Kit",
          "Electrofusion Tee",
          "Electrofusion Reducing Tee Kit",
          "Electrofusion Reducer",
          "Electrofusion Reducing Kit",
          "Electrofusion End Cap",
          "Electrofusion Saddle",
          "Electrofusion Higher Size Saddle",
        ],
        specifications: fittingSpecifications("20mm–200mm"),
        images: [{ src: "/assets/products/pipe-fittings/Electro%20fusion%20fittings.webp", alt: "Electrofusion Fittings product sheet showing multiple fitting types.", width: 1212, height: 1297 }],
      }),
      fitting("compression-fittings", "PP Compression Fittings", {
        slug: "pp-compression-fittings", navigationLabel: "Compression Fittings",
        readiness: "partial",
        heroDescription: "Polypropylene compression fittings for mechanical jointing of HDPE and MDPE pipes.",
        description: "High-quality polypropylene (PP) compression fittings designed for quick, tool-free, and leak-proof jointing of HDPE and MDPE pipes. Manufactured for high pressure resistance, durability, and easy assembly, these fittings provide reliable performance across water supply, agriculture, and plumbing networks.",
        keyFeatures: [
          "Quick & Easy Mechanical Installation (No Welding Required)",
          "100% Leak-Proof Seal with High Pressure Resistance",
          "Corrosion, Chemical & UV Resistant",
          "Reusable & Easy to Dismantle for Maintenance",
          "Available with Precision Plastic & Brass/SS Threads",
        ],
        applications: [
          "Drinking Water Supply",
          "Agricultural & Drip Irrigation",
          "Domestic Plumbing",
          "Industrial Water Lines",
        ],
        availableFittings: [
          "Coupler",
          "90° Plain Elbow",
          "Equal Tee",
          "Male Thread Adapter",
          "Female Thread Adapter",
          "Male Thread Adapter Elbow",
          "Female Thread Adapter Elbow",
          "Male Thread Adapter Tee",
          "MTA Brass/SS",
          "End Cap",
        ],
        specifications: fittingSpecifications("20mm–200mm"),
        images: [{ src: "/assets/products/pipe-fittings/Compression%20fittings.webp", alt: "PP Compression Fittings product sheet showing multiple fitting types.", width: 1213, height: 1296 }],
      }),
      fitting("sprinkler-pipe-fittings", "Sprinkler Pipe Fittings", {
        readiness: "partial",
        heroDescription: "Quick-connect HDPE fittings for agricultural sprinkler systems.",
        description: "High-quality HDPE sprinkler pipe fittings designed for quick-connect, leak-proof agricultural irrigation systems. Manufactured for high strength, weather resistance, and effortless field assembly, these fittings ensure uniform water distribution and reliable performance across all farming applications.",
        keyFeatures: [
          "Quick-Connect Design for Easy Installation & Shifting",
          "Leak-Proof Sealing with High-Grade Rubber Rings",
          "High Impact Strength & Durability",
          "UV, Weather & Corrosion Resistant",
          "Smooth Water Flow with Minimal Pressure Loss",
        ],
        applications: [
          "Agricultural Irrigation",
          "Farm Sprinkler Systems",
          "Horticulture",
          "Turf Watering",
        ],
        availableFittings: [
          "Sprinkler Bend",
          "Sprinkler Tee",
          "Sprinkler End Cap",
          "Pump Connecting Nozzle",
          "Rubber Ring",
        ],
        specifications: fittingSpecifications("20mm–200mm"),
        images: [{ src: "/assets/products/pipe-fittings/Sprikler%20pipe%20fittings.webp", alt: "Sprinkler Pipe Fittings product sheet showing multiple fitting types.", width: 1205, height: 1306 }],
      }),
      fitting("ppr-c-pipe-fittings", "PPR-C Pipe Fittings", {
        slug: "ppr-pipe-fittings",
        readiness: "partial",
        heroDescription: "Heat-fusion fittings for hot and cold water plumbing.",
        description: "High-quality Polypropylene Random Copolymer (PPR-C) pipe fittings designed for strong, hygienic, and leak-proof hot and cold water plumbing connections. Manufactured for high temperature resistance, durability, and seamless heat-fusion jointing, these fittings ensure reliable performance across residential, commercial, and industrial piping networks.",
        keyFeatures: [
          "Suitable for Both Hot & Cold Water Systems",
          "100% Leak-Proof Heat Fusion Jointing",
          "Non-Toxic, Food-Grade & Hygienic Material",
          "Corrosion, Scaling & Chemical Resistant",
          "High Pressure Resistance & Long Service Life",
        ],
        applications: [
          "Residential & Commercial Plumbing",
          "Hot & Cold Water Distribution",
          "HVAC & Chilled Water Systems",
          "Industrial Fluid Transport",
        ],
        availableFittings: [
          "Coupling",
          "Elbow 90°",
          "Elbow 45°",
          "Reducing Elbow",
          "Reducing Tee",
          "Reducer",
          "Flange Core (Stub End)",
          "Slip-on (PPR Flanges)",
          "Slip-on (PPR-C Steel Inlay Flange)",
        ],
        specifications: fittingSpecifications("20mm–200mm"),
        images: [{ src: "/assets/products/pipe-fittings/PPR%20pipe%20fittings.webp", alt: "PPR-C Pipe Fittings product sheet showing multiple fitting types.", width: 1212, height: 1297 }],
      }),
    ],
  },
  {
    slug: "water-tanks",
    name: "Water Tanks",
    description: "A dedicated category for SSV water tank products.",
    visual: "other",
    homepage: { title: "Water tanks within the SSV product portfolio.", action: "Explore water tanks" },
    items: [
      tank("overhead-vertical-water-tank", "Overhead Vertical Water Tank", tankCapacities([300, 500, 750, 1000, 1500, 2000, 3000, 5000])),
      tank("loft-tank", "Loft Tank", tankCapacities([300, 500, 725, 1000])),
      tank("underground-water-tank", "Underground Water Tank", tankCapacities([500, 1000, 2000])),
      tank("water-storage-tanks", "Water Tanks", { catalogueOnly: true }),
    ],
  },
  {
    slug: "pp-ropes",
    name: "PP Ropes",
    description: "A dedicated category for SSV PP rope products.",
    visual: "other",
    homepage: { title: "PP ropes for relevant customer requirements.", action: "Explore PP ropes" },
    items: [rope("pp-ropes-product", "PP Ropes", { catalogueOnly: true })],
  },
];

export const cataloguePath = ({ slug }: { slug: string }) => `/products/${slug}`;

export const catalogueProducts = catalogue.flatMap((category) =>
  category.items.flatMap((item) => [item, ...(item.variants ?? [])]),
);
