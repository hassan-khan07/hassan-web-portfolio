
"use client";

import { motion } from "framer-motion";
import { Code, Layers, Database, Rocket, ShieldCheck, ShoppingCart } from "lucide-react";

const services = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, interactive, and modern user interfaces using React.js, Next.js, and TypeScript.",
    icon: <Code className="h-8 w-8 text-primary" />,
  },
  {
    title: "Full Stack Web Apps",
    description:
      "Developing complete MERN and Next.js applications with authentication, API integration, and dashboards.",
    icon: <Layers className="h-8 w-8 text-primary" />,
  },
  {
    title: "Backend Development",
    description:
      "Designing and implementing scalable REST APIs using Node.js, Express, and MongoDB.",
    icon: <Database className="h-8 w-8 text-primary" />,
  },
  {
    title: "Firebase Integration",
    description:
      "Adding authentication, Firestore database, storage, and hosting capabilities using Firebase.",
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
  },
  {
    title: "Website Optimization & Deployment",
    description:
      "Optimizing performance, improving SEO, and deploying apps to Vercel, Render, or Netlify.",
    icon: <Rocket className="h-8 w-8 text-primary" />,
  },
  {
    title: "E-Commerce Store Development",
    description:
      "Developing professional and feature-rich eCommerce websites with secure payment gateways, product management, and a smooth shopping experience.",
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
  },
];

export default function ServicesPage() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            What I Offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here’s what I can help you build — from sleek frontends to powerful
            full-stack web apps.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-card border border-border rounded-lg p-6 flex flex-col items-center text-center"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
