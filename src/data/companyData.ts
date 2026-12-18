/**
 * Single verified source of truth for all DTactics IT company details.
 * Extracted exclusively from https://dtacticsit.com/ — no invented services,
 * products, portfolio projects, clients, certifications, or statistics.
 */

export type ShapeId =
  | "brain"
  | "scatter"
  | "web-design"
  | "web-development"
  | "ui-ux-design"
  | "cloud-services"
  | "digital-marketing"
  | "custom-programming"
  | "pos-retail"
  | "agentic-ai"
  | "ai-automation"
  | "ai-ml"
  | "stream"
  | "globe"
  | "logo";

export interface HeroSlide {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  accentHex: string;
}

export interface ServiceItem {
  index: number;
  slug: Exclude<ShapeId, "brain" | "scatter" | "stream" | "globe" | "logo">;
  title: string;
  desc: string;
  headline: string;
  problem: string;
  deliver: string[];
  benefits: string[];
  technologies: string[];
  accentHex: string;
  iconName:
    | "Palette"
    | "Code2"
    | "Layers"
    | "Cloud"
    | "TrendingUp"
    | "Terminal"
    | "ShoppingBag"
    | "Bot"
    | "Workflow"
    | "BrainCircuit";
  shapeLabel: string;
}

export interface ProductSolution {
  title: string;
  description: string;
  accentHex: string;
  iconName: "Bot" | "Workflow" | "Code2";
  relatedServiceSlug: ServiceItem["slug"];
  capabilities: string[];
  imageSrc?: string;
  imageAlt?: string;
  details?: string;
  objective?: string;
  externalUrl?: string;
  linkLabel?: string;
  capabilitiesHeading?: string;
}

export interface WhyChooseItem {
  title: string;
  desc: string;
  accentHex: string;
  iconName: "Globe2" | "Shield" | "Maximize2" | "Users";
}

export interface ApproachStep {
  step: string;
  title: string;
  desc: string;
  accentHex: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  accentHex: string;
}

export interface ValueItem {
  title: string;
  desc: string;
  accentHex: string;
  iconName: "Lightbulb" | "ShieldCheck" | "Handshake" | "TrendingUp" | "Globe2" | "Award";
}

export interface TechnologyEntry {
  name: string;
  category: "Design & Frontend" | "Backend & Custom" | "Cloud & DevOps" | "AI & Data" | "QA & Growth";
  accentHex: string;
  relatedServiceSlug: ServiceItem["slug"];
}

export interface LegalSection {
  heading: string;
  body: string;
}

export const BRAND_COLORS = {
  burgundy: "#A10F48",
  cyan: "#159BCB",
  orange: "#F29A16",
  gold: "#E6C51B",
  lime: "#82B923",
  navy: "#101A45",
  white: "#FFFFFF",
} as const;

export const COMPANY_INFO = {
  name: "DTactics IT",
  fullName: "D'Tactics Information Technologies",
  domain: "https://dtacticsit.com",
  email: "dinesh.s@dtacticsit.com",
  phoneRaw: "919940071971",
  phoneDisplay: "+91 99400 71971",
  whatsappMessage: "Hello DTactics IT, I would like to discuss my project.",
  whatsappUrl: `https://wa.me/919940071971?text=${encodeURIComponent(
    "Hello DTactics IT, I would like to discuss my project."
  )}`,
  metaTitle: "DTactics IT | Digital Transformation & IT Solutions",
  metaDescription:
    "DTactics IT empowers businesses with scalable software, intelligent automation, cloud platforms, and AI-driven solutions. Offices in Chennai, Toronto, and Paris.",
  ogTitle: "DTactics IT | Engineering Digital Excellence",
  ogDescription:
    "Global digital transformation partner delivering enterprise-grade IT solutions, cloud services, and AI innovation.",
  footerTagline:
    "DTactics IT empowers businesses with innovative technology, creative digital solutions, and smart software to build a better digital future.",
  offices: [
    {
      name: "Chennai, Tamil Nadu, India",
      shortLocation: "Chennai, India",
      fullLocation: "",
      email: "dinesh.s@dtacticsit.com",
      region: "India",
      accentHex: BRAND_COLORS.cyan,
    },
    {
      name: "Toronto, Ontario, Canada",
      shortLocation: "Toronto, Canada",
      fullLocation: "",
      email: "chakkaravarthi.s@dtacticsit.com",
      region: "North America",
      accentHex: BRAND_COLORS.orange,
    },
    {
      name: "Paris, France",
      shortLocation: "Paris, France",
      fullLocation: "",
      email: "Gladwin@dtacticsit.com",
      region: "Europe",
      accentHex: BRAND_COLORS.lime,
    },
  ],
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "digital-excellence",
    label: "01 · Digital Excellence",
    title: "Engineering Digital Excellence for a Smarter Tomorrow",
    subtitle:
      "DTactics IT empowers businesses with scalable software, intelligent automation, modern cloud platforms, and performance-driven digital solutions built to grow with you.",
    accentHex: BRAND_COLORS.cyan,
  },
  {
    id: "cloud-first",
    label: "02 · Cloud-First Scale",
    title: "Cloud-First Solutions for Enterprise Scale",
    subtitle:
      "Migrate, optimize, and manage your cloud infrastructure with AWS & Azure expertise. Secure, scalable, and always-on.",
    accentHex: BRAND_COLORS.lime,
  },
  {
    id: "ai-ml",
    label: "03 · AI & Machine Learning",
    title: "AI & Machine Learning That Drives Results",
    subtitle:
      "Harness the power of intelligent automation and predictive analytics to transform your business operations.",
    accentHex: BRAND_COLORS.orange,
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Us",
  homeHeading: "Your Global Technology Partner",
  homeSummary:
    "DTactics IT delivers secure, scalable, and future-ready digital ecosystems. With presence in India and Canada, we help organizations modernize technology, optimize operations, and accelerate sustainable growth.",
  pageEyebrow: "About DTactics IT",
  pageHeading: "Engineering Digital Excellence Since Day One",
  pageIntro:
    "DTactics IT partners with ambitious organizations to design, build, and optimize transformative digital solutions that unlock efficiency, automation, and long-term growth.",
  storyEyebrow: "Our Story",
  storyHeading: "From Vision to Global Impact",
  storyParagraphs: [
    "Founded with a mission to bridge the gap between complex technology and business outcomes, DTactics IT has grown into a trusted partner for enterprises across industries. With offices in Chennai, India; Toronto, Canada; and Paris, France, we combine deep technical expertise with strategic thinking to deliver solutions that drive real growth.",
    "Our team of engineers, designers, and strategists work collaboratively to craft digital ecosystems that are secure, scalable, and built for the long term. We don't just build software — we engineer competitive advantages.",
  ],
  ctaHeading: "Ready to Transform Your Business?",
  ctaSubtext: "Let's discuss how DTactics IT can accelerate your digital journey.",
  ctaLabel: "Contact Us Today",
} as const;

export const COMPANY_STATS: StatItem[] = [
  {
    value: 3,
    suffix: "",
    label: "Global Locations",
    accentHex: BRAND_COLORS.orange,
  },
  {
    value: 5,
    suffix: "+",
    label: "Years Experience",
    accentHex: BRAND_COLORS.lime,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: 0,
    slug: "web-design",
    title: "Web Design",
    desc: "Stunning, conversion-focused websites with modern aesthetics and intuitive navigation that elevate your brand.",
    headline: "Designs That Convert & Captivate",
    problem:
      "In today's digital-first world, your website is your most powerful sales tool. Poor design means lost revenue, high bounce rates, and diminished brand credibility.",
    deliver: [
      "Custom responsive layouts",
      "Brand-aligned visual systems",
      "Conversion-optimized page structures",
      "Interactive prototypes & mockups",
    ],
    benefits: [
      "Higher conversion rates",
      "Stronger brand perception",
      "Lower bounce rates",
      "Mobile-first experience",
    ],
    technologies: ["Figma", "Adobe XD", "Webflow", "Tailwind CSS", "Framer"],
    accentHex: BRAND_COLORS.burgundy,
    iconName: "Palette",
    shapeLabel: "Layout Frame",
  },
  {
    index: 1,
    slug: "web-development",
    title: "Web Development",
    desc: "High-performance, scalable web applications built with cutting-edge frameworks and clean architecture.",
    headline: "High-Performance Web Applications",
    problem:
      "Legacy systems, slow load times, and poor scalability are holding your business back. You need modern web architecture that performs under pressure.",
    deliver: [
      "Custom web applications",
      "API development & integrations",
      "Progressive web apps (PWA)",
      "E-commerce platforms",
    ],
    benefits: [
      "Sub-second load times",
      "99.9% uptime",
      "Seamless third-party integrations",
      "Scalable architecture",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB"],
    accentHex: BRAND_COLORS.cyan,
    iconName: "Code2",
    shapeLabel: "Code Brackets",
  },
  {
    index: 2,
    slug: "ui-ux-design",
    title: "UI / UX Design",
    desc: "Research-driven user experience design that creates seamless, delightful digital journeys.",
    headline: "User Experiences That Delight",
    problem:
      "Complex interfaces frustrate users and drive them to competitors. Great UX is the difference between adoption and abandonment.",
    deliver: [
      "User research & personas",
      "Wireframes & information architecture",
      "Interactive prototyping",
      "Usability testing",
    ],
    benefits: [
      "Increased user retention",
      "Reduced support tickets",
      "Higher task completion rates",
      "Accessible design",
    ],
    technologies: ["Figma", "Maze", "Hotjar", "UserTesting", "Miro"],
    accentHex: BRAND_COLORS.orange,
    iconName: "Layers",
    shapeLabel: "Layered Artboards",
  },
  {
    index: 3,
    slug: "cloud-services",
    title: "Cloud Services",
    desc: "AWS & Azure cloud migration, optimization, and managed infrastructure for enterprise workloads.",
    headline: "Enterprise Cloud Infrastructure",
    problem:
      "On-premise infrastructure limits agility, increases costs, and creates security vulnerabilities. The cloud is no longer optional — it's essential.",
    deliver: [
      "Cloud migration strategy",
      "AWS & Azure architecture",
      "Serverless computing",
      "Cloud cost optimization",
    ],
    benefits: [
      "60% cost reduction",
      "Infinite scalability",
      "Enhanced security posture",
      "Disaster recovery",
    ],
    technologies: ["AWS", "Azure", "Terraform", "Kubernetes", "Docker", "CloudFormation"],
    accentHex: BRAND_COLORS.lime,
    iconName: "Cloud",
    shapeLabel: "Cloud Architecture",
  },
  {
    index: 4,
    slug: "digital-marketing",
    title: "Digital Marketing",
    desc: "Data-driven marketing strategies that increase visibility, engagement, and conversions.",
    headline: "Data-Driven Growth Marketing",
    problem:
      "Without a strategic digital presence, you're invisible to your target audience. Random marketing spend yields random results.",
    deliver: [
      "SEO strategy & execution",
      "Content marketing",
      "PPC campaign management",
      "Social media strategy",
    ],
    benefits: [
      "Increased organic traffic",
      "Higher ROI on ad spend",
      "Stronger brand authority",
      "Qualified lead generation",
    ],
    technologies: ["Google Analytics", "SEMrush", "HubSpot", "Google Ads", "Meta Ads"],
    accentHex: BRAND_COLORS.gold,
    iconName: "TrendingUp",
    shapeLabel: "Growth Signal",
  },
  {
    index: 5,
    slug: "custom-programming",
    title: "Custom Programming",
    desc: "Bespoke software solutions tailored to your unique business processes and requirements.",
    headline: "Bespoke Software Solutions",
    problem:
      "Off-the-shelf software can't address your unique workflows. Custom solutions eliminate compromises and create competitive advantages.",
    deliver: [
      "Custom application development",
      "System integrations",
      "Legacy modernization",
      "Workflow automation",
    ],
    benefits: [
      "Perfect-fit solutions",
      "Competitive advantage",
      "Reduced manual processes",
      "Full ownership & control",
    ],
    technologies: ["Python", "Java", ".NET", "React", "Node.js", "Go"],
    accentHex: BRAND_COLORS.cyan,
    iconName: "Terminal",
    shapeLabel: "Precision Gear",
  },
  {
    index: 6,
    slug: "pos-retail",
    title: "POS & Retail Solutions",
    desc: "Modern point-of-sale systems and retail technology for seamless customer experiences.",
    headline: "Modern Retail Technology",
    problem:
      "Outdated POS systems create friction, data silos, and poor customer experiences. Modern retail demands connected, intelligent solutions.",
    deliver: [
      "Cloud-based POS systems",
      "Inventory management",
      "Customer loyalty programs",
      "Multi-channel integration",
    ],
    benefits: [
      "Faster transactions",
      "Real-time inventory",
      "Customer insights",
      "Omnichannel experience",
    ],
    technologies: ["Square", "Shopify", "React Native", "Node.js", "PostgreSQL"],
    accentHex: BRAND_COLORS.orange,
    iconName: "ShoppingBag",
    shapeLabel: "Smart Terminal",
  },
  {
    index: 7,
    slug: "agentic-ai",
    title: "AI Agents  &  Agentic AI ",
    desc: "Autonomous AI agents that reason, plan, collaborate, and execute complex business tasks.",
    headline: "Intelligent Agents That Take Action",
    problem:
      "Traditional automation is rigid and reactive. Agentic AI systems can understand goals, coordinate tools, make decisions, and complete multi-step work with human oversight.",
    deliver: [
      "Custom AI agents and copilots",
      "Multi-agent orchestration",
      "RAG and knowledge integrations",
      "Tool, API, and workflow access",
      "Human-in-the-loop controls",
    ],
    benefits: [
      "Autonomous task execution",
      "Faster complex workflows",
      "24/7 operational support",
      "Context-aware decisions",
    ],
    technologies: [
      "LangChain",
      "LangGraph",
      "OpenAI",
      "Anthropic",
      "Python",
      "Vector Databases",
    ],
    accentHex: BRAND_COLORS.burgundy,
    iconName: "Bot",
    shapeLabel: "Agent Network",
  },
  {
    index: 8,
    slug: "ai-automation",
    title: "AI Automation",
    desc: "Smart workflow automation that connects AI, applications, data, and teams.",
    headline: "Automate Workflows. Amplify Productivity.",
    problem:
      "Repetitive operations consume valuable team time and create avoidable delays. AI-powered automation removes manual bottlenecks while keeping your processes connected and measurable.",
    deliver: [
      "Business process automation",
      "Document and data processing",
      "Lead and customer workflows",
      "Cross-app integrations",
      "AI-assisted approvals",
    ],
    benefits: [
      "Reduced manual effort",
      "Faster response times",
      "Consistent operations",
      "Scalable business processes",
    ],
    technologies: ["n8n", "Zapier", "Make", "Power Automate", "REST APIs", "Webhooks"],
    accentHex: BRAND_COLORS.lime,
    iconName: "Workflow",
    shapeLabel: "Workflow Engine",
  },
  {
    index: 9,
    slug: "ai-ml",
    title: "AI & Machine Learning",
    desc: "Intelligent automation and predictive analytics powered by cutting-edge AI models.",
    headline: "Intelligent Solutions That Learn",
    problem:
      "Data is your most valuable asset, but without AI, it's just noise. Transform raw data into actionable intelligence and automated decisions.",
    deliver: [
      "ML model development",
      "Natural language processing",
      "Computer vision solutions",
      "Predictive analytics",
    ],
    benefits: [
      "Automated decision-making",
      "Predictive insights",
      "Operational efficiency",
      "Personalized experiences",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "OpenAI",
      "AWS SageMaker",
      "Hugging Face",
    ],
    accentHex: BRAND_COLORS.gold,
    iconName: "BrainCircuit",
    shapeLabel: "Neural Lattice",
  },
];

export const PRODUCT_SOLUTIONS: ProductSolution[] = [
  {
    title: "School Project - Smart Student Learning & Exam Preparation Platform",
    description:
      "A smart educational platform designed to help students prepare for their school examinations based on their current grade and academic level. Students can select their class, access relevant subjects, study learning materials, practise exam questions, and take mock tests based on their syllabus.",
    accentHex: BRAND_COLORS.burgundy,
    iconName: "Bot",
    relatedServiceSlug: "custom-programming",
    imageSrc: "/images/school-project.png",
    details:
      "The platform evaluates students' performance, identifies their strengths and weaknesses, tracks their learning progress, and provides personalized study recommendations to improve their knowledge and exam readiness.",
    objective:
      "To make learning easier, smarter, and more effective by providing grade-based study materials, practice tests, performance analysis, and exam preparation support.",
    capabilities: [
      "Grade-based subjects and study materials",
      "Syllabus-aligned practice questions",
      "Online mock tests",
      "Progress and performance analysis",
      "Personalized study recommendations",
    ],
  },
  {
    title: "Smart Campaign Management Platform",
    description:
      "A powerful digital campaign management platform designed to help businesses create, manage, and launch interactive promotional campaigns to attract customers and increase engagement.",
    accentHex: BRAND_COLORS.cyan,
    iconName: "Workflow",
    relatedServiceSlug: "ai-automation",
    imageSrc: "/images/Smart Campaign.png",
    imageAlt: "Smart Campaign Management Platform",
    externalUrl: "https://campaign.dtacticsit.com/",
    linkLabel: "Visit Smart Campaign Platform",
    capabilitiesHeading: "Key Features",
    details:
      "The platform enables businesses to create exciting campaigns, interactive games, promotional activities, customer participation experiences, and special offers. It provides centralized campaign management, real-time participation tracking, performance analytics, and multi-location support.",
    objective:
      "To transform traditional promotions into interactive digital experiences that attract customers, increase participation, strengthen brand engagement, and support business growth.",
    capabilities: [
      "Create & Manage Campaigns",
      "Interactive Games & Activities",
      "Customer Engagement",
      "Promotional Offers & Rewards",
      "QR Code-Based Campaign Access",
      "Real-Time Participation Tracking",
      "Campaign Analytics & Reports",
      "Multi-Location Management",
      "Customer Engagement Insights",
    ],
  },
  {
    title: "CRM (Customer Relationship Management)",
    description:
      "A smart software system that helps businesses manage customer information, track leads, follow up with customers, and maintain strong customer relationships.",
    accentHex: BRAND_COLORS.lime,
    iconName: "Workflow",
    relatedServiceSlug: "custom-programming",
    imageSrc: "/images/crm.png",
    imageAlt: "CRM (Customer Relationship Management)",
    externalUrl: "https://crm.dtacticsit.com/",
    linkLabel: "Visit CRM Platform",
    capabilitiesHeading: "Key Features",
    details:
      "CRM stores customer details, purchase history, communication records, sales activities, and follow-up reminders in one centralized platform. It helps businesses improve customer service, increase sales, save time, and grow through better customer management.",
    objective:
      "Manage Customers. Build Relationships. Grow Business.",
    capabilities: [
      "Centralized Customer Records",
      "Lead and Sales Tracking",
      "Customer Follow-Up Management",
      "Purchase History",
      "Communication Records",
      "Sales Activity Tracking",
      "Follow-Up Reminders",
    ],
  },
  {
    title: "OCR (Optical Character Recognition)",
    description:
      "OCR is a technology that automatically detects and extracts text from images, scanned documents, PDFs, bills, and ID cards.",
    accentHex: BRAND_COLORS.orange,
    iconName: "Workflow",
    relatedServiceSlug: "ai-automation",
    imageSrc: "/images/ocr.png",
    imageAlt: "OCR (Optical Character Recognition)",
    linkLabel: "Discuss OCR Solution",
    capabilitiesHeading: "Key Features",
    details:
      "It converts printed or handwritten content into digital, editable text, reducing manual data entry and saving time. OCR helps businesses automate document processing, extract important information, improve data accuracy, and integrate information into CRM, Excel, and other business systems.",
    objective:
      "Scan. Extract. Convert. Automate.",
    capabilities: [
      "Text Extraction from Images",
      "Scanned Document Processing",
      "PDF Text Recognition",
      "Bills and Invoice Processing",
      "ID Card Data Extraction",
      "Handwritten and Printed Text",
      "Business System Integration",
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    title: "Global Delivery Model",
    desc: "Seamless delivery from Chennai, Toronto, and Paris with follow-the-sun support.",
    accentHex: BRAND_COLORS.cyan,
    iconName: "Globe2",
  },
  {
    title: "Enterprise-Grade Security",
    desc: "SOC-compliant infrastructure and secure development practices.",
    accentHex: BRAND_COLORS.burgundy,
    iconName: "Shield",
  },
  {
    title: "Scalable Architectures",
    desc: "Solutions designed to grow with your business from day one.",
    accentHex: BRAND_COLORS.orange,
    iconName: "Maximize2",
  },
  {
    title: "Agile & Transparent",
    desc: "Clear communication, iterative sprints, and full project visibility.",
    accentHex: BRAND_COLORS.lime,
    iconName: "Users",
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Discover & Strategize",
    desc: "Deep-dive into your business goals, challenges, and technical landscape.",
    accentHex: BRAND_COLORS.cyan,
  },
  {
    step: "02",
    title: "Design & Architect",
    desc: "Blueprint scalable solutions with user-centered design thinking.",
    accentHex: BRAND_COLORS.burgundy,
  },
  {
    step: "03",
    title: "Develop & Integrate",
    desc: "Build, test, and integrate with agile precision and quality focus.",
    accentHex: BRAND_COLORS.orange,
  },
  {
    step: "04",
    title: "Optimize & Scale",
    desc: "Continuous improvement, monitoring, and strategic scaling.",
    accentHex: BRAND_COLORS.lime,
  },
];

/**
 * Solution focus cards derived strictly from existing DTactics IT hero/service
 * statements for the horizontal 3D delivery & solutions showcase.
 */
export const SHOWCASE_SOLUTIONS = [
  ...APPROACH_STEPS.map((item) => ({
    id: `step-${item.step}`,
    badge: `Approach · ${item.step}`,
    step: item.step,
    title: item.title,
    desc: item.desc,
    accentHex: item.accentHex,
    linkTo: "/services",
    linkLabel: "Explore Services",
  })),
  {
    id: "solution-cloud",
    badge: "Enterprise Solution",
    step: "05",
    title: "Cloud-First Solutions for Enterprise Scale",
    desc: "Migrate, optimize, and manage your cloud infrastructure with AWS & Azure expertise. Secure, scalable, and always-on.",
    accentHex: BRAND_COLORS.lime,
    linkTo: "/services/cloud-services",
    linkLabel: "Cloud Services",
  },
  {
    id: "solution-ai",
    badge: "Enterprise Solution",
    step: "06",
    title: "AI & Machine Learning That Drives Results",
    desc: "Harness the power of intelligent automation and predictive analytics to transform your business operations.",
    accentHex: BRAND_COLORS.gold,
    linkTo: "/services/ai-ml",
    linkLabel: "AI & Machine Learning",
  },
] as const;

export const COMPANY_VALUES: ValueItem[] = [
  {
    title: "Innovation First",
    desc: "We push boundaries with cutting-edge technology to deliver future-ready solutions.",
    accentHex: BRAND_COLORS.cyan,
    iconName: "Lightbulb",
  },
  {
    title: "Trust & Security",
    desc: "Enterprise-grade security and transparent processes you can rely on.",
    accentHex: BRAND_COLORS.burgundy,
    iconName: "ShieldCheck",
  },
  {
    title: "Client Partnership",
    desc: "We invest in long-term relationships, not just one-time projects.",
    accentHex: BRAND_COLORS.orange,
    iconName: "Handshake",
  },
  {
    title: "Scalable Growth",
    desc: "Architectures and strategies designed to scale with your ambitions.",
    accentHex: BRAND_COLORS.lime,
    iconName: "TrendingUp",
  },
  {
    title: "Global Perspective",
    desc: "Cross-border expertise spanning India and North America.",
    accentHex: BRAND_COLORS.cyan,
    iconName: "Globe2",
  },
  {
    title: "Quality Obsession",
    desc: "Rigorous QA processes ensuring excellence in every delivery.",
    accentHex: BRAND_COLORS.gold,
    iconName: "Award",
  },
];

/**
 * Deduplicated list of all verified technologies mentioned across the 10 services
 * on https://dtacticsit.com/.
 */
export const TECHNOLOGIES: TechnologyEntry[] = [
  // Design & Frontend
  { name: "React", category: "Design & Frontend", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "web-development" },
  { name: "Next.js", category: "Design & Frontend", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "web-development" },
  { name: "TypeScript", category: "Design & Frontend", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "web-development" },
  { name: "React Native", category: "Design & Frontend", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "pos-retail" },
  { name: "Tailwind CSS", category: "Design & Frontend", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "web-design" },
  { name: "Figma", category: "Design & Frontend", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "web-design" },
  { name: "Adobe XD", category: "Design & Frontend", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "web-design" },
  { name: "Webflow", category: "Design & Frontend", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "web-design" },
  { name: "Framer", category: "Design & Frontend", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "web-design" },
  { name: "Miro", category: "Design & Frontend", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "ui-ux-design" },
  { name: "Maze", category: "Design & Frontend", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "ui-ux-design" },
  { name: "Hotjar", category: "Design & Frontend", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "ui-ux-design" },
  { name: "UserTesting", category: "Design & Frontend", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "ui-ux-design" },

  // Backend & Custom
  { name: "Node.js", category: "Backend & Custom", accentHex: BRAND_COLORS.lime, relatedServiceSlug: "web-development" },
  { name: "Python", category: "Backend & Custom", accentHex: BRAND_COLORS.gold, relatedServiceSlug: "custom-programming" },
  { name: "Java", category: "Backend & Custom", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "custom-programming" },
  { name: ".NET", category: "Backend & Custom", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "custom-programming" },
  { name: "Go", category: "Backend & Custom", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "custom-programming" },
  { name: "PostgreSQL", category: "Backend & Custom", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "web-development" },
  { name: "MongoDB", category: "Backend & Custom", accentHex: BRAND_COLORS.lime, relatedServiceSlug: "web-development" },
  { name: "Shopify", category: "Backend & Custom", accentHex: BRAND_COLORS.lime, relatedServiceSlug: "pos-retail" },
  { name: "Square", category: "Backend & Custom", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "pos-retail" },

  // Cloud & DevOps
  { name: "AWS", category: "Cloud & DevOps", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "cloud-services" },
  { name: "Azure", category: "Cloud & DevOps", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "cloud-services" },
  { name: "Kubernetes", category: "Cloud & DevOps", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "cloud-services" },
  { name: "Docker", category: "Cloud & DevOps", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "cloud-services" },
  { name: "Terraform", category: "Cloud & DevOps", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "cloud-services" },
  { name: "CloudFormation", category: "Cloud & DevOps", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "cloud-services" },
  { name: "n8n", category: "AI Automation", accentHex: BRAND_COLORS.lime, relatedServiceSlug: "ai-automation" },
  { name: "Zapier", category: "AI Automation", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "ai-automation" },
  { name: "LangGraph", category: "Agentic AI", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "agentic-ai" },

  // AI & Data
  { name: "TensorFlow", category: "AI & Data", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "ai-ml" },
  { name: "PyTorch", category: "AI & Data", accentHex: BRAND_COLORS.burgundy, relatedServiceSlug: "ai-ml" },
  { name: "OpenAI", category: "AI & Data", accentHex: BRAND_COLORS.gold, relatedServiceSlug: "ai-ml" },
  { name: "AWS SageMaker", category: "AI & Data", accentHex: BRAND_COLORS.gold, relatedServiceSlug: "ai-ml" },
  { name: "Hugging Face", category: "AI & Data", accentHex: BRAND_COLORS.gold, relatedServiceSlug: "ai-ml" },

  // Marketing & Growth
  { name: "Google Analytics", category: "QA & Growth", accentHex: BRAND_COLORS.gold, relatedServiceSlug: "digital-marketing" },
  { name: "SEMrush", category: "QA & Growth", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "digital-marketing" },
  { name: "HubSpot", category: "QA & Growth", accentHex: BRAND_COLORS.orange, relatedServiceSlug: "digital-marketing" },
  { name: "Google Ads", category: "QA & Growth", accentHex: BRAND_COLORS.gold, relatedServiceSlug: "digital-marketing" },
  { name: "Meta Ads", category: "QA & Growth", accentHex: BRAND_COLORS.cyan, relatedServiceSlug: "digital-marketing" },
];

export const TECH_CATEGORIES = [
  "All",
  "Design & Frontend",
  "Backend & Custom",
  "Cloud & DevOps",
  "AI & Data",
  "QA & Growth",
] as const;

export const PAGE_COPY = {
  homeCta: {
    heading: "Let's Build Technology That Moves Your Business Forward",
    subtitle: "Partner with us to transform your vision into scalable digital reality.",
    buttonLabel: "Schedule a Consultation",
  },
  servicesPage: {
    eyebrow: "Our Services",
    heading: "End-to-End Digital Solutions for Modern Enterprises",
    subtitle:
      "From strategy to execution, we deliver comprehensive technology solutions that drive transformation and growth.",
    ctaHeading: "Need a Custom Solution?",
    ctaSubtitle:
      "Every business is unique. Let's discuss your specific challenges and craft the perfect technology strategy.",
    ctaLabel: "Get Free Consultation",
  },
  contactPage: {
    eyebrow: "Contact Us",
    heading: "Let's Start a Conversation",
    subtitle:
      "Whether you have a project in mind or just want to explore possibilities, we're here to help.",
    sectionHeading: "Get in Touch",
  },
} as const;

export const PRIVACY_POLICY: { updated: string; sections: LegalSection[] } = {
  updated: "February 2026",
  sections: [
    {
      heading: "1. Information We Collect",
      body: "We collect information you voluntarily provide when you contact us, request a consultation, or use our services. This may include your name, email address, phone number, company name, and project details.",
    },
    {
      heading: "2. How We Use Your Information",
      body: "We use your information to respond to inquiries, deliver services, improve our website, and communicate relevant updates. We do not sell or rent your personal data to third parties.",
    },
    {
      heading: "3. Data Security",
      body: "We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure.",
    },
    {
      heading: "4. Cookies",
      body: "Our website may use cookies to enhance your browsing experience. You can adjust your browser settings to refuse cookies.",
    },
    {
      heading: "5. Contact",
      body: "For questions about this policy, contact us at dinesh.s@dtacticsit.com.",
    },
  ],
};

export const TERMS_AND_CONDITIONS: { updated: string; sections: LegalSection[] } = {
  updated: "February 2026",
  sections: [
    {
      heading: "1. Acceptance of Terms",
      body: "By accessing and using the DTactics IT website and services, you agree to be bound by these terms and conditions.",
    },
    {
      heading: "2. Services",
      body: "DTactics IT provides digital transformation, software development, cloud services, and related IT consulting services. Specific deliverables and terms will be outlined in individual project agreements.",
    },
    {
      heading: "3. Intellectual Property",
      body: "All content on this website, including text, graphics, logos, and software, is the property of DTactics IT and is protected by applicable intellectual property laws.",
    },
    {
      heading: "4. Limitation of Liability",
      body: "DTactics IT shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services.",
    },
    {
      heading: "5. Contact",
      body: "For questions about these terms, contact us at dinesh.s@dtacticsit.com.",
    },
  ],
};

export const CONTACT_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Other",
];
