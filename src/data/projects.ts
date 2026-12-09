export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type Project = {
  /** Optional results line shown under the subtitle. */
  impact?: string;
  id: string;
  title: string;
  /** Short role line shown above the title. */
  role: string;
  subtitle: string;
  tags: string;
  /** Optional small note shown under the links. */
  note?: string;
  image: ProjectImage;
  /** If set, the lightbox shows these instead of `image` (side by side). */
  lightboxImages?: ProjectImage[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "muralista",
    title: "Muralista Studio",
    role: "Design, development & architecture",
    subtitle: "Public site and private project workspace \u00b7 Next.js 16, Supabase",
    impact:
      "Replaces a binder of PDFs with one source of truth: wall measurements, surface conditions, schedules, status and approvals, each editable in place and attributed to whoever changed it.",
    tags: "Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4 with design tokens, PostgreSQL / Supabase, Row Level Security, Supabase Auth, Vitest, Vercel",
    note: "In progress. Built for a middle-school mural project, the pilot for a proposed ten-school district initiative.",
    links: [
      { label: "muralista.vercel.app", href: "https://muralista.vercel.app" },
      {
        label: "github.com/s3m4nt/muralista-studio",
        href: "https://github.com/s3m4nt/muralista-studio",
      },
    ],
    image: {
      src: "/images/projects/muralista.jpg",
      width: 729,
      height: 378,
      alt: "Muralista Studio homepage: a school building with a mural of oversized flowers behind the headline Transforming walls. Inspiring communities.",
    },
    lightboxImages: [
      {
        src: "/images/projects/muralista-full.jpg",
        width: 1399,
        height: 725,
        alt: "Muralista Studio homepage with the signed-in navigation, hero headline and the Schools, Libraries, Parks and Civic Spaces row",
        caption: "Public site",
      },
      {
        src: "/images/projects/muralista-workspace.jpg",
        width: 1148,
        height: 650,
        alt: "The project workspace: wall surfaces for the Bradshaw Mountain project, each measurement editable in place, widths and heights recorded as ranges with a measurements-verified checkbox, and a project status of Proposed",
        caption: "Project workspace",
      },
    ],
  },
  {
    id: "promo-system",
    title: "Promo & marketing",
    role: "Frontend development · Tailored Brands",
    subtitle: "Dynamic homepage campaigns · Men\u2019s Wearhouse & Jos. A. Bank",
    impact:
      "About 156,000 homepage views a week across both brands. The sale and free-shipping banners reached up to 46,000 shoppers a day.",
    tags: "React, Next.js, TypeScript, JavaScript, Node.js, SCSS, Pug templating & mixins, Design Tokens & Internal Design Systems",
    note: "Screenshots are from my time on the team. The live sites have since changed.",
    links: [
      { label: "menswearhouse.com", href: "https://www.menswearhouse.com" },
      { label: "josbank.com", href: "https://www.josbank.com" },
    ],
    image: {
      src: "/images/projects/promo-system.jpg",
      width: 2400,
      height: 1350,
      alt: "Men\u2019s Wearhouse and Jos. A. Bank homepages side by side, with the promo strip and hero campaign labeled",
    },
    lightboxImages: [
      {
        src: "/images/projects/promo-mw.jpg",
        width: 1497,
        height: 718,
        alt: "Men\u2019s Wearhouse homepage with a labeled hero campaign, Made for the Whole Party",
        caption: "Men\u2019s Wearhouse",
      },
      {
        src: "/images/projects/promo-jos.jpg",
        width: 1474,
        height: 718,
        alt: "Jos. A. Bank homepage with a labeled promo strip and Clearance Suits hero",
        caption: "Jos. A. Bank",
      },
    ],
  },
  {
    id: "sloan",
    title: "Sloan — official site",
    role: "Design, development & site management",
    subtitle: "Custom typography & e-commerce · Next.js rebuild",
    note: "Site since redesigned.",
    tags: "Next.js, Tailwind CSS, JavaScript, SCSS",
    image: {
      src: "/images/projects/sloan.jpg",
      width: 729,
      height: 407,
      alt: "Sloan website screenshot",
    },
    lightboxImages: [
      {
        src: "/images/projects/sloan-full.jpg",
        width: 1399,
        height: 793,
        alt: "Sloan discography page screenshot",
      },
    ],
  },
  {
    id: "jamc",
    title: "The Jesus and Mary Chain — official site",
    role: "Design, development & site management",
    subtitle:
      "Worldwide marketing hub & retail presence · Next.js rebuild",
    note: "Site since redesigned.",
    tags: "Next.js, Tailwind CSS, JavaScript, SCSS",
    image: {
      src: "/images/projects/jamc.jpg",
      width: 729,
      height: 407,
      alt: "The Jesus and Mary Chain website screenshot",
    },
    lightboxImages: [
      {
        src: "/images/projects/jamc-full.jpg",
        width: 1399,
        height: 793,
        alt: "The Jesus and Mary Chain homepage screenshot",
      },
    ],
  },
  {
    id: "ivy",
    title: "Ivy — music sync portfolio site",
    role: "Design, development & site management",
    subtitle: "Placement portfolio for supervisors & agencies",
    note: "Site since redesigned.",
    tags: "WordPress, JavaScript, CSS",
    image: {
      src: "/images/projects/ivy.jpg",
      width: 729,
      height: 407,
      alt: "Ivy website screenshot",
    },
    lightboxImages: [
      {
        src: "/images/projects/ivy-full.jpg",
        width: 1399,
        height: 761,
        alt: "Ivy All Hours page screenshot",
      },
    ],
  },
  {
    id: "fow",
    title: "Fountains of Wayne — official site",
    role: "Design, development & site management",
    subtitle: "Consolidated media, store & social into one hub",
    note: "Site since redesigned.",
    tags: "PHP, jQuery, Vanilla JavaScript, CSS",
    image: {
      src: "/images/projects/fow.jpg",
      width: 729,
      height: 407,
      alt: "Fountains of Wayne website screenshot",
    },
    lightboxImages: [
      {
        src: "/images/projects/fow-full.jpg",
        width: 1399,
        height: 786,
        alt: "Fountains of Wayne homepage screenshot",
      },
    ],
  },
];
