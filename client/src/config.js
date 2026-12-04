// Edit this file to personalise the whole site.
export const site = {
  name: "Azuree",
  tagline: "Websites, backends and marketing that work together",
  email: "hello@yourdomain.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
};

export const services = [
  {
    id: "web",
    label: "Web development",
    title: "Websites and web apps people finish using",
    summary: "Fast, responsive sites built in React, from a single landing page to a full web app.",
    points: [
      "Responsive design that works on phones first",
      "React front end with clean, maintainable code",
      "Contact forms, dashboards, logins and payments",
      "Deployed live on your own domain",
    ],
    tools: ["React", "Vite", "Node", "Tailwind or plain CSS"],
    timeline: "2 to 6 weeks",
  },
  {
    id: "backend",
    label: "Backend and APIs",
    title: "APIs and databases that stay reliable as you grow",
    summary: "REST APIs, authentication and databases for web and mobile products.",
    points: [
      "REST API design with Node, Express or Django",
      "MongoDB and SQL database modelling",
      "Login, roles and secure admin areas",
      "Integrations with payments, email and third-party tools",
    ],
    tools: ["Node.js", "Express", "MongoDB", "Django REST"],
    timeline: "1 to 4 weeks",
  },
  {
    id: "marketing",
    label: "Digital marketing",
    title: "Be found by the people already searching for you",
    summary: "Search, social and analytics set up so you can see what brings in customers.",
    points: [
      "SEO fixes and Google Business Profile setup",
      "Social media content plan and posting calendar",
      "Google Analytics and conversion tracking",
      "Monthly report in plain language",
    ],
    tools: ["SEO", "Google Analytics", "Meta Ads", "Content planning"],
    timeline: "Ongoing, monthly",
  },
];

export const serviceOptions = [
  "Web development",
  "Backend and APIs",
  "Digital marketing",
  "Something else",
];
