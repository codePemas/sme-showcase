export interface DemoOrder {
  id: string;
  customer: string;
  serviceOrItem: string;
  slotOrChannel: string;
  amount: number;
  status: "Pending" | "Confirmed" | "Completed";
}

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  price: number;
  durationOrMeta: string;
  description: string;
  image: string;
}

export interface VerticalConfig {
  key: "consulting" | "salon" | "bistro" | "food";
  brandName: string;
  badgeLabel?: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  primaryCta: string;
  secondaryCta: string;
  mode: "booking" | "ordering";
  theme: "corporate-teal" | "editorial-gold" | "dark-luxury" | "studio-crimson";
  accentHex: string;
  whatsappNumber: string;
  defaultAddress: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  trustStats: { label: string; value: string }[];
  pillars: { title: string; detail: string }[];
  catalog: CatalogItem[];
  initialOrders: DemoOrder[];
}

export type VerticalKey = VerticalConfig["key"];

export const VERTICALS: Record<VerticalKey, VerticalConfig> = {
  consulting: {
    key: "consulting",
    brandName: "ABC Consultants",
    badgeLabel: "CONSULTING",
    tagline: "Strategy & Operational Growth",
    heroTitle: "Clarity & Execution for Growing Enterprises",
    heroSubtitle:
      "We partner with ambitious teams to streamline operations, strengthen financial controls, and unlock measurable growth.",
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Book Discovery Call",
    secondaryCta: "Explore Services",
    mode: "booking",
    theme: "corporate-teal",
    accentHex: "#0F766E",
    whatsappNumber: "27820000001",
    defaultAddress: "14 Oxford Street, Central, East London, 5201",
    coordinates: { lat: -33.0153, lng: 27.9116 },
    trustStats: [
      { label: "Client Retention", value: "94%" },
      { label: "Avg. ROI Lift", value: "3.2x" },
      { label: "Advisory Sprints", value: "140+" },
      { label: "Response SLA", value: "< 4 hrs" },
    ],
    pillars: [
      {
        title: "Operational Diagnostics",
        detail:
          "Pinpoint workflow bottlenecks and cost leaks within the first two weeks of engagement.",
      },
      {
        title: "Scalable Systems",
        detail:
          "Replace fragmented spreadsheets with clear SOPs, live KPIs, and accountable ownership.",
      },
      {
        title: "Hands-On Implementation",
        detail:
          "We stay through rollout and team onboarding so strategy actually sticks on the ground.",
      },
    ],
    catalog: [
      {
        id: "con-1",
        name: "Executive Growth Audit",
        category: "Strategy",
        price: 2800,
        durationOrMeta: "90 mins • Virtual or On-site",
        description:
          "Deep-dive review of unit economics, sales pipeline, and operational bottlenecks with a 30-day action plan.",
        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "con-2",
        name: "Process & SOP Blueprint",
        category: "Operations",
        price: 4500,
        durationOrMeta: "2-Week Sprint",
        description:
          "Standard operating procedures, role clarity, and workflow automation map tailored to your team.",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "con-3",
        name: "Quarterly Board Advisory",
        category: "Leadership",
        price: 6200,
        durationOrMeta: "Monthly Retainer",
        description:
          "Ongoing financial & operational review, hiring guidance, and expansion milestones for founders.",
        image:
          "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    initialOrders: [
      {
        id: "ADV-104",
        customer: "Sipho Dlamini",
        serviceOrItem: "Executive Growth Audit",
        slotOrChannel: "Thu 10:00 • Zoom",
        amount: 2800,
        status: "Confirmed",
      },
      {
        id: "ADV-105",
        customer: "Naledi Khumalo",
        serviceOrItem: "Process & SOP Blueprint",
        slotOrChannel: "Fri 14:00 • On-site",
        amount: 4500,
        status: "Pending",
      },
      {
        id: "ADV-106",
        customer: "Pieter van der Merwe",
        serviceOrItem: "Quarterly Board Advisory",
        slotOrChannel: "Mon 09:00 • Boardroom",
        amount: 6200,
        status: "Completed",
      },
    ],
  },
  salon: {
    key: "salon",
    brandName: "Milani Parlour",
    badgeLabel: "SALON",
    tagline: "Hair, Skin & Holistic Aesthetics",
    heroTitle: "Crafted Beauty in a Calm Sanctuary",
    heroSubtitle:
      "Precision cuts, restorative skin treatments, and unhurried care designed around your natural features.",
    heroImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Reserve Appointment",
    secondaryCta: "View Treatment Menu",
    mode: "booking",
    theme: "editorial-gold",
    accentHex: "#B45309",
    whatsappNumber: "27820000002",
    defaultAddress: "28 Pearce Street, Berea, East London, 5241",
    coordinates: { lat: -32.9964, lng: 27.9082 },
    trustStats: [
      { label: "Verified Reviews", value: "4.9 ★" },
      { label: "Senior Stylists", value: "8" },
      { label: "Repeat Guests", value: "89%" },
      { label: "Consultation", value: "Complimentary" },
    ],
    pillars: [
      {
        title: "Tailored Consultation",
        detail:
          "Every appointment begins with hair/skin diagnostics so results suit your lifestyle and maintenance rhythm.",
      },
      {
        title: "Clean Formulations",
        detail:
          "Gentle, salon-grade botanical and clinical products chosen for long-term hair and barrier health.",
      },
      {
        title: "Punctual Scheduling",
        detail:
          "Transparent session durations and instant slot booking with zero waiting-room friction.",
      },
    ],
    catalog: [
      {
        id: "sal-1",
        name: "Signature Cut, Silk Blowout & Gloss",
        category: "Hair Studio",
        price: 780,
        durationOrMeta: "75 mins",
        description:
          "Customized precision cut, soothing scalp cleanse, mirror-shine gloss treatment, and bouncy finish.",
        image:
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "sal-2",
        name: "Glass-Skin Barrier Facial",
        category: "Skin Ritual",
        price: 950,
        durationOrMeta: "60 mins",
        description:
          "Gentle enzymatic exfoliation, deep hydration infusion, lymphatic massage, and LED recovery.",
        image:
          "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "sal-3",
        name: "Builder Gel Manicure & Cuticle Care",
        category: "Nail Bar",
        price: 520,
        durationOrMeta: "50 mins",
        description:
          "Detailed cuticle refinement, strengthening BIAB overlay, and high-gloss or sheer neutral finish.",
        image:
          "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    initialOrders: [
      {
        id: "SAL-201",
        customer: "Zanele Mthembu",
        serviceOrItem: "Glass-Skin Barrier Facial",
        slotOrChannel: "Today 11:30 • Suite 2",
        amount: 950,
        status: "Confirmed",
      },
      {
        id: "SAL-202",
        customer: "Chloe Botha",
        serviceOrItem: "Signature Cut, Silk Blowout & Gloss",
        slotOrChannel: "Today 14:00 • Chair 4",
        amount: 780,
        status: "Pending",
      },
      {
        id: "SAL-203",
        customer: "Ayanda Ndlovu",
        serviceOrItem: "Builder Gel Manicure & Cuticle Care",
        slotOrChannel: "Yesterday • Nail Bar",
        amount: 520,
        status: "Completed",
      },
    ],
  },
  bistro: {
    key: "bistro",
    brandName: "Xoli & Dine",
    badgeLabel: "BISTRO",
    tagline: "Wood-Fired Grill & Evening Bistro",
    heroTitle: "Flame-Kissed Plates & Warm Evenings",
    heroSubtitle:
      "Prime cuts over open hardwood, seasonal small plates, and cellar pours crafted for unhurried nights out.",
    heroImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Book a Table",
    secondaryCta: "View Evening Menu",
    mode: "booking",
    theme: "dark-luxury",
    accentHex: "#D97706",
    whatsappNumber: "27820000003",
    defaultAddress: "42 Beach Road, Nahoon, East London, 5241",
    coordinates: { lat: -32.9818, lng: 27.9437 },
    trustStats: [
      { label: "Guest Rating", value: "4.8 ★" },
      { label: "Dry-Aged Cuts", value: "28 Days" },
      { label: "Seats Available", value: "64" },
      { label: "Table Hold", value: "15 mins" },
    ],
    pillars: [
      {
        title: "Open-Fire Craft",
        detail:
          "Sourced from trusted local farms and seared over seasoned hardwood for rich, balanced smoke.",
      },
      {
        title: "Curated Pairings",
        detail:
          "Thoughtful wines, signature craft pours, and zero-proof botanicals matched to every course.",
      },
      {
        title: "Effortless Reservations",
        detail:
          "Pick your party size and seating time in seconds with instant table confirmation.",
      },
    ],
    catalog: [
      {
        id: "bis-1",
        name: "350g Prime Ribeye & Bone Marrow Butter",
        category: "From the Grill",
        price: 345,
        durationOrMeta: "90 min seating",
        description:
          "Chargrilled over oak embers with roasted garlic marrow butter, triple-cooked chips, and charred greens.",
        image:
          "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "bis-2",
        name: "Smoked Pork Belly & Charred Pineapple",
        category: "Signature Mains",
        price: 245,
        durationOrMeta: "75 min seating",
        description:
          "Slow-braised crispy pork belly glazed in chili-tamarind reduction with creamy stone-ground polenta.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "bis-3",
        name: "Chef's Tasting Table for Two",
        category: "Shared Experience",
        price: 690,
        durationOrMeta: "2 hr seating",
        description:
          "Four-course shared tasting journey featuring starters, wood-fired prime cut, sides, and dessert.",
        image:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    initialOrders: [
      {
        id: "BIS-310",
        customer: "Lwazi Mbeki",
        serviceOrItem: "Chef's Tasting Table for Two",
        slotOrChannel: "Tonight 19:30 • Window 4",
        amount: 690,
        status: "Confirmed",
      },
      {
        id: "BIS-311",
        customer: "Hannah Pretorius",
        serviceOrItem: "350g Prime Ribeye & Bone Marrow Butter",
        slotOrChannel: "Tonight 20:15 • Booth 2",
        amount: 345,
        status: "Pending",
      },
      {
        id: "BIS-312",
        customer: "Kabelo Tshabalala",
        serviceOrItem: "Smoked Pork Belly & Charred Pineapple",
        slotOrChannel: "Last Night • Patio 6",
        amount: 245,
        status: "Completed",
      },
    ],
  },
  food: {
    key: "food",
    brandName: "Ma'Bhega's food corner",
    badgeLabel: "/FOOD",
    tagline: "Artisanal Bowls, Burgers & Fast Delivery",
    heroTitle: "Fresh Bowls & Smash Burgers Fast",
    heroSubtitle:
      "Signature bowls, wood-fired smash burgers, and house sauces—ordered in three taps and sent straight to our kitchen.",
    heroImage:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Order Now",
    secondaryCta: "Browse Menu",
    mode: "ordering",
    theme: "studio-crimson",
    accentHex: "#B8292F",
    whatsappNumber: "27820000004",
    defaultAddress: "9 Fleet Street, Quigney, East London, 5201",
    coordinates: { lat: -33.0234, lng: 27.9154 },
    trustStats: [
      { label: "Avg. Prep Time", value: "18 mins" },
      { label: "Daily Orders", value: "210+" },
      { label: "Fresh Ingredients", value: "100%" },
      { label: "WhatsApp Checkout", value: "Instant" },
    ],
    pillars: [
      {
        title: "Cooked to Order",
        detail:
          "Every burger is smashed on a hot seasoned flat-top and every bowl is assembled fresh when your order lands.",
      },
      {
        title: "Zero-Friction Ordering",
        detail:
          "Build your basket in seconds and send a structured ticket straight to our counter via WhatsApp.",
      },
      {
        title: "Consistent Portions",
        detail:
          "Standardized weights, bold house dressings, and crisp packaging that travels well.",
      },
    ],
    catalog: [
      {
        id: "fod-1",
        name: "Double Crisp Smash Burger & Fries",
        category: "Smash Burgers",
        price: 125,
        durationOrMeta: "15–20 mins",
        description:
          "Two lacy-edged beef patties, aged cheddar, caramelized onions, house burger sauce, and seasoned fries.",
        image:
          "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "fod-2",
        name: "Charred Chicken & Herb Grain Bowl",
        category: "Power Bowls",
        price: 110,
        durationOrMeta: "12–18 mins",
        description:
          "Flame-grilled chicken thigh, warm grains, roasted sweet potato, avocado, pickled slaw, and lemon herb dressing.",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "fod-3",
        name: "Crispy Loaded Box Meal for Two",
        category: "Combo Boxes",
        price: 235,
        durationOrMeta: "20–25 mins",
        description:
          "Two signature mains, loaded fries, two house dips, and chilled drinks—built for quick sharing.",
        image:
          "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    initialOrders: [
      {
        id: "FOD-408",
        customer: "Thando Nkosi",
        serviceOrItem: "2x Double Crisp Smash Burger & Fries",
        slotOrChannel: "WhatsApp • Delivery",
        amount: 250,
        status: "Confirmed",
      },
      {
        id: "FOD-409",
        customer: "Mikayla Jacobs",
        serviceOrItem: "Charred Chicken & Herb Grain Bowl",
        slotOrChannel: "WhatsApp • Collection",
        amount: 110,
        status: "Pending",
      },
      {
        id: "FOD-410",
        customer: "Sibusiso Mokoena",
        serviceOrItem: "Crispy Loaded Box Meal for Two",
        slotOrChannel: "Walk-in • Counter",
        amount: 235,
        status: "Completed",
      },
    ],
  },
};