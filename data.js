// Edit your content here, save, and refresh the page.
const PROFILE = {
  name: "VIVEK KUMAR",
  roles: ["Web Developer", "React Learner", "UI Designer", "Problem Solver"],
  tagline: "I design and build fast, clean and modern websites that people enjoy using.",
  photo: IMG.profile,   // replace with your own photo, e.g. "images/vivek.jpg"
  hero: IMG.hero,
  about: [
    "Hi, I'm Vivek Kumar, a passionate web developer who loves turning ideas into real websites.",
    "I work with HTML, CSS, JavaScript and React, and I am always learning something new. I care about clean code, simple design and great user experience."
  ],
  email: "kumarvivek18951@gmail.com",
  location: "India"
};

const STATS = [
  { label: "Projects", value: 30 },
  { label: "Technologies", value: 6 },
  { label: "Years Learning", value: 5 },
  { label: "International Clients", value: 5 },
  { label: "Year Experience", value: 2 },
  { label: "Happy Clients", value: 10 }
];

const PROJECTS = [
  { title: "Online Store", desc: "Shopping site with product list and cart.", category: "React", img: IMG.project1 },
  { title: "Task Manager", desc: "To-do app that saves your tasks in the browser.", category: "JavaScript", img: IMG.project2 },
  { title: "Weather Dashboard", desc: "Live weather cards for any city.", category: "JavaScript", img: IMG.project3 },
  { title: "Business Landing Page", desc: "Responsive landing page with modern design.", category: "HTML/CSS", img: IMG.project1 },
  { title: "Quiz App", desc: "Multiple-choice quiz with score tracking.", category: "React", img: IMG.project2 },
  { title: "Photo Gallery", desc: "Grid gallery with hover effects.", category: "HTML/CSS", img: IMG.project3 },
  { title: "Business Website", desc: "Company website built with WordPress.", category: "WordPress", img: IMG.project1 },
  { title: "Restaurant Website", desc: "Menu and booking site made in Wix Studio.", category: "Wix Studio", img: IMG.project2 },
  { title: "Agency Website", desc: "Fast, responsive agency site built on Duda.", category: "Duda", img: IMG.project3 }
];

const SKILLS = [
  { name: "HTML", icon: "H5", level: 90, note: "Semantic, accessible pages" },
  { name: "CSS", icon: "C3", level: 85, note: "Flexbox, grid, animations" },
  { name: "JavaScript", icon: "JS", level: 80, note: "DOM, events, async code" },
  { name: "React", icon: "Re", level: 75, note: "Components, hooks, state" },
  { name: "Git & GitHub", icon: "Gt", level: 65, note: "Version control, hosting" },
  { name: "Responsive Design", icon: "Rs", level: 85, note: "Looks great on any screen" },
  { name: "Wix Studio", icon: "Wx", level: 85, note: "Pro websites with Wix Studio" },
  { name: "Duda", icon: "Du", level: 95, note: "Client-ready sites with Duda" },
  { name: "WordPress", icon: "WP", level: 85, note: "Themes, plugins and custom sites" }
];

// Footer details
const FOOTER = {
  about: "Web developer who loves building clean, modern and fast websites.",
  phone: "+91 88102 06538",
  address: "Dwarka sec-19, New Delhi, India",
  socials: [
    { name: "GitHub", url: "https://github.com/Vegeta-developer-DBZ" },
    { name: "LinkedIn", url: "https://linkedin.com/in/your-username" },
    { name: "Instagram", url: "https://instagram.com/your-username" },
    { name: "Twitter", url: "https://twitter.com/your-username" }
  ]
};


const TECH = [
  "HTML5", "CSS3", "JavaScript", "React", "Git", "GitHub",
  "Responsive Design", "VS Code", "Figma", "Wix Studio", "Duda", "Wordpress"
];

const FAQS = [
  { q: "Are you available for freelance work?", a: "Yes, I am open to small freelance projects. Send me a message from the Contact page." },
  { q: "Which technologies do you use?", a: "I build websites with HTML, CSS, JavaScript and React." },
  { q: "How long does a simple website take?", a: "A simple portfolio or landing page usually takes 3 to 7 days." },
  { q: "Will my website work on mobile?", a: "Yes. Every website I build is responsive and works on phones, tablets and computers." }
];


// This is a Developer Card section of About page
const ID_CARD = {
  id: "VK-2026-001",
  role: "WEB DEVELOPER",
  status: "Open to work",
  stack: ["HTML", "CSS", "JavaScript", "React", "WordPress"],
  facts: [
    "Loves clean and simple design",
    "Always learning something new",
    "Builds sites with WordPress, Wix Studio and Duda",
    "Coffee first, code second"
  ]
};

const ID_SIDE = {
  left: [
    { icon: "💻", title: "Frontend Developer", text: "HTML, CSS, JavaScript, React" },
    { icon: "🌐", title: "CMS Websites", text: "WordPress, Wix Studio, Duda" },
    { icon: "🎨", title: "Clean UI Design", text: "Modern, simple, responsive" }
  ],
  right: [
    { icon: "⚡", title: "Fast Delivery", text: "Simple sites in 3 to 7 days" },
    { icon: "📱", title: "Mobile Friendly", text: "Looks great on every screen" },
    { icon: "🤝", title: "Friendly Support", text: "Quick replies, clear updates" }
  ]
};

// This is Package section for Home page

const PACKAGES = [
  {
    name: "Starter",
    tag: "Landing page",
    price: "₹4,999",
    popular: false,
    features: ["1 page website", "Mobile responsive", "Contact form", "3 days delivery"]
  },
  {
    name: "Business",
    tag: "Best for companies",
    price: "₹9,999",
    popular: true,
    features: ["Up to 5 pages", "WordPress, Wix Studio or Duda", "Basic SEO setup", "Contact form + WhatsApp button", "7 days delivery"]
  },
  {
    name: "Premium",
    tag: "Fully custom site",
    price: "₹19,999",
    popular: false,
    features: ["Up to 10 pages", "Custom React design", "Smooth animations", "Speed optimization", "14 days delivery"]
  }
];

// Paste your Formspree link here to receive messages by email. Leave "" for demo mode.
const FORM_URL = "https://formspree.io/f/mdezzyyl";

const SERVICES = ["WordPress", "Wix Studio", "Duda", "React Website", "HTML/CSS", "Other"];
