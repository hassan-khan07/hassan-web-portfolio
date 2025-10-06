import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/providers/theme-provider';
import { AuthProvider } from '@/contexts/auth-context';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hassan Khan - Software Engineer & Web Developer',
  description: 'Professional portfolio of Hassan Khan, a passionate Software Engineer and Web Developer specializing in React, Next.js, and full-stack development.',
  keywords: 'Hassan Khan, Software Engineer, Web Developer, React, Next.js, Full Stack Developer, Portfolio',
  authors: [{ name: 'Hassan Khan' }],
  openGraph: {
    title: 'Hassan Khan - Software Engineer & Web Developer',
    description: 'Professional portfolio showcasing projects and skills in modern web development.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1 pt-16">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster 
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                className: 'bg-background text-foreground border',
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}