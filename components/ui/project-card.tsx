"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Define the type for the project prop
interface Project {
  id: string;
  title: string;
  description: string;
  liveLink: string;
  githubUrl: string;
  imageUrl?: string;
  imageUrlLight?: string;
  imageUrlDark?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  console.log(project);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      layout
    >
      <Card className="group h-full overflow-hidden rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            {project.imageUrlLight && project.imageUrlDark ? (
              <>
                <Image
                  src={project.imageUrlLight}
                  alt={`${project.title} Screenshot (Light Mode)`}
                  fill
                  className="object-cover rounded-t-lg block dark:hidden"
                />
                <Image
                  src={project.imageUrlDark}
                  alt={`${project.title} Screenshot (Dark Mode)`}
                  fill
                  className="object-cover rounded-t-lg hidden dark:block"
                />
              </>
            ) : (
              <Image
                src={project.imageUrl || '/assets/projects/placeholder.png'}
                alt={`${project.title} Screenshot`}
                fill
                className="object-cover rounded-t-lg"
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-6 flex flex-col">
          <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
          <p className="text-muted-foreground mb-4 flex-grow">{project.description}</p>
          
          <div className="flex gap-4 mt-auto">
            <Button asChild variant="outline">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Live
              </a>
            </Button>
            <Button asChild>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4 mr-2" />
                Source Code
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
