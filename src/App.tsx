import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from "react";

type Product = {
  name: string;
  slug: string;
  type: ProductCategory;
};

type ProductCategory = "Pipes" | "Pipe Fittings" | "Water Tanks" | "PP Ropes";

const products: Product[] = [
  { name: "HDPE Pipes", slug: "hdpe-pipes", type: "Pipes" },
  { name: "HDPE PLB Duct Pipes", slug: "hdpe-plb-duct-pipes", type: "Pipes" },
  { name: "HDPE Sprinkler Pipes", slug: "hdpe-sprinkler-pipes", type: "Pipes" },
  { name: "MDPE Pipes", slug: "mdpe-pipes", type: "Pipes" },
  { name: "PE Gas Pipes", slug: "pe-gas-pipes", type: "Pipes" },
  { name: "PPR Pipes", slug: "ppr-pipes", type: "Pipes" },
  { name: "Garden Pipes", slug: "garden-pipes", type: "Pipes" },
  { name: "Electrofusion Fittings", slug: "electrofusion-fittings", type: "Pipe Fittings" },
  { name: "Fabricated HDPE Fittings", slug: "fabricated-hdpe-fittings", type: "Pipe Fittings" },
  { name: "HDPE Butt Fusion Fittings", slug: "hdpe-butt-fusion-fittings", type: "Pipe Fittings" },
  { name: "HDPE Spigot Fittings", slug: "hdpe-spigot-fittings", type: "Pipe Fittings" },
  { name: "PP Compression Fittings", slug: "pp-compression-fittings", type: "Pipe Fittings" },
  { name: "PPR Pipe Fittings", slug: "ppr-pipe-fittings", type: "Pipe Fittings" },
  { name: "Sprinkler Pipe Fittings", slug: "sprinkler-pipe-fittings", type: "Pipe Fittings" },
  { name: "Water Tanks", slug: "water-storage-tanks", type: "Water Tanks" },
  { name: "PP Ropes", slug: "pp-ropes", type: "PP Ropes" },
];

const aboutMenu = [
  ["About Us", "/about"],
  ["Our Journey", "/journey"],
  ["Mission & Vision", "/mission-vision"],
  ["Infrastructure & Facilities", "/infrastructure"],
];

type MenuProduct = {
  label: string;
  slug?: string;
  variants?: string[];
};

const productMenu: { label: string; href: string; items: MenuProduct[] }[] = [
  {
    label: "Pipes",
    href: "/products/pipes",
    items: [
      { label: "HDPE Pipes", slug: "hdpe-pipes" },
      { label: "MDPE Pipes", slug: "mdpe-pipes" },
      { label: "Sprinkler Pipes", slug: "hdpe-sprinkler-pipes" },
      { label: "PLB Duct Pipes", slug: "hdpe-plb-duct-pipes" },
      { label: "PE Gas Pipes", slug: "pe-gas-pipes" },
      { label: "PPR-C Pipes", slug: "ppr-pipes" },
      {
        label: "G PVC Pipes",
        variants: ["Mayur Ruftuff", "Mayur Premium", "Mayur Plus", "Mayur Foam", "Mayur Zebra", "Mayur Black", "Mayur Braided"],
      },
    ],
  },
  {
    label: "Pipe Fittings",
    href: "/products/pipe-fittings",
    items: [
      { label: "HDPE Butt-fusion Joints", slug: "hdpe-butt-fusion-fittings" },
      { label: "HDPE Spigot Fittings", slug: "hdpe-spigot-fittings" },
      { label: "HDPE Fabricated Fittings", slug: "fabricated-hdpe-fittings" },
      { label: "Electro-fusion Fittings", slug: "electrofusion-fittings" },
      { label: "Compression Fittings", slug: "pp-compression-fittings" },
      { label: "Sprinkler Pipe Fittings", slug: "sprinkler-pipe-fittings" },
      { label: "PPR-C Pipe Fittings", slug: "ppr-pipe-fittings" },
    ],
  },
  {
    label: "Water Tanks",
    href: "/products/water-tanks",
    items: [
      { label: "Overhead Vertical Water Tank" },
      { label: "Loft Tank" },
      { label: "Underground Water Tank" },
    ],
  },
  {
    label: "P.P. Ropes",
    href: "/products/pp-ropes",
    items: [{ label: "P.P. Ropes" }],
  },
];

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const go = (to: string) => {
    if (to !== window.location.pathname) window.history.pushState({}, "", to);
    setPath(to);
    window.scrollTo({ top: 0 });
  };
  return { path, go };
}

function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg className={`icon icon-${direction}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Link({
  to,
  go,
  children,
  className = "",
  onClick,
  current = false,
}: {
  to: string;
  go: (to: string) => void;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  current?: boolean;
}) {
  return (
    <a
      href={to}
      className={className}
      aria-current={current ? "page" : undefined}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        go(to);
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}

function PipingIndustriesLogo({ className, imageClassName }: { className?: string; imageClassName?: string }) {
  return (
    <a href="https://ssvpiping.com/" target="_blank" rel="noopener noreferrer" className={className}>
      <img
        className={imageClassName}
        src="/assets/ssv-piping-industries.png"
        alt="SSV Piping Industries — Strong Products, Trusted Solutions (opens in a new tab)"
      />
    </a>
  );
}

function Brand({ go }: { go: (to: string) => void }) {
  return (
    <div className="brand">
      <Link to="/" go={go} className="official-logo">
        <img src="/assets/ssv-pipes-fittings.jpg" alt="SSV Pipes and Fittings Private Limited" />
      </Link>
      <PipingIndustriesLogo className="official-logo" />
    </div>
  );
}

function HeaderLogos({ go }: { go: (to: string) => void }) {
  return (
    <div className="header-logos">
      <Link to="/" go={go} className="header-logo">
        <img src="/assets/ssv-pipes-fittings.jpg" alt="SSV Pipes and Fittings Private Limited — Strong Products, Strong System, Strong Future" />
      </Link>
      <PipingIndustriesLogo className="header-logo" />
    </div>
  );
}

const desktopNavigationQuery = "(min-width: 821px)";
const isDesktopNavigation = () => window.matchMedia(desktopNavigationQuery).matches;

type NavigationMenu = "about" | "products";
type DisclosureMode = "hover" | "activated";
type NavigationDisclosure = { menu: NavigationMenu; mode: DisclosureMode };

function ProductNavigation({ go, path, active, mode, trigger, onOpen, onClose }: {
  go: (to: string) => void;
  path: string;
  active: boolean;
  mode: DisclosureMode | null;
  trigger: RefObject<HTMLButtonElement | null>;
  onOpen: (mode: DisclosureMode) => void;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [variantsOpen, setVariantsOpen] = useState(false);
  const open = (nextMode: DisclosureMode) => {
    if (!mode) {
      setSelected(isDesktopNavigation() ? 0 : null);
      setVariantsOpen(false);
    }
    onOpen(nextMode);
  };

  return (
    <div
      className="nav-group products-nav"
      onPointerLeave={(event) => {
        if (mode === "hover" && !event.currentTarget.contains(document.activeElement)) onClose();
      }}
      onBlur={(event) => {
        if (isDesktopNavigation() && !event.currentTarget.contains(event.relatedTarget)) onClose();
      }}
    >
      <button
        type="button"
        ref={trigger}
        className={active ? "active" : ""}
        aria-expanded={mode !== null}
        aria-controls="products-navigation"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && isDesktopNavigation() && !mode) open("hover");
        }}
        onClick={(event) => {
          if (mode === "activated" || (mode && event.detail === 0)) onClose();
          else open("activated");
        }}
      >
        Products <span aria-hidden="true">⌄</span>
      </button>
      <div className="products-mega" id="products-navigation" hidden={!mode}>
        {productMenu.map((category, index) => {
          const categoryId = `products-category-${index}`;
          const expanded = mode !== null && selected === index;
          return (
            <div key={category.href} className="products-category">
              <button
                type="button"
                id={categoryId}
                className="products-category-toggle"
                aria-expanded={expanded}
                aria-controls={`${categoryId}-panel`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && isDesktopNavigation() && !document.activeElement?.closest(".products-panel")) {
                    setSelected(index);
                  }
                }}
                onClick={() => setSelected(expanded && !isDesktopNavigation() ? null : index)}
              >
                {category.label}<span className="products-chevron" aria-hidden="true" />
              </button>
              <div className="products-panel" id={`${categoryId}-panel`} role="group" aria-labelledby={categoryId} hidden={!expanded}>
                <ul className="products-list">
                  {category.items.map(({ label, slug, variants }) => {
                    const to = slug ? `/products/${slug}` : category.href;
                    const current = path === to && (Boolean(slug) || label === category.label);
                    return (
                      <li key={label}>
                        <div className="products-item-row">
                          <Link to={to} go={go} current={current} className="products-item">
                            {label}
                          </Link>
                          {variants && (
                            <button
                              type="button"
                              className="products-variants-toggle"
                              aria-label={`${label} variants`}
                              aria-expanded={expanded && variantsOpen}
                              aria-controls="g-pvc-pipe-variants"
                              onClick={() => setVariantsOpen(!variantsOpen)}
                            >
                              <span className="products-chevron" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                        {variants && (
                          <ul className="products-variants" id="g-pvc-pipe-variants" aria-label={`${label} variants`} hidden={!expanded || !variantsOpen}>
                            {variants.map((variant) => <li key={variant}><Link to={category.href} go={go}>{variant}</Link></li>)}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
        <Link to="/products" go={go} current={path === "/products"} className="products-overview">Products Overview <Arrow /></Link>
      </div>
    </div>
  );
}

function Header({ go, path }: { go: (to: string) => void; path: string }) {
  const [open, setOpen] = useState(false);
  const [disclosure, setDisclosure] = useState<NavigationDisclosure | null>(null);
  const nav = useRef<HTMLElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const aboutTrigger = useRef<HTMLButtonElement>(null);
  const productsTrigger = useRef<HTMLButtonElement>(null);

  const close = () => {
    setDisclosure(null);
    setOpen(false);
  };
  const navigate = (to: string) => {
    close();
    go(to);
  };
  const closeDisclosure = (menu: NavigationMenu) => {
    setDisclosure((current) => current?.menu === menu ? null : current);
  };
  const openDisclosure = (menu: NavigationMenu, mode: DisclosureMode) => {
    if (mode === "hover" && disclosure && disclosure.menu !== menu) {
      const previous = disclosure.menu === "about" ? aboutTrigger.current : productsTrigger.current;
      // Keep keyboard focus in a disclosure panel when the pointer passes another trigger.
      if (document.activeElement !== previous && previous?.parentElement?.contains(document.activeElement)) return;
    }
    setDisclosure({ menu, mode });
  };

  useEffect(() => {
    setDisclosure(null);
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const desktop = window.matchMedia(desktopNavigationQuery);
    const onBreakpointChange = () => {
      const focused = document.activeElement;
      if (!desktop.matches && nav.current?.contains(focused)) mobileTrigger.current?.focus();
      else if (desktop.matches && (focused === mobileTrigger.current || focused?.closest("#main-navigation .dropdown, #main-navigation .products-mega"))) {
        nav.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      }
      setDisclosure(null);
      setOpen(false);
    };
    desktop.addEventListener("change", onBreakpointChange);
    return () => desktop.removeEventListener("change", onBreakpointChange);
  }, []);

  useEffect(() => {
    if (!open && !disclosure) return;
    const trigger = disclosure?.menu === "about" ? aboutTrigger.current : productsTrigger.current;
    const onOutsideClick = (event: MouseEvent) => {
      if (!(event.target instanceof Node)) return;
      if (aboutTrigger.current?.contains(event.target) || productsTrigger.current?.contains(event.target)) return;
      const focused = document.activeElement;
      if (open && !nav.current?.contains(event.target) && !mobileTrigger.current?.contains(event.target)) {
        setDisclosure(null);
        setOpen(false);
        if (focused === document.body || nav.current?.contains(focused)) mobileTrigger.current?.focus({ preventScroll: true });
      } else if (disclosure && !trigger?.parentElement?.contains(event.target)) {
        setDisclosure(null);
        if (open && (focused === document.body || trigger?.parentElement?.contains(focused))) trigger?.focus({ preventScroll: true });
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || event.repeat) return;
      if (disclosure) {
        setDisclosure(null);
        trigger?.focus();
      } else {
        setOpen(false);
        mobileTrigger.current?.focus();
      }
      event.preventDefault();
    };
    document.addEventListener("click", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("click", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, disclosure]);

  const aboutMode = disclosure?.menu === "about" ? disclosure.mode : null;
  const productsMode = disclosure?.menu === "products" ? disclosure.mode : null;
  const aboutActive = aboutMenu.some(([, href]) => path === href);
  const productsActive = path === "/products" || path.startsWith("/products/");

  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner">
          <span>Manufacturing since 2012</span>
          <span>Lote-Parshuram MIDC, Maharashtra, India</span>
        </div>
      </div>
      <header className="header" onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}>
        <div className="shell header-inner">
          <HeaderLogos go={navigate} />
          <button type="button" className="menu-toggle" ref={mobileTrigger} onClick={() => {
            if (open) close();
            else setOpen(true);
          }} aria-expanded={open} aria-controls="main-navigation" aria-label="Toggle navigation">
            <span /><span /><span />
          </button>
          <nav id="main-navigation" className={open ? "nav open" : "nav"} ref={nav} aria-label="Main navigation">
            <Link to="/" go={navigate} current={path === "/"}>Home</Link>
            <div
              className="nav-group"
              onPointerLeave={(event) => {
                if (aboutMode === "hover" && !event.currentTarget.contains(document.activeElement)) closeDisclosure("about");
              }}
              onBlur={(event) => {
                if (isDesktopNavigation() && !event.currentTarget.contains(event.relatedTarget)) closeDisclosure("about");
              }}
            >
              <button
                type="button"
                ref={aboutTrigger}
                className={aboutActive ? "active" : ""}
                aria-expanded={aboutMode !== null}
                aria-controls="about-navigation"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && isDesktopNavigation() && !aboutMode) openDisclosure("about", "hover");
                }}
                onClick={(event) => {
                  if (aboutMode === "activated" || (aboutMode && event.detail === 0)) closeDisclosure("about");
                  else openDisclosure("about", "activated");
                }}
              >
                About Us <span aria-hidden="true">⌄</span>
              </button>
              <div className="dropdown" id="about-navigation" inert={aboutMode === null}>
                {aboutMenu.map(([label, href]) => <Link key={href} to={href} go={navigate} current={path === href}>{label}</Link>)}
              </div>
            </div>
            <ProductNavigation
              go={navigate}
              path={path}
              active={productsActive}
              mode={productsMode}
              trigger={productsTrigger}
              onOpen={(mode) => openDisclosure("products", mode)}
              onClose={() => closeDisclosure("products")}
            />
            <Link to="/gallery" go={navigate} current={path === "/gallery"}>Gallery</Link>
            <Link to="/certifications-awards" go={navigate} current={path === "/certifications-awards"}>Certifications &amp; Awards</Link>
            <Link to="/contact" go={navigate} current={path === "/contact"}>Contact Us</Link>
          </nav>
        </div>
      </header>
    </>
  );
}

function Footer({ go }: { go: (to: string) => void }) {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Brand go={go} />
          <p>Manufacturing pipes, pipe fittings and allied products with a focus on dependable processes and responsive service.</p>
          <div className="brand-tags"><span>SSV</span><span>MAYUR</span><span>JALPRAVAH</span></div>
        </div>
        <div>
          <h2>Company</h2>
          <Link to="/about" go={go}>About Us</Link>
          <Link to="/journey" go={go}>Our Journey</Link>
          <Link to="/infrastructure" go={go}>Infrastructure</Link>
          <Link to="/certifications-awards" go={go}>Quality &amp; Certifications</Link>
        </div>
        <div>
          <h2>Products</h2>
          <Link to="/products/pipes" go={go}>Pipes</Link>
          <Link to="/products/pipe-fittings" go={go}>Pipe Fittings</Link>
          <Link to="/products/water-tanks" go={go}>Water Tanks</Link>
          <Link to="/products/pp-ropes" go={go}>PP Ropes</Link>
        </div>
        <div>
          <h2>Reach us</h2>
          <p>Lote-Parshuram MIDC,<br />Khed, Ratnagiri,<br />Maharashtra, India</p>
          <Link to="/contact" go={go} className="footer-contact">Contact SSV <Arrow /></Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} SSV Pipes and Fittings Private Limited</span>
        <span>Strong Products. Trusted Solutions.</span>
      </div>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Button({ to, go, children, secondary = false }: { to: string; go: (to: string) => void; children: ReactNode; secondary?: boolean }) {
  return <Link to={to} go={go} className={`button ${secondary ? "button-secondary" : ""}`}>{children}<Arrow /></Link>;
}

type ProductVisualKind = "pipe" | "fitting" | "other";

type ProductPhotograph = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type CompanyIllustration = {
  filename: string;
  alt: string;
  caption: string;
};

const companyIllustrations = {
  entrance: {
    filename: "file_000000005a448207b21c6251617b82f6.png",
    alt: "Illustrated gated industrial entrance with a guard booth and SSV Piping Industries sign",
    caption: "Industrial entrance",
  },
  exterior: {
    filename: "file_00000000ef988211903b6f17f9aa714f.png",
    alt: "Illustrated blue and white industrial building with an SSV Piping Industries sign",
    caption: "Industrial building exterior",
  },
  production: {
    filename: "file_0000000054788207aea0f95202168a8b.png",
    alt: "Illustrated production floor with orange hoppers and processing equipment",
    caption: "Production floor",
  },
  productionLine: {
    filename: "file_000000008b0882078e130668994841e5.png",
    alt: "Illustrated side view of a blue and white production line",
    caption: "Production line",
  },
  machinery: {
    filename: "file_0000000031208211bbf6d2b13f773758.png",
    alt: "Illustrated close view of blue and white manufacturing machinery",
    caption: "Manufacturing equipment",
  },
  fittings: {
    filename: "file_000000001fa88207bc6aac164241c332.png",
    alt: "Illustrated crate of blue and black tee fittings",
    caption: "Tee fittings",
  },
  tanks: {
    filename: "file_00000000e9348211af27dd72fa04e484.png",
    alt: "Illustrated row of white cylindrical tanks with MAYUR lettering",
    caption: "Water tanks",
  },
} satisfies Record<string, CompanyIllustration>;

const categoryPhotos: Partial<Record<ProductCategory, ProductPhotograph>> = {
  Pipes: {
    src: "/assets/WhatsApp Image 2026-12-08 at 1.26.10 AM.jpeg",
    alt: "Four views of SSV black pipe coils, straight pipes and bundled pipes",
    width: 1254,
    height: 1254,
  },
  "Pipe Fittings": {
    src: "/assets/WhatsApp Image 2026-12-08 at 1.37.14 AM.jpeg",
    alt: "Two views of SSV black pipe couplings, risers and fittings",
    width: 1600,
    height: 766,
  },
};

function ProductPhoto({ photo }: { photo: ProductPhotograph }) {
  return (
    <div className="product-photo-frame">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function IllustrationFigure({ illustration }: { illustration: CompanyIllustration }) {
  const { filename, alt, caption } = illustration;
  return (
    <figure className="company-illustration">
      <ProductPhoto photo={{ src: `/assets/company%20photo/${filename}`, alt, width: 1448, height: 1086 }} />
      <figcaption><strong>AI-generated illustration</strong> · {caption}</figcaption>
    </figure>
  );
}

function ProductVisual({ kind = "pipe" }: { kind?: ProductVisualKind }) {
  return (
    <div className={`product-visual ${kind}`} aria-hidden="true">
      <span /><span /><span />
    </div>
  );
}

function CatalogueCard({ to, go, kind, media, label, title, description, action, heading: Heading = "h3" }: {
  to: string;
  go: (to: string) => void;
  kind: ProductVisualKind;
  media?: ProductPhotograph | CompanyIllustration;
  label: string;
  title: string;
  description?: string;
  action: string;
  heading?: "h2" | "h3";
}) {
  return (
    <Link to={to} go={go} className="catalogue-card">
      {!media ? <ProductVisual kind={kind} /> : "filename" in media
        ? <IllustrationFigure illustration={media} />
        : <ProductPhoto photo={media} />}
      <div className="catalogue-card-body">
        <span className="eyebrow">{label}</span>
        <Heading>{title}</Heading>
        {description && <p>{description}</p>}
        <span className="catalogue-card-action">{action} <Arrow /></span>
      </div>
    </Link>
  );
}

function ProductCard({ product, go }: { product: Product; go: (to: string) => void }) {
  const kind = product.type === "Pipes" ? "pipe" : product.type === "Pipe Fittings" ? "fitting" : "other";
  return <CatalogueCard to={`/products/${product.slug}`} go={go} kind={kind} label={product.type} title={product.name} action="View product" heading="h2" />;
}

const journeyMilestones = [
  { year: "2012", title: "The Beginning", text: "First plant set up with a single extruder, manufacturing HDPE pipes from 20 mm to 110 mm; stated capacity: 250 tons per year." },
  { year: "2015", title: "Technology Upgrade", text: "A new machine was purchased to support higher output; stated plant production capacity: 600 tons per year." },
  { year: "2016", title: "Market Expansion", text: "Market presence expanded across Maharashtra, Karnataka, Goa and Gujarat." },
  { year: "2018", title: "Manufacturing Upgrade", text: "HDPE pipe manufacturing expanded up to 200 mm OD; stated plant production capacity: 1,800 tons per year." },
  { year: "2020", title: "Expansion", text: "Plant 2 was set up with new machinery and technology; stated plant production capacity: 4,000 tons per year." },
  { year: "2021", title: "Government Approval", text: "Government approval by MJP (Maharashtra Jeevan Pradhikaran)." },
  { year: "2022", title: "New Products", text: "MDPE pipes, sprinkler pipes, electrofusion fittings, compression fittings and sprinkler pipe fittings were added." },
  { year: "2024", title: "More New Products", text: "PE gas pipes and PLB duct pipes were added to the product portfolio." },
  { year: "2025", title: "Present", text: "Leading the way and ready for what comes next." },
];

function JourneyTimeline({ compact = false }: { compact?: boolean }) {
  const shown = compact ? journeyMilestones.slice(0, 6) : journeyMilestones;
  const Heading = compact ? "h3" : "h2";
  return (
    <div className={`corporate-timeline ${compact ? "compact" : ""}`}>
      {shown.map((item, index) => (
        <article className={index % 2 ? "right" : "left"} key={item.year}>
          <div className="milestone-card">
            <span>{item.year}</span>
            <Heading>{item.title}</Heading>
            <p>{item.text}</p>
          </div>
          <i aria-hidden="true" />
        </article>
      ))}
    </div>
  );
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="page-hero">
      <div className="pipe-lines" />
      <div className="shell">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

const heroPhotos = [
  { file: "file_000000005a448207b21c6251617b82f6.png", vertical: "50%", mobile: "66%" },
  { file: "file_00000000ef988211903b6f17f9aa714f.png", vertical: "42%", mobile: "57%" },
  { file: "file_0000000054788207aea0f95202168a8b.png", vertical: "57%", mobile: "53%" },
  { file: "file_000000008b0882078e130668994841e5.png", vertical: "58%", mobile: "63%" },
  { file: "file_0000000031208211bbf6d2b13f773758.png", vertical: "56%", mobile: "47%" },
  { file: "file_0000000023c4821186c47a5623316a52.png", vertical: "55%", mobile: "57%" },
].map((photo) => ({ ...photo, src: `/assets/company%20photo/${photo.file}` }));

const initialHeroFrame = { active: 0, previous: null as number | null };
const heroSlideInterval = 6500;

function HeroPhotography() {
  const [frame, setFrame] = useState(initialHeroFrame);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeout: number | undefined;
    let playback = 0;

    function updatePlayback() {
      window.clearTimeout(timeout);
      const currentPlayback = ++playback;
      setFrame(initialHeroFrame);
      if (motion.matches) return;

      let active = 0;
      let next = 1;

      function scheduleNext() {
        timeout = window.setTimeout(async () => {
          const candidate = next;
          next = (candidate + 1) % heroPhotos.length;
          const image = new Image();
          image.src = heroPhotos[candidate].src;
          const ready = await image.decode().then(() => true, () => false);
          if (currentPlayback !== playback) return;

          if (ready && candidate !== active) {
            setFrame({ active: candidate, previous: active });
            active = candidate;
          }
          scheduleNext();
        }, heroSlideInterval);
      }

      scheduleNext();
    }

    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => {
      playback += 1;
      window.clearTimeout(timeout);
      motion.removeEventListener("change", updatePlayback);
    };
  }, []);

  const visibleSlides = frame.previous === null ? [frame.active] : [frame.previous, frame.active];

  return (
    <div className="hero-photography" aria-hidden="true">
      {visibleSlides.map((index) => {
        const photo = heroPhotos[index];
        const position = { "--hero-photo-mobile": photo.mobile, "--hero-photo-vertical": photo.vertical } as CSSProperties;
        return (
          <img
            key={photo.src}
            className={frame.previous !== null && index === frame.active ? "hero-photo-enter" : undefined}
            src={photo.src}
            alt=""
            width={1448}
            height={1086}
            fetchPriority={frame.previous === null ? "high" : undefined}
            style={position}
          />
        );
      })}
    </div>
  );
}

function Home({ go }: { go: (to: string) => void }) {
  return (
    <>
      <section className="hero">
        <HeroPhotography />
        <div className="shell hero-content">
          <span className="eyebrow">Pipes • Fittings • Allied Products</span>
          <h1>Strong Products.<br /><em>Trusted Solutions.</em></h1>
          <p>SSV Pipes and Fittings Private Limited is an Indian manufacturer serving water management, agriculture, utilities and allied applications.</p>
          <div className="hero-actions"><Button to="/products" go={go}>Explore Products</Button><Button to="/contact" go={go} secondary>Contact Us</Button></div>
        </div>
      </section>

      <section className="section intro">
        <div className="shell split">
          <SectionHeading eyebrow="About SSV" title="Built around manufacturing. Focused on enduring relationships." />
          <div className="intro-copy">
            <p>Our manufacturing journey began in 2012 under SSV Piping Industries. Today, SSV Pipes and Fittings Private Limited continues that industrial foundation from Lote-Parshuram MIDC in Ratnagiri, Maharashtra.</p>
            <p>Across the SSV, MAYUR and JALPRAVAH product brands, the company offers an organised portfolio of pipes, fittings and allied products.</p>
            <Button to="/about" go={go} secondary>Discover our company</Button>
          </div>
        </div>
        <div className="shell stat-row">
          <div><strong>2012</strong><span>Manufacturing journey began</span></div>
          <div><strong>3</strong><span>Product brands</span></div>
          <div><strong>16</strong><span>Product categories</span></div>
          <div><strong>MH</strong><span>Made in Maharashtra</span></div>
        </div>
      </section>

      <section className="section home-timeline">
        <div className="shell">
          <SectionHeading eyebrow="Our Journey" title="A manufacturing journey built milestone by milestone." text="From the first plant in 2012 to a broader pipe and fitting portfolio, these milestones follow the company timeline supplied by SSV." />
          <JourneyTimeline compact />
          <Button to="/journey" go={go} secondary>View complete journey</Button>
        </div>
      </section>

      <section className="section products-section">
        <div className="shell">
          <SectionHeading eyebrow="Our Portfolio" title="Engineered for the way water and utilities move." text="Explore a broad, clearly organised range across pipes, fittings and allied products." />
          <div className="category-grid">
            <CatalogueCard to="/products/pipes" go={go} kind="pipe" media={categoryPhotos.Pipes} label="01 / Pipes" title="Reliable pipe systems for varied applications." description="Seven product categories" action="Explore pipes" />
            <CatalogueCard to="/products/pipe-fittings" go={go} kind="fitting" media={categoryPhotos["Pipe Fittings"]} label="02 / Pipe Fittings" title="Connections designed to complete the system." description="Seven fitting categories" action="Explore fittings" />
            <CatalogueCard to="/products/water-tanks" go={go} kind="other" label="03 / Water Tanks" title="Water tanks within the SSV product portfolio." action="Explore water tanks" />
            <CatalogueCard to="/products/pp-ropes" go={go} kind="other" label="04 / PP Ropes" title="PP ropes for relevant customer requirements." action="Explore PP ropes" />
          </div>
        </div>
      </section>

      <section className="section section-compact why-section">
        <div className="shell">
          <SectionHeading eyebrow="Why SSV" title="A practical manufacturing partner." text="Our approach is grounded in established processes, a broad portfolio and attentive customer communication." light />
          <div className="why-grid">
            {[
              ["01", "Manufacturing foundation", "A journey rooted in manufacturing since 2012."],
              ["02", "Organised product range", "Pipes, fittings and allied products under one portfolio."],
              ["03", "Quality focus", "Process-led quality control across manufacturing stages."],
              ["04", "Responsive support", "Attentive customer communication."],
            ].map(([n, title, text]) => <div key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section section-feature infrastructure-preview">
        <div className="shell split media-split">
          <div className="industrial-media"><div className="rings" /><span>Manufacturing<br />at the core</span></div>
          <div>
            <SectionHeading eyebrow="Infrastructure" title="A focused industrial base in Lote-Parshuram MIDC." text="Our location in Khed, Ratnagiri places manufacturing at the centre of the organisation. Explore the areas that support production, quality and dispatch." />
            <ul className="check-list"><li>Manufacturing facilities</li><li>Production machinery</li><li>Quality control areas</li><li>Product handling and dispatch</li></ul>
            <Button to="/infrastructure" go={go}>View infrastructure</Button>
          </div>
        </div>
      </section>

      <section className="section section-compact quality-preview">
        <div className="shell quality-layout">
          <div>
            <SectionHeading eyebrow="Quality & Recognition" title="Quality is a process, not a final checkpoint." text="Our quality approach considers material inputs, manufacturing processes and finished products. Certification and award records are presented with careful distinction between company entities." light />
            <Button to="/certifications-awards" go={go}>Quality &amp; certifications</Button>
          </div>
          <div className="seal-grid"><div><span>QC</span><strong>Process-led<br />inspection</strong></div><div><span>✓</span><strong>Documented<br />records</strong></div><div><span>SSV</span><strong>Brand<br />stewardship</strong></div><div><span>↗</span><strong>Continuous<br />focus</strong></div></div>
        </div>
      </section>

      <GalleryPreview go={go} />
    </>
  );
}

function GalleryPreview({ go }: { go: (to: string) => void }) {
  return (
    <section className="section gallery-preview">
      <div className="shell">
        <div className="heading-row">
          <SectionHeading eyebrow="Inside SSV" title="Manufacturing in focus." text="A structured gallery for company facilities, machinery, products, laboratory and office photographs." />
          <Button to="/gallery" go={go} secondary>View gallery</Button>
        </div>
        <div className="gallery-mosaic">
          {["Factory", "Manufacturing Machinery", "Products", "Laboratory", "Office"].map((item, index) => (
            <div className={`gallery-placeholder item-${index + 1}`} key={item}><ProductVisual kind={index === 2 ? "pipe" : index === 1 ? "fitting" : "other"} /><span>{item}</span><small>Company photograph placeholder</small></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About({ go }: { go: (to: string) => void }) {
  return (
    <>
      <PageHero eyebrow="About Us" title="An Indian manufacturing company with a clear product purpose." text="SSV Pipes and Fittings Private Limited manufactures pipes, pipe fittings and allied products from Maharashtra, India." />
      <section className="section">
        <div className="shell split">
          <SectionHeading eyebrow="Company Introduction" title="Manufacturing products that support essential systems." />
          <div className="rich-copy">
            <p>Our manufacturing journey began in 2012 under SSV Piping Industries at Lote-Parshuram MIDC. The business has since developed an extensive portfolio across pipes, fittings and allied products.</p>
            <p>SSV Pipes and Fittings Private Limited represents the present corporate identity. Historical references, certifications and awards should be read against the legal entity named on each original record.</p>
            <div className="brand-tags large"><span>SSV</span><span>MAYUR</span><span>JALPRAVAH</span></div>
            <IllustrationFigure illustration={companyIllustrations.entrance} />
          </div>
        </div>
      </section>
      <section className="section cream">
        <div className="shell values-grid">
          {["Manufacturing focus", "Quality consciousness", "Responsible communication", "Long-term relationships"].map((v, i) => <div key={v}><span>0{i + 1}</span><h3>{v}</h3><p>A practical value reflected in how we organise products, processes and customer interactions.</p></div>)}
        </div>
      </section>
      <section className="section"><div className="shell split media-split"><img className="identity-image" src="/assets/ssv-pipes-fittings.jpg" alt="SSV Pipes and Fittings Private Limited identity artwork supplied by the company" /><div><SectionHeading eyebrow="The SSV identity" title="Strong products. Strong system. Strong future." text="The company identity brings the SSV name together with a forward-looking commitment to products and systems." /><Button to="/journey" go={go}>Explore our journey</Button></div></div></section>
    </>
  );
}

function Journey({ go }: { go: (to: string) => void }) {
  return (
    <>
      <PageHero eyebrow="Our Journey" title="A manufacturing story that began in 2012." text="The journey started under SSV Piping Industries and continues through the present-day company and its growing product portfolio." />
      <section className="section journey-page"><div className="shell"><JourneyTimeline /></div></section>
      <section className="section cream"><div className="shell split media-split"><PipingIndustriesLogo imageClassName="identity-image" /><div><SectionHeading eyebrow="Our Foundation" title="The original manufacturing identity." text="This supplied identity artwork documents the SSV Piping Industries name associated with the beginning of the manufacturing journey." /><Button to="/about" go={go} secondary>About the company</Button></div></div></section>
    </>
  );
}

function Mission() {
  return (
    <>
      <PageHero eyebrow="Mission & Vision" title="A strong system around every product." text="A practical direction for manufacturing, quality, service and responsible growth." />
      <section className="section"><div className="shell mission-grid"><article><span>01 / Mission</span><h2>To manufacture and organise dependable pipe, fitting and allied product solutions while serving customers with clarity and care.</h2></article><article><span>02 / Vision</span><h2>To build a trusted manufacturing organisation known for strong products, disciplined systems and enduring relationships.</h2></article></div></section>
      <section className="section navy"><div className="shell"><SectionHeading eyebrow="Core Values" title="How we aim to work." light /><div className="why-grid">{["Integrity in communication", "Respect for process", "Attention to quality", "Customer responsiveness"].map((x, i) => <div key={x}><span>0{i + 1}</span><h3>{x}</h3><p>A clear principle for daily decisions and long-term progress.</p></div>)}</div></div></section>
    </>
  );
}

function Infrastructure() {
  return (
    <>
      <PageHero eyebrow="Infrastructure & Manufacturing" title="Where products, processes and people come together." text="Our manufacturing location is at Lote-Parshuram MIDC, Khed, Ratnagiri, Maharashtra." />
      <section className="section">
        <div className="shell">
          <div className="split media-split">
            <SectionHeading eyebrow="Manufacturing Facilities" title="A structured industrial environment." text="Detailed facility and equipment information will be added as verified company records become available." />
            <IllustrationFigure illustration={companyIllustrations.exterior} />
          </div>
          <div className="facility-grid">
            {([
              { title: "Production areas", illustration: companyIllustrations.production },
              { title: "Manufacturing machinery", illustration: companyIllustrations.productionLine },
              { title: "Quality control area", kind: "pipe" },
              { title: "Material handling", kind: "fitting" },
              { title: "Product storage", kind: "pipe" },
              { title: "Dispatch operations", kind: "fitting" },
            ] as const).map((area, index) => (
              <div key={area.title}>
                <span>0{index + 1}</span>
                {"illustration" in area ? <IllustrationFigure illustration={area.illustration} /> : <ProductVisual kind={area.kind} />}
                <h3>{area.title}</h3>
                <p>Verified facility details and authentic company photography can be placed here.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section cream"><div className="shell split"><SectionHeading eyebrow="Team & Departments" title="Functions aligned around manufacturing." /><div className="department-list">{["Manufacturing", "Quality Control", "Operations", "Administration"].map(x => <div key={x}><span>{x}</span><Arrow /></div>)}</div></div></section>
    </>
  );
}

function Products({ go, filter }: { go: (to: string) => void; filter?: ProductCategory }) {
  const shown = filter ? products.filter(p => p.type === filter) : [];
  const title = filter || "Products Overview";
  return (
    <>
      <PageHero eyebrow="Product Portfolio" title={title === "Products Overview" ? "One portfolio. Four clear product categories." : title} text={filter ? `Explore the ${filter.toLowerCase()} range. Product specifications will be added from verified technical documentation.` : "Explore pipes, pipe fittings, water tanks and PP ropes across the SSV portfolio."} />
      <section className="section"><div className="shell">
        {!filter ? (
          <div className="primary-product-grid">
            {([
              ["Pipes", "/products/pipes", "Seven pipe product groups for varied system requirements.", "pipe"],
              ["Pipe Fittings", "/products/pipe-fittings", "Seven fitting groups organised by connection type.", "fitting"],
              ["Water Tanks", "/products/water-tanks", "A dedicated category for SSV water tank products.", "other"],
              ["PP Ropes", "/products/pp-ropes", "A dedicated category for SSV PP rope products.", "other"],
            ] as const).map(([name, href, text, kind], index) => (
              <CatalogueCard key={name} to={href} go={go} kind={kind} media={name === "Water Tanks" ? companyIllustrations.tanks : categoryPhotos[name]} label={`0${index + 1} / Primary Category`} title={name} description={text} action="Explore category" heading="h2" />
            ))}
          </div>
        ) : (
          <>
            <div className="product-tabs"><Link to="/products" go={go}>All Categories</Link><Link to="/products/pipes" go={go} current={filter === "Pipes"}>Pipes</Link><Link to="/products/pipe-fittings" go={go} current={filter === "Pipe Fittings"}>Pipe Fittings</Link><Link to="/products/water-tanks" go={go} current={filter === "Water Tanks"}>Water Tanks</Link><Link to="/products/pp-ropes" go={go} current={filter === "PP Ropes"}>PP Ropes</Link></div>
            <div className="product-grid">{shown.map(p => <ProductCard product={p} go={go} key={p.slug} />)}</div>
          </>
        )}
      </div></section>
    </>
  );
}

function ProductDetail({ product }: { product: Product }) {
  const kind = product.type === "Pipes" ? "pipe" : product.type === "Pipe Fittings" ? "fitting" : "other";
  return (
    <>
      <section className="detail-hero"><div className="shell detail-grid"><div><span className="eyebrow">{product.type}</span><h1>{product.name}</h1><p>A product in the SSV Pipes and Fittings portfolio. Detailed technical information will be published here once verified.</p></div><div className="detail-visual"><ProductVisual kind={kind} /><small>Representative product visual</small></div></div></section>
      <section className="section"><div className="shell detail-content">
        <aside><span>On this page</span><a href="#overview">Overview</a><a href="#specifications">Specifications</a><a href="#applications">Applications</a></aside>
        <div><article id="overview"><SectionHeading eyebrow="Product Overview" title={`About ${product.name}`} /><p>Product description and verified performance information will be added from company-approved technical literature.</p></article><article id="specifications"><h2>Specifications</h2><div className="spec-table">{["Material / Grade", "Size Range", "Pressure / Class", "Applicable Standard", "Colour / Identification"].map(x => <div key={x}><span>{x}</span><strong>Pending verification</strong></div>)}</div></article><article id="applications"><h2>Applications</h2><p>Application guidance will be added after review of verified product documentation.</p></article></div>
      </div></section>
    </>
  );
}

const galleryCategories = ["All", "Factory", "Manufacturing Machinery", "Products", "Laboratory", "Office"] as const;

const galleryItems = [
  { category: "Factory", kind: "other" },
  { category: "Manufacturing Machinery", illustration: companyIllustrations.machinery },
  {
    category: "Products",
    caption: "Blue tubing coils",
    photo: {
      src: "/assets/WhatsApp Image 2026-12-08 at 1.34.56 AM.jpeg",
      alt: "Four views of blue SSV tubing coils, shown individually and in stacks",
      width: 1278,
      height: 1230,
    },
  },
  {
    category: "Products",
    caption: "Multicoloured pipes and coils",
    photo: {
      src: "/assets/WhatsApp Image 2026-12-08 at 1.38.52 AM.jpeg",
      alt: "Four views of multicoloured SSV straight pipes and coiled tubing",
      width: 1278,
      height: 1230,
    },
  },
  { category: "Products", illustration: companyIllustrations.fittings },
  { category: "Laboratory", kind: "other" },
  { category: "Office", kind: "other" },
] as const;

function Gallery() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const visibleItems = galleryItems.filter((item) => filter === "All" || filter === item.category);
  return (
    <>
      <PageHero eyebrow="Gallery" title="A closer look at the SSV manufacturing environment." text="A responsive framework ready for authentic company facility, machinery, product, laboratory and office photography." />
      <section className="section">
        <div className="shell">
          <div className="gallery-filters">
            {galleryCategories.map((category) => (
              <button type="button" aria-pressed={filter === category} onClick={() => setFilter(category)} key={category}>{category}</button>
            ))}
          </div>
          <div className="gallery-page-grid">
            {visibleItems.map((item) => {
              if ("illustration" in item) {
                return <IllustrationFigure key={item.illustration.filename} illustration={item.illustration} />;
              }
              if ("photo" in item) {
                return (
                  <figure className="gallery-photo" key={item.photo.src}>
                    <ProductPhoto photo={item.photo} />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                );
              }
              return (
                <div className="gallery-placeholder" key={item.category}>
                  <ProductVisual kind={item.kind} />
                  <span>{item.category}</span>
                  <small>Authentic company photograph to be added</small>
                </div>
              );
            })}
          </div>
          <p className="gallery-note">Facility, machinery, laboratory and office photographs will be added when available.</p>
        </div>
      </section>
    </>
  );
}

function Certifications() {
  return (
    <>
      <PageHero eyebrow="Certifications & Awards" title="Recognition presented with accuracy and context." text="This section is reserved for verified certificates, registrations and awards belonging to the entity named on each original document." />
      <section className="section"><div className="shell"><div className="notice"><strong>Entity distinction</strong><p>SSV Piping Industries and SSV Pipes and Fittings Private Limited are presented separately. No certification or award is transferred or implied between entities.</p></div><div className="certificate-grid">{["SSV Pipes and Fittings Private Limited", "SSV Piping Industries", "Product Certifications", "Awards & Recognition"].map(x => <div key={x}><span>Document area</span><h2>{x}</h2><p>Verified documentation will be displayed here with issuer, date, validity and entity details.</p></div>)}</div></div></section>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Contact SSV." text="Find contact information and the location of our manufacturing facility." />
      <section className="section"><div className="shell">
        <div className="contact-info">
          <SectionHeading eyebrow="Reach SSV" title="Manufacturing in Maharashtra." />
          <div className="contact-block">
            <span>Factory location</span>
            <p>Lote-Parshuram MIDC<br />Khed, Ratnagiri<br />Maharashtra, India</p>
          </div>
          <div className="contact-block">
            <span>Phone</span>
            <p>Company phone number to be added</p>
          </div>
          <div className="contact-block">
            <span>Email</span>
            <p>Company email address to be added</p>
          </div>
          <div className="quick-actions">
            <button disabled>Call SSV</button>
            <button disabled>WhatsApp</button>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer">Open Google Maps <Arrow /></a>
          </div>
        </div>
      </div></section>
      <section className="map-section"><div className="shell"><span>Lote-Parshuram MIDC</span><strong>Khed • Ratnagiri • Maharashtra</strong><a href="https://maps.google.com" target="_blank" rel="noreferrer">View location placeholder <Arrow /></a></div></section>
      <section className="social-strip"><div className="shell"><span>Social channels</span><p>LinkedIn, Facebook, Instagram and YouTube links to be added.</p></div></section>
    </>
  );
}

function NotFound({ go }: { go: (to: string) => void }) {
  return <section className="not-found"><div><span>404</span><h1>Page not found</h1><Button to="/" go={go}>Return home</Button></div></section>;
}

export default function App() {
  const { path, go } = usePath();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(path);
  useEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    main.current?.focus({ preventScroll: true });
  }, [path]);
  let page: ReactNode;
  if (path === "/") page = <Home go={go} />;
  else if (path === "/about") page = <About go={go} />;
  else if (path === "/journey") page = <Journey go={go} />;
  else if (path === "/mission-vision") page = <Mission />;
  else if (path === "/infrastructure") page = <Infrastructure />;
  else if (path === "/products") page = <Products go={go} />;
  else if (path === "/products/pipes") page = <Products go={go} filter="Pipes" />;
  else if (path === "/products/pipe-fittings") page = <Products go={go} filter="Pipe Fittings" />;
  else if (path === "/products/water-tanks") page = <Products go={go} filter="Water Tanks" />;
  else if (path === "/products/pp-ropes") page = <Products go={go} filter="PP Ropes" />;
  else if (path.startsWith("/products/")) {
    const product = products.find(p => `/products/${p.slug}` === path);
    page = product ? <ProductDetail product={product} /> : <NotFound go={go} />;
  } else if (path === "/gallery") page = <Gallery />;
  else if (path === "/certifications-awards") page = <Certifications />;
  else if (path === "/contact") page = <Contact />;
  else page = <NotFound go={go} />;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header go={go} path={path} />
      <main id="main-content" ref={main} tabIndex={-1}>{page}</main>
      <Footer go={go} />
    </>
  );
}
