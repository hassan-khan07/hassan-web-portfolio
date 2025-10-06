"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProjectCard } from '@/components/ui/project-card';

const projects = [
  
  {
    id: '1',
    title: 'Real-Time Chat Application',
    description: 'A real-time chat application built with React, TailwindCSS (DaisyUI), and Node.js. It supports user authentication, messaging, and light/dark themes.',
    liveLink: 'https://chat-app-64km.onrender.com/',
    githubUrl: 'https://github.com/hassan-khan07/Chat-App',
    imageUrlLight: '/assets/projects/chatapp-light.png',
    imageUrlDark: '/assets/projects/chatapp-dark.png',
  },
  {
    id: '2',
    title: 'Personal Portfolio',
    description: 'The portfolio you are currently viewing, built to showcase my projects, skills, and experience.',
    liveLink: '#', // Link to the current page or your hosted URL
    githubUrl: 'https://github.com/hassan-khan07/portfolio-web',
    imageUrlLight: '/assets/projects/portfolioweb.png',
    imageUrlDark: '/assets/projects/portfolioweb.png',
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some of my projects that showcase my skills and experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground">
            🚀 More exciting projects coming soon! Stay tuned.
          </p>
        </motion.div>
      </div>
    </section>
  );
}