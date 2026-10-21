// Source: Diarch Group Company Profile 2026.

export const profile = {
  name: "Ranjan Kumarr Ojha",
  role: "Founder & Chairman, Diarch Group",
  location: "Patna, Bihar",
  tagline: ["Building trust.", "Creating growth.", "Transforming lives."],
  phone: "+91 92292 66955",
  email: "info@diarchgroup.com",
  website: "https://www.diarchgroup.com/",
  linkedin: "https://in.linkedin.com/in/ranjankmarojha",
  address: "H.N. 28, Basant Vihar Colony, Opp. Tapasaya Complex, Boring Road, Patna 800001",
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Verticals", href: "#verticals" },
  { label: "Projects", href: "#projects" },
  { label: "Mindset", href: "#mindset" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Investors", href: "#investors" },
] as const;

export const stats = [
  { count: 9, label: "Featured businesses" },
  { count: 500, prefix: "₹", suffix: "Cr", label: "Group vision target, 2030" },
  { count: 500, label: "Job creation target" },
  { count: 20, suffix: "+", label: "Export market target" },
];

export const verticals: { name: string; line: string; logo: string; href?: string; brands?: string[] }[] = [
  { name: "Diarch Homes", logo: "homes", line: "Real estate development", href: "https://www.diarchhomes.com/" },
  { name: "Diarch Buildcon", logo: "buildcon", line: "Construction & infrastructure", href: "https://www.diarchbuildcon.com/", brands: ["GrihaBandhu.com · House construction"] },
  { name: "Diarch International", logo: "international", line: "Import-export trade", href: "https://www.diarchinternational.com/", brands: ["DiarchGo · Quick commerce", "Diarch Organic · Premium FMCG", "KANSAARA · Royal kitchenware"] },
  { name: "Diarch Food Court", logo: "food-court", line: "Food & hospitality", href: "https://www.diarchfoodcourt.com/" },
  { name: "Diarch Marketing", logo: "marketing", line: "AI marketing solutions", href: "https://www.diarchmarketing.com/", brands: ["Paper bag plant", "RCC boundary plant", "RCC hume pipe plant"] },
  { name: "Diarch360", logo: "360", line: "Enterprise technology", href: "https://diarch360.com/" },
  { name: "Diarch News", logo: "news", line: "News channel", href: "https://diarchnews.com/" },
  { name: "Diarch Entertainment Network", logo: "entertainment", line: "Entertainment channel" },
  { name: "RKO Mindset", logo: "rko-mindset", line: "Sales training platform", href: "#mindset" },
];

export const projects = [
  { year: "2016", name: "Police Colony", place: "Naubatpur, Patna" },
  { year: "2018", name: "Arch Garden", place: "Naubatpur, Patna" },
  { year: "2019", name: "Asavari Gram", place: "Naubatpur, Patna" },
  { year: "2021", name: "Anand Lok", place: "Naubatpur, Patna" },
  { year: "2023", name: "Vaidic Village Phase 1", place: "Naubatpur, Patna" },
  { year: "2026", name: "Vaidic Village Phase 2", place: "Naubatpur, Patna" },
  { year: "2026", name: "Vaidic Village Phase 3", place: "Bihta, Patna" },
];

export const exports = [
  { product: "Rice, basmati & non-basmati", markets: "UAE, Saudi Arabia, UK, USA" },
  { product: "Premium spices", markets: "USA, UK, Malaysia, Bangladesh" },
  { product: "Makhana (fox nuts)", markets: "USA, UK, Malaysia, Bangladesh" },
  { product: "Seeds & pulses", markets: "UAE, Europe, SE Asia" },
  { product: "Diarch Organic FMCG", markets: "UAE, USA, NRI communities" },
];

export const organic = [
  { title: "Pure & natural", text: "Sourced from trusted farmer networks in Bihar, MP and Rajasthan." },
  { title: "Premium PET jar packaging", text: "Tamper-evident seals with QR provenance tracking on every product." },
  { title: "Distribution", text: "Modern trade, e-commerce (Amazon, Flipkart, Blinkit) and D2C." },
  { title: "Portfolio", text: "Spices, pulses, organic rice, seeds and premium grocery staples." },
];

export const goStats = [
  { value: "10 min", label: "Delivery promise" },
  { value: "5,000", label: "SKUs per store" },
  { value: "100+", label: "Dark stores by 2028" },
  { value: "₹100Cr", label: "GMV target, phase 1" },
];

export const revenueStreams = [
  { name: "Product sales", share: 60 },
  { name: "Delivery charges", share: 15 },
  { name: "DiarchGo+ membership", share: 12 },
  { name: "In-app brand marketing", share: 8 },
  { name: "B2B / institutional supply", share: 5 },
];

export const darkStore = [
  "1,200–2,500 sq ft hyper-local fulfilment centres",
  "Placed within 2 km of dense residential clusters",
  "Own tech platform: app, route optimisation, inventory AI",
  "Every dark store runs as an independent profit centre",
  "First locations: Boring Road, Kankarbagh, Ashiana Nagar",
];

export const roadmap = [
  { phase: "Phase 1", years: "2026–2028", theme: "Foundation & acceleration", goals: ["15+ real estate projects delivered", "25 DiarchGo dark stores", "Export to UAE, USA, KSA", "₹100Cr DiarchGo GMV", "1,000+ jobs created"] },
  { phase: "Phase 2", years: "2028–2031", theme: "Expansion & market leadership", goals: ["50+ cumulative projects", "100+ dark stores", "20+ export markets", "National FMCG in 15 states", "IPO readiness evaluation"] },
  { phase: "Phase 3", years: "2031–2035", theme: "National leadership & global presence", goals: ["100+ projects milestone", "₹3,000Cr group revenue", "Diarch Organic in 25+ countries", "10,000+ jobs created", "Recognised national brand"] },
];

export const projection = [
  [2026, 50], [2027, 100], [2028, 200], [2029, 350], [2030, 500],
  [2031, 750], [2032, 1000], [2033, 1500], [2034, 2000], [2035, 3000],
];

export const investorCase = [
  { title: "First-mover advantage", text: "Organised businesses in Bihar's underpenetrated markets: quick commerce, luxury real estate, organic FMCG." },
  { title: "Multi-vertical synergies", text: "Interconnected verticals bring real estate, commerce, technology and media into one group." },
  { title: "Visionary leadership", text: "A founder with deep Bihar market roots, tech fluency and a track record of execution." },
];
