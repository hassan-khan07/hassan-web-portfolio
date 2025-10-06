"use client";

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Github, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Project } from '@/lib/types';

interface ProjectDetailPageProps {
  params: { id: string };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProject();
  }, [params.id]);

  const fetchProject = async () => {
    try {
      const docRef = doc(db, 'projects', params.id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const projectData = {
          id: docSnap.id,
          ...docSnap.data(),
          createdAt: docSnap.data().createdAt?.toDate(),
        } as Project;
        setProject(projectData);
      } else {
        // Try to find in demo projects
        const demoProject = demoProjects.find(p => p.id === params.id);
        if (demoProject) {
          setProject(demoProject);
        } else {
          notFound();
        }
      }
    } catch (error) {
      console.error('Error fetching project:', error);
      notFound();
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ProjectDetailSkeleton />;
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative aspect-video overflow-hidden rounded-2xl mb-8">
            <Image
              src={project.imageUrl || '/api/placeholder/800/450'}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{project.title}</h1>
            
            <div className="flex items-center gap-4 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{project.createdAt?.toLocaleDateString()}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies?.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="flex gap-4 mb-8">
              <Button asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4 mr-2" />
                  View Code
                </a>
              </Button>
              {project.liveUrl && (
                <Button asChild variant="outline">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div className="prose prose-neutral dark:prose-invert max-w-none mb-12">
            <h2>About This Project</h2>
            <p className="text-lg leading-relaxed">
              {project.fullDescription || project.shortDescription}
            </p>
          </div>

          {/* Screenshots */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Screenshots</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.screenshots.map((screenshot, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative aspect-video">
                          <Image
                            src={screenshot}
                            alt={`${project.title} screenshot ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {getProjectFeatures(project.title).map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p>{feature}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Technologies Used</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {project.technologies?.map((tech) => (
                <Card key={tech} className="p-4 text-center">
                  <CardContent className="p-0">
                    <p className="font-medium">{tech}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="h-10 bg-muted rounded w-32 mb-8"></div>
        <div className="aspect-video bg-muted rounded-2xl mb-8"></div>
        <div className="h-12 bg-muted rounded w-3/4 mb-4"></div>
        <div className="h-6 bg-muted rounded w-48 mb-6"></div>
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-6 bg-muted rounded w-20"></div>
          ))}
        </div>
        <div className="flex gap-4 mb-8">
          <div className="h-10 bg-muted rounded w-32"></div>
          <div className="h-10 bg-muted rounded w-32"></div>
        </div>
        <div className="space-y-4">
          <div className="h-4 bg-muted rounded w-full"></div>
          <div className="h-4 bg-muted rounded w-full"></div>
          <div className="h-4 bg-muted rounded w-3/4"></div>
        </div>
      </div>
    </div>
  );
}

function getProjectFeatures(title: string): string[] {
  const features: { [key: string]: string[] } = {
    'Real-Time Chat Application': [
      'Real-time messaging with Socket.io',
      'User authentication and authorization',
      'File sharing and media upload',
      'Group chat functionality',
      'Message history and search',
      'Online status indicators',
    ],
    'Multi-User Expense Splitter': [
      'Split expenses among multiple users',
      'Detailed expense analytics',
      'Multiple payment method support',
      'Receipt upload and management',
      'Automated calculations',
      'Export to CSV/PDF',
    ],
    'Interactive Resume Builder': [
      'Drag-and-drop interface',
      'Multiple resume templates',
      'Real-time preview',
      'PDF export functionality',
      'Custom sections and layouts',
      'Cloud storage integration',
    ],
    'E-commerce Website for Shoes & Clothes': [
      'Product catalog with search and filters',
      'Shopping cart and checkout',
      'Secure payment processing',
      'Order tracking and management',
      'User accounts and profiles',
      'Admin dashboard for inventory',
    ],
    'AI Law Management System': [
      'AI-powered document analysis',
      'Case management and tracking',
      'Automated workflow generation',
      'Client information management',
      'Legal research tools',
      'Deadline and task reminders',
    ],
  };

  return features[title] || [
    'Modern and responsive design',
    'User-friendly interface',
    'Secure authentication',
    'Data management',
    'Performance optimization',
    'Mobile compatibility',
  ];
}

// Demo projects data
const demoProjects: Project[] = [
  {
    id: '1',
    title: 'Real-Time Chat Application',
    shortDescription: 'Full-stack chat app with real-time messaging, user authentication, and file sharing capabilities.',
    fullDescription: 'A comprehensive chat application built with React and Node.js featuring real-time messaging, user authentication, file sharing, and group conversations. The application uses Socket.io for real-time communication and includes features like message history, user presence indicators, and media sharing capabilities.',
    imageUrl: 'https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/hassankhan/chat-app',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
    screenshots: [
      'https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    createdAt: new Date(),
  },
  {
    id: '2',
    title: 'Multi-User Expense Splitter',
    shortDescription: 'Split expenses among friends with detailed analytics and multiple payment options.',
    fullDescription: 'An expense splitting application that helps groups manage shared costs with features like detailed analytics, payment tracking, and integration with popular payment gateways. Users can create groups, add expenses, split costs fairly, and track who owes what.',
    imageUrl: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/hassankhan/expense-splitter',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe'],
    screenshots: [
      'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    createdAt: new Date(),
  },
  {
    id: '3',
    title: 'Interactive Resume Builder',
    shortDescription: 'Create professional resumes with drag-and-drop interface and real-time preview.',
    fullDescription: 'A modern resume builder with an intuitive drag-and-drop interface, multiple templates, real-time preview, and PDF export functionality. Users can customize their resumes with various sections, layouts, and styling options.',
    imageUrl: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/hassankhan/resume-builder',
    technologies: ['React', 'TypeScript', 'PDF-lib', 'Tailwind CSS'],
    screenshots: [
      'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    createdAt: new Date(),
  },
  {
    id: '4',
    title: 'E-commerce Website for Shoes & Clothes',
    shortDescription: 'Modern e-commerce platform with shopping cart, payment integration, and admin panel.',
    fullDescription: 'A comprehensive e-commerce solution for fashion retail with features like product catalog, shopping cart, secure payments, order management, and administrative dashboard. Includes inventory management, customer reviews, and analytics.',
    imageUrl: 'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/hassankhan/ecommerce-store',
    technologies: ['Next.js', 'Redux', 'Node.js', 'MongoDB', 'Stripe'],
    screenshots: [
      'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    createdAt: new Date(),
  },
  {
    id: '5',
    title: 'AI Law Management System',
    shortDescription: 'AI-powered legal case management system with document analysis and automated workflows.',
    fullDescription: 'An intelligent legal management platform that uses AI to analyze legal documents, track case progress, manage client information, and automate routine legal workflows. Features include document classification, deadline tracking, and automated report generation.',
    imageUrl: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/hassankhan/ai-legal-system',
    technologies: ['React', 'Python', 'FastAPI', 'OpenAI', 'PostgreSQL'],
    screenshots: [
      'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    createdAt: new Date(),
  },
];