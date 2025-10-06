import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { 
      href: 'https://github.com/hassankhan', 
      icon: Github, 
      label: 'GitHub' 
    },
    { 
      href: 'https://linkedin.com/in/hassan-khan', 
      icon: Linkedin, 
      label: 'LinkedIn' 
    },
    { 
      href: 'https://twitter.com/hassan_khan', 
      icon: Twitter, 
      label: 'Twitter' 
    },
    { 
      href: 'mailto:hassan@example.com', 
      icon: Mail, 
      label: 'Email' 
    },
  ];

  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-lg mb-4">Hassan Khan</h3>
            <p className="text-muted-foreground">
              Software Engineer & Web Developer passionate about creating 
              innovative solutions and beautiful user experiences.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/about" className="block text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/projects" className="block text-muted-foreground hover:text-foreground transition-colors">
                Projects
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Hassan Khan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}