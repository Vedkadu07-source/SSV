import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from "react";

import { catalogue, cataloguePath, catalogueProducts, type Product, type ProductCategory, type ProductPhotograph } from "./catalogue";

const phoneNumber = "+919028630528";
const contact = {
  phoneNumber,
  call: `tel:${phoneNumber}`,
  whatsApp: `https://wa.me/${phoneNumber.slice(1)}`,
  mapLabel: "SSV Piping Industries",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3802.9569866765332!2d73.4908456!3d17.6047773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2097f7916fc35%3A0x6c2a1121c4f0c700!2sSSV%20PIPING%20INDUSTRIES!5e0!3m2!1sen!2sin!4v1797267558372!5m2!1sen!2sin",
  directions: "https://www.google.com/maps/dir/?api=1&destination=SSV+Piping+Industries%2C+Lote-Parshuram+MIDC%2C+Khed%2C+Ratnagiri%2C+Maharashtra",
};

const aboutMenu = [
  ["About Us", "/about"],
  ["Our Journey", "/journey"],
  ["Mission & Vision", "/mission-vision"],
  ["Infrastructure & Facilities", "/infrastructure"],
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

function PipingIndustriesLogo({ className, imageClassName, src = "/assets/ssv-piping-industries.png" }: { src?: string; className?: string; imageClassName?: string }) {
  return (
    <a href="https://ssvpiping.com/" target="_blank" rel="noopener noreferrer" className={className}>
      <img
        className={imageClassName}
        src={src}
        alt="SSV Piping Industries — Strong Products, Trusted Solutions (opens in a new tab)"
      />
    </a>
  );
}

function Brand({ go }: { go: (to: string) => void }) {
  return (
    <div className="brand">
      <Link to="/" go={go} className="official-logo">
        <img src="/assets/ssv-pipes-fittings-official-footer-white-text.png" alt="SSV Pipes and Fittings Private Limited" />
      </Link>
      <PipingIndustriesLogo src="/assets/ssv-piping-industries-official-footer-white-text.png" className="official-logo" />
    </div>
  );
}

function HeaderLogos({ go }: { go: (to: string) => void }) {
  return (
    <div className="header-logos">
      <Link to="/" go={go} className="header-logo">
        <img src="/assets/ssv-pipes-fittings-trim.webp" alt="SSV Pipes and Fittings Private Limited — Strong Products, Strong System, Strong Future" />
      </Link>
      <PipingIndustriesLogo src="/assets/ssv-piping-industries-trim.webp" className="header-logo" />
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
  const [category, setCategory] = useState<ProductCategory["slug"] | null>(null);
  const [family, setFamily] = useState<string | null>(null);

  function open(nextMode: DisclosureMode) {
    if (!mode) {
      setCategory(null);
      setFamily(null);
    }
    onOpen(nextMode);
  }

  function toggleCategory(item: ProductCategory["slug"]) {
    setCategory((current) => current === item ? null : item);
    setFamily(null);
  }

  const closeBranch = (openerId: string, close: () => void) => {
    document.getElementById(openerId)?.focus();
    close();
  };

  const isCurrent = (item: Product | ProductCategory) => path === cataloguePath(item);

  return (
    <div
      className="nav-group products-nav"
      onPointerLeave={(event) => {
        if (mode === "hover" && !event.currentTarget.contains(document.activeElement)) onClose();
      }}
      onBlur={(event) => {
        if (isDesktopNavigation() && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onClose();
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

      <div className="dropdown products-dropdown" id="products-navigation" inert={mode === null}>
        <ul aria-label="Product categories">
          {catalogue.map((item) => {
            const children = item.items.filter((product) => !product.catalogueOnly);
            if (!children.length) return (
              <li key={item.slug}>
                <Link to={cataloguePath(item)} go={go} current={isCurrent(item)} className="products-row">{item.name}</Link>
              </li>
            );

            const categoryId = `products-category-${item.slug}`;
            const categoryButtonId = `${categoryId}-button`;
            const categoryExpanded = mode !== null && category === item.slug;
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  id={categoryButtonId}
                  className="products-row"
                  aria-expanded={categoryExpanded}
                  aria-controls={categoryId}
                  onClick={() => toggleCategory(item.slug)}
                >
                  {item.name}<span className="products-chevron" aria-hidden="true" />
                </button>
                <ul className="products-children" id={categoryId} aria-labelledby={categoryButtonId} hidden={!categoryExpanded}>
                  {children.map((product) => {
                    if (!product.variants?.length) return (
                      <li key={product.id}>
                        <Link to={cataloguePath(product)} go={go} current={isCurrent(product)} className="products-row">
                          {product.navigationLabel ?? product.name}
                        </Link>
                      </li>
                    );

                    const variantId = `products-variants-${product.id}`;
                    const variantButtonId = `${variantId}-button`;
                    const familyExpanded = categoryExpanded && family === product.id;
                    return (
                      <li key={product.id}>
                        <button
                          type="button"
                          id={variantButtonId}
                          className="products-row"
                          aria-expanded={familyExpanded}
                          aria-controls={variantId}
                          onClick={() => setFamily((current) => current === product.id ? null : product.id)}
                        >
                          {product.navigationLabel ?? product.name}<span className="products-chevron" aria-hidden="true" />
                        </button>
                        <ul className="products-children" id={variantId} aria-labelledby={variantButtonId} hidden={!familyExpanded}>
                          {product.variants.map((variant) => (
                            <li key={variant.id}>
                              <Link to={cataloguePath(variant)} go={go} current={isCurrent(variant)} className="products-row">{variant.name}</Link>
                            </li>
                          ))}
                          <li className="products-back">
                            <button className="products-row" type="button" onClick={() => closeBranch(variantButtonId, () => setFamily(null))}>
                              Back to {item.name}
                            </button>
                          </li>
                        </ul>
                      </li>
                    );
                  })}
                  <li className="products-back">
                    <button className="products-row" type="button" onClick={() => closeBranch(categoryButtonId, () => toggleCategory(item.slug))}>
                      Back to categories
                    </button>
                  </li>
                </ul>
              </li>
            );
          })}
          <li><Link to="/products" go={go} current={path === "/products"} className="products-row">Products Overview</Link></li>
        </ul>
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
      else if (desktop.matches && (focused === mobileTrigger.current || focused?.closest("#main-navigation .dropdown"))) {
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
      event.preventDefault();
      if (disclosure) {
        setDisclosure(null);
        trigger?.focus();
      } else {
        setOpen(false);
        mobileTrigger.current?.focus();
      }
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
              go={(to) => {
                if (to === path) (open ? mobileTrigger : productsTrigger).current?.focus({ preventScroll: true });
                navigate(to);
              }}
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
          <a href={contact.directions} target="_blank" rel="noopener noreferrer">Get Directions <Arrow /></a>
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

type CompanyImage = {
  filename: string;
  isIllustration?: boolean;
  alt: string;
  caption: string;
};

const companyIllustrations = {
  entrance: {
    filename: "file_000000005a448207b21c6251617b82f6.png",
    alt: "Gated industrial entrance with a guard booth and SSV Piping Industries sign",
    caption: "Industrial entrance",
  },
  exterior: {
    filename: "file_00000000ef988211903b6f17f9aa714f.png",
    alt: "Blue and white industrial building with an SSV Piping Industries sign",
    caption: "Industrial building with SSV Piping Industries signage.",
  },
  production: {
    filename: "file_0000000054788207aea0f95202168a8b.png",
    alt: "Production floor with orange hoppers and processing equipment",
    caption: "Production floor",
  },
  productionLine: {
    filename: "file_000000008b0882078e130668994841e5.png",
    alt: "Side view of a blue and white production line",
    caption: "Production line.",
  },
  machinery: {
    filename: "file_0000000031208211bbf6d2b13f773758.png",
    alt: "Close view of blue and white manufacturing machinery",
    caption: "Manufacturing equipment",
  },
  fittings: {
    filename: "file_000000001fa88207bc6aac164241c332.png",
    alt: "Crate of blue and black tee fittings",
    caption: "Tee Fittings",
  },
  tanks: {
    isIllustration: true,
    filename: "file_00000000e9348211af27dd72fa04e484.png",
    alt: "Illustrated row of white cylindrical tanks with MAYUR lettering",
    caption: "Water tanks",
  },
} satisfies Record<string, CompanyImage>;

const categoryPhotos: Partial<Record<ProductCategory["name"], ProductPhotograph>> = {
  Pipes: {
    src: "/assets/WhatsApp Image 2026-12-08 at 1.26.10 AM.jpeg",
    alt: "Four views of SSV black pipe coils, straight pipes and bundled pipes",
    width: 1254,
    height: 1254,
  },
  "Water Tanks": {
    src: `/assets/company%20photo/${companyIllustrations.tanks.filename}`,
    alt: companyIllustrations.tanks.alt,
    width: 1448,
    height: 1086,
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

function IllustrationFigure({ illustration }: { illustration: CompanyImage }) {
  const { filename, alt, caption } = illustration;
  return (
    <figure className="company-illustration">
      <ProductPhoto photo={{ src: `/assets/company%20photo/${filename}`, alt, width: 1448, height: 1086 }} />
      <figcaption>{illustration.isIllustration && <><strong>AI-generated illustration</strong> · </>}{caption}</figcaption>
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
  media?: ProductPhotograph | CompanyImage;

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

function ProductCard({ product, category, go }: { product: Product; category: ProductCategory; go: (to: string) => void }) {
  return <CatalogueCard to={cataloguePath(product)} go={go} kind={category.visual} media={product.images?.[0]} label={category.name} title={product.name} action="View product" heading="h2" />;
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
            {catalogue.map((category, index) => (
              <CatalogueCard key={category.slug} to={cataloguePath(category)} go={go} kind={category.visual} media={categoryPhotos[category.name]} label={`0${index + 1} / ${category.name}`} {...category.homepage} />
            ))}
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
          <img
            className="block h-auto w-full"
            src={`/assets/company%20photo/${companyIllustrations.exterior.filename}`}
            alt={companyIllustrations.exterior.alt}
            width={1448}
            height={1086}
            loading="lazy"
            decoding="async"
          />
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
          {galleryCategories.filter((category) => category !== "All").map((category, index) => {
            const item = galleryItems.find((entry) => entry.category === category);
            if (!item) return null;
            const image = "photo" in item ? item.photo : {
              src: `/assets/company%20photo/${item.illustration.filename}`,
              alt: item.illustration.alt,
            };
            return (
              <figure className={`gallery-tile item-${index + 1}`} key={category}>
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                <figcaption>{category}</figcaption>
              </figure>
            );
          })}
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

const factoryFloorPhoto = {
  src: "/assets/company-photographs/factory-floor.png",
  alt: "Wide view of the factory floor with production equipment and stored materials.",
  width: 1408,
  height: 1056,
};

const laboratoryPhoto = {
  caption: "Laboratory workbenches and testing equipment",
  photo: {
    src: "/assets/company-photographs/laboratory.png",
    alt: "Laboratory workbenches, monitors and testing equipment.",
    width: 1408,
    height: 1056,
  },
};

function Infrastructure() {
  return (
    <>
      <PageHero eyebrow="Infrastructure & Manufacturing" title="Where products, processes and people come together." text="Our manufacturing location is at Lote-Parshuram MIDC, Khed, Ratnagiri, Maharashtra." />
      <section className="section">
        <div className="shell">
          <div className="split media-split">
            <SectionHeading eyebrow="Manufacturing Facilities" title="A structured industrial environment." />
            <IllustrationFigure illustration={companyIllustrations.exterior} />
          </div>
          <div className="facility-grid">
            {([
              { title: "Production areas", photograph: { photo: factoryFloorPhoto, caption: "Manufacturing floor and production equipment." } },
              { title: "Manufacturing machinery", illustration: companyIllustrations.productionLine },
              { title: "Quality control area", photograph: { ...laboratoryPhoto, caption: laboratoryPhoto.caption + "." } },
              { title: "Material handling", kind: "fitting" },
              { title: "Product storage", kind: "pipe" },
              { title: "Dispatch operations", kind: "fitting" },
            ] as const).map((area, index) => (
              <div key={area.title}>
                <span>0{index + 1}</span>
                {"illustration" in area ? <IllustrationFigure illustration={area.illustration} /> : "photograph" in area ? (
                  <figure className="company-illustration">
                    <ProductPhoto photo={area.photograph.photo} />
                    <figcaption>{area.photograph.caption}</figcaption>
                  </figure>
                ) : <ProductVisual kind={area.kind} />}
                <h3>{area.title}</h3>
                {"kind" in area && <p>Operational details pending confirmation.</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section cream"><div className="shell split"><SectionHeading eyebrow="Team & Departments" title="Functions aligned around manufacturing." /><div className="department-list">{["Manufacturing", "Quality Control", "Operations", "Administration"].map(x => <div key={x}><span>{x}</span><Arrow /></div>)}</div></div></section>
    </>
  );
}

function Products({ go, category }: { go: (to: string) => void; category?: ProductCategory }) {
  return (
    <>
      <PageHero
        eyebrow="Product Portfolio"
        title={category?.name ?? "One portfolio. Four clear product categories."}
        text={category?.slug === "pipes" ? "SSV supplies pipes for water distribution, irrigation, gas networks, cable protection and plumbing." : category?.slug === "pipe-fittings" ? "Explore seven fitting groups, their available configurations and applications." : category ? `Explore the ${category.name.toLowerCase()} range. Product specifications will be added from verified technical documentation.` : "Explore pipes, pipe fittings, water tanks and PP ropes across the SSV portfolio."}
      />
      <section className="section"><div className="shell">
        {!category ? (
          <div className="primary-product-grid">
            {catalogue.map((item, index) => (
              <CatalogueCard key={item.slug} to={cataloguePath(item)} go={go} kind={item.visual} media={categoryPhotos[item.name]} label={`0${index + 1} / Primary Category`} title={item.name} description={item.description} action="Explore category" heading="h2" />
            ))}
          </div>
        ) : (
          <>
            <div className="product-tabs">
              <Link to="/products" go={go}>All Categories</Link>
              {catalogue.map((item) => (
                <Link key={item.slug} to={cataloguePath(item)} go={go} current={category === item}>{item.name}</Link>
              ))}
            </div>
            <div className="product-grid">{category.items.map((item) => <ProductCard product={item} category={category} go={go} key={item.id} />)}</div>
          </>
        )}
      </div></section>
    </>
  );
}

const detailSections = [
  { id: "overview", label: "Overview" },
  { id: "specifications", label: "Specifications" },
  { id: "applications", label: "Applications" },
  { id: "available-fittings", label: "Available Fittings" },
] as const;

function productFragmentTarget() {
  const fragment = window.location.hash.slice(1);
  return detailSections.some(({ id }) => id === fragment) ? document.getElementById(fragment) : null;
}

function ProductDetail({ product, category, go }: { product: Product; category: ProductCategory; go: (to: string) => void }) {
  const family = catalogueProducts.find((item) => item.variants?.includes(product));
  const related = catalogueProducts.filter((item) => product.relatedIds?.includes(item.id));
  const image = product.images?.[0];
  const sections = detailSections.filter(({ id }) => id !== "available-fittings" || product.availableFittings?.length);
  const specifications = product.specifications ??
    ["Material / Grade", "Size Range", "Pressure / Class", "Applicable Standard", "Colour / Identification"]
      .map((label) => ({ label, value: "Pending verification" }));

  useEffect(() => {
    function revealFragment() {
      const target = productFragmentTarget();
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    revealFragment();
    window.addEventListener("hashchange", revealFragment);
    return () => window.removeEventListener("hashchange", revealFragment);
  }, [product.id]);

  return (
    <>
      <section className="detail-hero"><div className="shell detail-grid">
        <div>
          <span className="eyebrow">{category.name}</span>
          <h1>{product.name}</h1>
          <p>{product.heroDescription ?? product.description ?? "A product in the SSV Pipes and Fittings portfolio. Detailed technical information will be published here once verified."}</p>
          {family && <Link to={cataloguePath(family)} go={go} className="detail-family-link">View all {family.name} variants</Link>}
        </div>
        <div className="detail-visual">
          {image ? <ProductPhoto photo={image} /> : <><ProductVisual kind={category.visual} /><small>Representative product visual</small></>}
        </div>
      </div></section>
      <section className="section"><div className="shell detail-content">
        <aside>
          <span>On this page</span>
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              document.getElementById(id)?.focus({ preventScroll: true });
            }}>{label}</a>
          ))}
        </aside>
        <div>
          <article id="overview" tabIndex={-1}>
            <SectionHeading eyebrow="Product Overview" title={`About ${product.name}`} />
            <p>{product.description ?? "Product description and verified performance information will be added from company-approved technical literature."}</p>
            {product.keyFeatures?.length ? <>
              <h3>Key Features</h3>
              <ul className="fitting-list">{product.keyFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </> : product.availableFittings && <p>Key features pending verification.</p>}
            {product.variants && <>
              <h3>Product variants</h3>
              <ul className="detail-product-links">{product.variants.map((variant) => (
                <li key={variant.id}><Link to={cataloguePath(variant)} go={go}>{variant.name}</Link></li>
              ))}</ul>
            </>}
            {related.length > 0 && <>
              <h3>Related products</h3>
              <ul className="detail-product-links">{related.map((item) => (
                <li key={item.id}><Link to={cataloguePath(item)} go={go}>{item.name}</Link></li>
              ))}</ul>
            </>}
          </article>
          <article id="specifications" tabIndex={-1}>
            <h2>Specifications</h2>
            <dl className="spec-table">{specifications.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
            {product.readiness === "partial" && <p>Additional specifications are pending verification.</p>}
          </article>
          <article id="applications" tabIndex={-1}>
            <h2>Applications</h2>
            {product.applications ? (
              <ul>{product.applications.map((application) => <li key={application}>{application}</li>)}</ul>
            ) : <p>{product.availableFittings ? "Pending verification" : "Application guidance will be added after review of verified product documentation."}</p>}
          </article>
          {product.availableFittings?.length ? (
            <article id="available-fittings" tabIndex={-1}>
              <h2>Available Fittings</h2>
              <ul className="fitting-list">{product.availableFittings.map((name) => <li key={name}>{name}</li>)}</ul>
            </article>
          ) : null}
        </div>
      </div></section>
    </>
  );
}

const galleryCategories = ["All", "Factory", "Manufacturing Machinery", "Products", "Laboratory", "Office"] as const;

const galleryItems = [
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
  { category: "Laboratory", ...laboratoryPhoto },
  {
    category: "Factory",
    caption: "Manufacturing floor and production equipment",
    photo: factoryFloorPhoto,
  },
  {
    category: "Office",
    caption: "Reception area with SSV Piping Industries signage.",
    photo: {
      src: "/assets/company-photographs/office-reception.png",
      alt: "Reception counter beneath an SSV Piping Industries sign beside a display of pipe fittings and framed documents.",
      width: 1408,
      height: 1056,
    },
  },
  {
    category: "Office",
    caption: "Office workspace and visitor seating",
    photo: {
      src: "/assets/company-photographs/office-workspace.png",
      alt: "Wooden desk with a laptop, visitor chairs and a wall map beside wood-trimmed doors.",
      width: 1408,
      height: 1056,
    },
  },
] as const;

function Gallery() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const visibleItems = galleryItems.filter((item) => filter === "All" || filter === item.category);
  const count = visibleItems.length;
  const emptyMessage = "No photographs are available in this category yet.";
  return (
    <>
      <PageHero eyebrow="Gallery" title="A closer look at the SSV manufacturing environment." text="Explore photographs of the factory floor, manufacturing equipment, products, laboratory and offices." />
      <section className="section gallery-section">
        <div className="shell">
          <div className="gallery-filters" role="group" aria-label="Filter gallery">
            {galleryCategories.map((category) => (
              <button type="button" aria-pressed={filter === category} aria-controls="gallery-results" onClick={() => setFilter(category)} key={category}>{category}</button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {filter}: {count ? `${count} gallery ${count === 1 ? "item" : "items"}.` : emptyMessage}
          </p>
          <div id="gallery-results">
            {count ? (
              <div className="gallery-page-grid">
                {visibleItems.map((item) => "illustration" in item ? (
                  <IllustrationFigure key={item.illustration.filename} illustration={item.illustration} />
                ) : (
                  <figure className="gallery-photo" key={item.photo.src}>
                    <ProductPhoto photo={item.photo} />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="gallery-empty">
                <h2>{filter}</h2>
                <p>{emptyMessage}</p>
              </div>
            )}
          </div>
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

function FloatingContactActions({ go, path }: { go: (to: string) => void; path: string }) {
  return (
    <nav className="floating-contact" aria-label="Contact shortcuts">
      <a className="floating-chat" href={contact.whatsApp} target="_blank" rel="noopener noreferrer"
        aria-label="Chat with SSV on WhatsApp">
        <span className="contact-artwork"><img src="/assets/contact/whatsapp-icon.jpg" alt="" /></span>
        <span className="contact-tooltip" aria-hidden="true">Chat on WhatsApp</span>
      </a>
      <Link className="floating-contact-link" to="/contact" go={go} current={path === "/contact"}>
        <span className="contact-artwork"><img src="/assets/contact/contact-icon.png" alt="" /></span>
        <span className="sr-only">Contact Us</span>
        <span className="contact-tooltip" aria-hidden="true">Contact Us</span>
      </Link>
    </nav>
  );
}

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Contact SSV." text="Contact SSV Pipes and Fittings Private Limited by phone or WhatsApp." />
      <section className="section"><div className="shell contact-layout">
        <div className="contact-info">
          <SectionHeading eyebrow="Reach SSV" title="Manufacturing in Maharashtra." />
          <div className="contact-block">
            <span>Factory location</span>
            <p>Lote-Parshuram MIDC<br />Khed, Ratnagiri<br />Maharashtra, India</p>
          </div>
          <div className="contact-block">
            <span>Phone</span>
            <p>{contact.phoneNumber}</p>
          </div>
          <div className="quick-actions">
            <a href={contact.call}>Call SSV</a>
            <a href={contact.whatsApp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <figure className="contact-map">
          <figcaption>Map location: {contact.mapLabel}</figcaption>
          <div className="contact-map-frame">
            <iframe src={contact.mapEmbed} width="100%" height="100%" loading="lazy" allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin" title={`Google map showing ${contact.mapLabel} location`} />
          </div>
          <a href={contact.directions} target="_blank" rel="noopener noreferrer">Get Directions <Arrow /></a>
        </figure>
      </div></section>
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
    if (!productFragmentTarget()) main.current?.focus({ preventScroll: true });
  }, [path]);
  let page: ReactNode;
  if (path === "/") page = <Home go={go} />;
  else if (path === "/about") page = <About go={go} />;
  else if (path === "/journey") page = <Journey go={go} />;
  else if (path === "/mission-vision") page = <Mission />;
  else if (path === "/infrastructure") page = <Infrastructure />;
  else if (path === "/products") page = <Products go={go} />;
  else if (path.startsWith("/products/")) {
    const category = catalogue.find((item) => cataloguePath(item) === path);
    const product = catalogueProducts.find((item) => cataloguePath(item) === path);
    const parent = product && catalogue.find((item) => item.slug === product.category);
    if (category) page = <Products go={go} category={category} />;
    else if (product && parent) page = <ProductDetail product={product} category={parent} go={go} />;
    else page = <NotFound go={go} />;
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
      <FloatingContactActions go={go} path={path} />
    </>
  );
}
