"use client";

import { motion } from 'framer-motion';
import { ProjectCard } from '@/components/ui/project-card';

// Define the project data directly in the file
const projects = [
  {
    id: '1',
    title: 'Real-Time Chat App',
    description: 'A real-time chat application built with React, TailwindCSS (DaisyUI), Node.js, and WebSockets. Includes authentication and both light/dark themes.',
    liveLink: 'https://chat-app-64km.onrender.com/',
    githubUrl: 'https://github.com/hassan-khan07/Chat-App',
    imageUrlLight: '/assets/projects/chatapp-light.png',
    imageUrlDark: '/assets/projects/chatapp-dark.png',
  },
  {
    id: '2',
    title: 'Personal Portfolio Website',
    description: 'This personal portfolio website built with React, TailwindCSS, and Firebase/Supabase for backend integration. Showcases my skills, education, and projects.',
    liveLink: '#', // Replace with the actual deployed link
    githubUrl: 'https://github.com/hassan-khan07/portfolio-web',
    imageUrl: '/assets/projects/portfolioweb.png',
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here is a collection of my work, demonstrating my skills in web development and design.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Coming Soon Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-20"
        >
          <p className="text-lg text-muted-foreground">
            More projects coming soon as I continue building and adding them.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
