import dotenv from "dotenv";
import mongoose from "mongoose";
import Project from "./models/Project.js";

dotenv.config();

const projects = [
  {
    title: "Grocery billing and inventory system",
    category: "Backend and APIs",
    description: "Billing, stock tracking and reports for a neighbourhood grocery shop. REST API with role-based access and a mobile front end.",
    tags: ["Django REST", "Flutter", "PostgreSQL"],
  },
  {
    title: "Local business website",
    category: "Web development",
    description: "A fast, mobile-first site for a small business with an enquiry form that sends leads straight to the owner.",
    tags: ["React", "Node", "MongoDB"],
  },
  {
    title: "Search visibility sprint",
    category: "Digital marketing",
    description: "On-page SEO fixes, Google Business Profile setup and a content calendar to bring in local search traffic.",
    tags: ["SEO", "Analytics", "Content"],
  },
];

await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/freelance");
await Project.deleteMany({});
await Project.insertMany(projects);
console.log(`Seeded ${projects.length} sample projects. Replace them from /admin.`);
await mongoose.disconnect();
