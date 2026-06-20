export const projects = [
  {
    id: 1,
    slug: "lm-arena",
    number: "01",
    title: "LM Arena",
    subtitle: "AI Battle Platform",
    category: "AI / Full-Stack",
    year: "2024",
    role: "Design, Engineering",
    description:
      "A platform where multiple large language models compete head-to-head. Users submit prompts and vote on outputs, generating a real-time leaderboard of model performance.",
    longDescription:
      "LM Arena was built to make AI model comparison accessible and fun. The frontend is a Next.js app with real-time streaming responses displayed side-by-side. A voting system aggregates community preferences into an Elo-style leaderboard. The backend integrates with multiple LLM APIs and caches responses at the edge for speed.",
    coverImage:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
      "https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=800&q=80",
      "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=800&q=80",
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80",
    ],
    tags: ["AI", "Next.js", "LLM"],
    tech: ["Next.js", "TypeScript", "OpenAI API", "Redis"],
    liveUrl: "https://github.com/Niladri035/LM-ARENA",
    githubUrl: "https://github.com/Niladri035/LM-ARENA",
  },
  {
    id: 2,
    slug: "nova-ai",
    number: "02",
    title: "NOVA AI",
    subtitle: "Local LLM Chat App",
    category: "AI / Desktop",
    year: "2024",
    role: "Full-Stack Engineering",
    description:
      "A privacy-first AI chat application that runs entirely on your local machine. No data leaves your device, all inference is handled by locally installed models.",
    longDescription:
      "NOVA AI was designed for users who want the power of modern LLMs without sending data to the cloud. It wraps Ollama's local model runtime in a polished chat UI built with React. The app supports multiple conversation threads, model switching, and a markdown renderer for code blocks. All state is persisted locally.",
    coverImage:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
    ],
    tags: ["Ollama", "React", "Local AI"],
    tech: ["React", "Ollama", "Node.js", "IndexedDB"],
    liveUrl: "https://github.com/Niladri035/NOVA-AI-Local-LLM-Chat-App",
    githubUrl: "https://github.com/Niladri035/NOVA-AI-Local-LLM-Chat-App",
  },
  {
    id: 3,
    slug: "neerva",
    number: "03",
    title: "NEERVA",
    subtitle: "Water Conservation App",
    category: "Web App / Social Impact",
    year: "2024",
    role: "Frontend Lead",
    description:
      "A platform raising awareness around water scarcity. Tracks local water usage, visualises consumption data, and gamifies conservation habits to drive community action.",
    longDescription:
      "NEERVA was built as a social-impact project to tackle water conservation. Users log daily consumption, earn badges for hitting reduction targets, and compare stats with their neighbourhood. The data visualisation layer uses D3.js to render usage trends over time. The backend is a lightweight Node.js API with PostgreSQL.",
    coverImage:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80",
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    ],
    tags: ["D3.js", "Social Impact", "Node.js"],
    tech: ["React", "D3.js", "Node.js", "PostgreSQL"],
    liveUrl: "https://github.com/Niladri035/NEERVA",
    githubUrl: "https://github.com/Niladri035/NEERVA",
  },
  {
    id: 4,
    slug: "altrugreen",
    number: "04",
    title: "AltruGreen",
    subtitle: "Sustainability Platform",
    category: "Web App",
    year: "2024",
    role: "Frontend Engineering",
    description:
      "A community platform connecting volunteers with local environmental initiatives. Discover clean-up drives, tree-planting events, and sustainability campaigns near you.",
    longDescription:
      "AltruGreen connects eco-conscious individuals with local environmental actions. The platform uses geolocation to surface relevant campaigns nearby and lets organisations post events, track volunteers, and publish impact reports. Built with React and a Firebase backend, it supports real-time sign-up counts and push notifications for upcoming events.",
    coverImage:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&q=80",
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80",
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    ],
    tags: ["React", "Firebase", "Geolocation"],
    tech: ["React", "Firebase", "Google Maps API"],
    liveUrl: "https://github.com/Niladri035/AltruGreen",
    githubUrl: "https://github.com/Niladri035/AltruGreen",
  },
  {
    id: 5,
    slug: "campus-stay",
    number: "05",
    title: "CampusStay",
    subtitle: "Student Housing Finder",
    category: "Full-Stack",
    year: "2023",
    role: "Full-Stack Engineering",
    description:
      "A housing marketplace built for students. Search verified PGs and hostels near your college, view real photos, read peer reviews, and book directly, no brokers.",
    longDescription:
      "CampusStay was built to solve the painful experience of finding student accommodation. Landlords list properties with photos, amenities, and pricing. Students filter by college proximity, budget, and gender preference. The review system uses verified university email check-in to ensure authenticity. Built with Next.js, MongoDB, and Cloudinary for image storage.",
    coverImage:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
      "https://images.unsplash.com/photo-1501876725168-00c445821c9e?w=800&q=80",
    ],
    tags: ["Next.js", "MongoDB", "Marketplace"],
    tech: ["Next.js", "MongoDB", "Cloudinary", "NextAuth"],
    liveUrl: "https://github.com/Niladri035/CampusStay-",
    githubUrl: "https://github.com/Niladri035/CampusStay-",
  },
  {
    id: 6,
    slug: "niladri-canvas",
    number: "06",
    title: "Niladri Canvas",
    subtitle: "Creative Experiments",
    category: "Creative Coding",
    year: "2023",
    role: "Creative Engineering",
    description:
      "A collection of browser-native creative experiments: particle systems, generative art, physics simulations, and canvas animations. All running at 60fps.",
    longDescription:
      "Niladri Canvas is a personal playground for pushing the browser's rendering capabilities. Each experiment starts from a mathematical or physical concept: reaction-diffusion, flocking behaviour, fluid dynamics, and turns it into something interactive and visual. Built entirely with the Canvas API and vanilla JavaScript, no frameworks.",
    coverImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
      "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?w=800&q=80",
    ],
    tags: ["Canvas API", "Generative Art", "Vanilla JS"],
    tech: ["HTML Canvas", "JavaScript", "WebGL"],
    liveUrl: "https://github.com/Niladri035/Niladri_Canvas",
    githubUrl: "https://github.com/Niladri035/Niladri_Canvas",
  },
  {
    id: 7,
    slug: "stock-sim",
    number: "07",
    title: "StockSim",
    subtitle: "Paper Trading Simulator",
    category: "FinTech / Web App",
    year: "2023",
    role: "Frontend Engineering",
    description:
      "A risk-free stock market simulator where users practice trading with virtual money. Real-time price feeds, portfolio tracking, P&L charts, and a leaderboard.",
    longDescription:
      "StockSim bridges the gap between learning about investing and actually doing it. Users start with a virtual ₹1,00,000 and trade real stocks using live NSE/BSE data. The charting library renders candlestick charts with technical indicators. A global leaderboard ranks traders by portfolio return percentage. Built with React and a WebSocket-powered live data layer.",
    coverImage:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
    ],
    tags: ["FinTech", "React", "WebSockets"],
    tech: ["React", "WebSockets", "Chart.js", "Node.js"],
    liveUrl: "https://github.com/Niladri035/StockSim",
    githubUrl: "https://github.com/Niladri035/StockSim",
  },
  {
    id: 8,
    slug: "ananta-gita",
    number: "08",
    title: "AnantaGita",
    subtitle: "Sanskrit Learning Platform",
    category: "EdTech / Web App",
    year: "2022",
    role: "Full Design + Engineering",
    description:
      "An interactive platform for studying the Bhagavad Gita, with verse-by-verse Sanskrit text, transliterations, translations, and AI-powered word-meaning lookup.",
    longDescription:
      "AnantaGita was born from a desire to make one of India's most important texts accessible to modern readers. Each of the 700 verses is presented with the original Devanagari, Roman transliteration, and an English translation. An AI layer answers contextual questions about any verse. The UI was designed to feel calm and contemplative, with warm parchment tones, generous spacing, and a custom Sanskrit-optimised reading font.",
    coverImage:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      "https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=800&q=80",
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80",
    ],
    tags: ["EdTech", "Sanskrit", "AI"],
    tech: ["React", "Next.js", "OpenAI API", "Supabase"],
    liveUrl: "https://github.com/Niladri035/AnantaGita",
    githubUrl: "https://github.com/Niladri035/AnantaGita",
  },
];