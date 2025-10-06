"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Column */}
        <motion.div className="space-y-8" variants={itemVariants}>
          <div className="text-left">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              Feel free to reach out for collaborations, projects, or just a
              friendly hello 👋.
            </p>
          </div>

          <motion.div className="space-y-4" variants={itemVariants}>
            <ContactLink
              href="mailto:hassankhanyou07@gmail.com"
              icon={<Mail />}
              text="hassankhanyou07@gmail.com"
            />
            <ContactLink
              href="https://https://github.com/hassan-khan07"
              icon={<Github />}
              text="GitHub"
            />
            <ContactLink
              href="https://linkedin.com/in/hassan-khan-b561b8342"
              icon={<Linkedin />}
              text="LinkedIn"
            />
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div variants={itemVariants} className="h-full">
          <Card className="bg-background/50 backdrop-blur-sm border border-white/10 shadow-lg rounded-2xl h-full">
            <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full">
              <h3 className="text-2xl font-semibold mb-6">
                Let’s Work Together
              </h3>
              <p className="text-muted-foreground mb-8">
                Have a project in mind? I'd love to hear about it.
              </p>
              <a href="mailto:hassan@example.com">
                <Button size="lg" className="group">
                  Email Me
                  <Mail className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}

function ContactLink({
  href,
  icon,
  text,
}: {
  href: string;
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center space-x-4 group"
    >
      <div className="p-3 bg-muted rounded-full group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <span className="text-muted-foreground group-hover:text-foreground transition-colors">
        {text}
      </span>
    </a>
  );
}
