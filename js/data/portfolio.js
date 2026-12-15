/**
 * All portfolio copy lives here. Edit text freely; the animation code
 * reads from this file and never hard-codes content.
 */

export const portfolio = {
  name: "Suraj Pal",
  role: "Technology Creator & Builder",

  intro: {
    kicker: "THE DIGITAL HOME OF",
    statement: "I build software, AI systems, and hardware experiences.",
  },

  /** Narrative beats rendered over the journey. Order matches BEATS ids in config.js. */
  beats: {
    intro: {
      label: "",
      title: "I'M SURAJ PAL",
      meta: [],
    },
    dive: {
      label: "",
      title: "LET'S DIVE INSIDE MY WORLD",
      meta: [],
    },
    ready: {
      label: "",
      title: "ARE YOU READY ?? LET'S GO!!",
      meta: [],
    },
  },

  section2: {
    statement: {
      heading: "You made it inside.",
      body: "This is where the work lives: a running log of software, experiments with machine learning, and devices built by hand. Everything below was designed, broken, and fixed at the desk you just walked past.",
    },
    about: {
      heading: "About",
      lines: [
        { word: "Build", text: "Small tools, full applications, and the occasional device with wires coming out of it." },
        { word: "Learn", text: "Papers, datasheets, source code. Whatever explains how the thing actually works." },
        { word: "Experiment", text: "Every project starts as a question that a quick prototype tries to answer." },
        { word: "Ship", text: "Projects count when other people can use them. Finished beats perfect." },
      ],
    },
  },

  projects: [
    {
      name: "NexoPOS",
      description: "Cloud & local Point of Sale (POS) system with real-time sales visibility, purchase-to-sale inventory tracking, staff activity logs, and 30+ modular extensions including Restaurant & Café workflows.",
      technologies: ["POS System", "Cloud & Local", "Inventory", "Restaurant & Café"],
      status: "Live",
      year: "2026",
      role: "Product & operations",
      website: "https://my.nexopos.com/en",
    },
    {
      name: "SK Graphics",
      description: "Online printing and custom branding platform for Delhi NCR featuring business print materials, custom packaging, a 4-step proof-approval workflow, UPI/Razorpay checkout, and AI order support.",
      technologies: ["React", "Web App", "AI Support", "E-Commerce"],
      status: "Live",
      year: "2026",
      role: "Design & full-stack",
      url: "https://github.com/avi778-web",
      website: "https://sk-graphics-pfbw.vercel.app/",
    },
    {
      name: "Homely Bite",
      description: "Home-style food ordering web app ('Ghar ke hath ka Swad') with a full interactive menu, live cart and order bar, order history, and customer profile management.",
      technologies: ["React", "Web App", "Cart & Checkout", "UI/UX"],
      status: "Live",
      year: "2026",
      role: "Design & engineering",
      url: "https://github.com/avi778-web",
      website: "https://homely-bite-jueg.vercel.app/",
    },
    {
      name: "PicoGamepad",
      description: "Built an GamePad using Pi Pico W with dual mode Wifi & Bluetooth, I lack of gamepad's so I built my own",
      technologies: ["ESP32", "Electronics", "Pi Pico"],
      status: "Prototype/personal",
      year: "2025",
      role: "Hardware & firmware",
      url: "https://github.com/avi778-web",
    },
    {
      name: "My PortFolio",
      description: "Interactive 3D scroll-driven personal portfolio featuring frame-sequence storytelling, synchronized Web Audio soundscapes, and semantic web architecture.",
      technologies: ["HTML", "TailwindCSS", "JS"],
      status: "Personal",
      year: "2026",
      role: "Design & engineering",
      url: "https://github.com/avi778-web",
    },
  ],

  skills: [
    { group: "Programming", items: ["Python", "JavaScript"] },
    { group: "AI / ML", items: ["NumPy", "scikit-learn(learning)", "PyTorch(learning)", "Model deployment(learning)"] },
    { group: "Web", items: ["React", "Node.js", "MongoDB"] },
    { group: "Hardware", items: ["ESP32", "Microcontrollers", "Electronics", "Firmware", "Pi Pico"] },
  ],

  achievements: [
    { year: "2026", text: "Shipped Sentinel to a dozen home-lab users; it has been running untouched on my own network since." },
    { year: "2025", text: "Hearth Display survived six months on a single charge, three of them forgotten behind a bookshelf." },
    { year: "2025", text: "Finalist at a regional hackathon with a same-day build that routed delivery routes around flood water." },
    { year: "2024", text: "Taught a weekend workshop on microcontrollers; fifteen beginners left with a blinking board they soldered themselves." },
  ],

  goals: [
    "Build an industry-level technology company.",
    "Train and deploy a model that runs entirely on a microcontroller.",
    "Learn LLMs, AI agents, agentic AI, Gen AI, and Neural Networks.",
    "Keep building projects, startups, and turning ideas into reality.",
  ],

  contact: {
    heading: "Let's build something.",
    body: "Feel free to reach out. If you have a project that mixes code and circuits, or just want to talk, write to me.",
    links: [
      { label: "Email", value: "avipalofficial@gmail.com", url: "mailto:avipalofficial@gmail.com" },
      { label: "GitHub", value: "avi778-web", url: "https://github.com/avi778-web" },
      { label: "LinkedIn", value: "Avi Pal", url: "https://www.linkedin.com/in/avi-pal/" },
      { label: "Instagram", value: "hey.avipal", url: "https://www.instagram.com/hey.avipal/" },
    ],
  },
};
