export type CategorySlug = "pipes" | "pipe-fittings" | "water-tanks" | "pp-ropes";

export type ProductPhotograph = { src: string; alt: string; width: number; height: number };
type Specification = { label: string; value: string };

type ProductContent = {
  navigationLabel?: string;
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

export const catalogue: readonly ProductCategory[] = [
  {
    slug: "pipes",
    name: "Pipes",
    description: "Pipe product groups for varied system requirements.",
    visual: "pipe",
    homepage: { title: "Reliable pipe systems for varied applications.", description: "Seven product categories", action: "Explore pipes" },
    items: [
      pipe("hdpe-pipes", "HDPE Pipes"),
      pipe("mdpe-pipes", "MDPE Pipes"),
      pipe("sprinkler-pipes", "HDPE Sprinkler Pipes", { slug: "hdpe-sprinkler-pipes", navigationLabel: "Sprinkler Pipes" }),
      pipe("plb-duct-pipes", "HDPE PLB Duct Pipes", { slug: "hdpe-plb-duct-pipes", navigationLabel: "PLB Duct Pipes" }),
      pipe("pe-gas-pipes", "PE Gas Pipes"),
      pipe("ppr-c-pipes", "PPR-C Pipes", { slug: "ppr-pipes" }),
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
      fitting("hdpe-butt-fusion-joints", "HDPE Butt Fusion Fittings", { slug: "hdpe-butt-fusion-fittings", navigationLabel: "HDPE Butt-fusion Joints" }),
      fitting("hdpe-spigot-fittings", "HDPE Spigot Fittings"),
      fitting("hdpe-fabricated-fittings", "Fabricated HDPE Fittings", { slug: "fabricated-hdpe-fittings", navigationLabel: "HDPE Fabricated Fittings" }),
      fitting("electro-fusion-fittings", "Electrofusion Fittings", { slug: "electrofusion-fittings", navigationLabel: "Electro-fusion Fittings" }),
      fitting("compression-fittings", "PP Compression Fittings", { slug: "pp-compression-fittings", navigationLabel: "Compression Fittings" }),
      fitting("sprinkler-pipe-fittings", "Sprinkler Pipe Fittings"),
      fitting("ppr-c-pipe-fittings", "PPR-C Pipe Fittings", { slug: "ppr-pipe-fittings" }),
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
