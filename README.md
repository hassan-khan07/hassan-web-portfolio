# Hassan Khan - Developer Portfolio

A modern, professional developer portfolio built with Next.js 13, TypeScript, Tailwind CSS, and Firebase.

## 🚀 Features

- **Modern Design**: Clean, professional design with dark/light mode toggle
- **Responsive**: Fully responsive design for all device sizes
- **Animations**: Smooth animations powered by Framer Motion
- **Admin Dashboard**: Secure admin panel for content management
- **Firebase Integration**: Firestore for data, Authentication, and Storage
- **TypeScript**: Full type safety throughout the application
- **SEO Optimized**: Meta tags and structured data for better SEO

## 🛠 Tech Stack

- **Frontend**: Next.js 13 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Animations**: Framer Motion
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Firebase:
   - Create a new Firebase project
   - Enable Firestore Database
   - Enable Firebase Authentication (Email/Password)
   - Enable Firebase Storage
   - Copy your config to `.env.local`

4. Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Fill in your Firebase configuration

5. Create an admin user in Firebase Console:
   - Go to Authentication > Users
   - Add user with email and password
   - Use these credentials to access `/admin`

6. Run the development server:
   ```bash
   npm run dev
   ```

## 🔗 Pages

- **Home** (`/`) - Hero section with introduction
- **About** (`/about`) - Personal background and experience
- **Projects** (`/projects`) - Portfolio projects showcase
- **Contact** (`/contact`) - Contact form and information
- **Admin** (`/admin`) - Content management dashboard (auth required)

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `components/hero-section.tsx` - Name and introduction
- `app/about/page.tsx` - Education and experience
- `components/footer.tsx` - Social media links

### Projects
Projects are managed through the admin dashboard or can be edited directly in:
- Demo projects in `app/projects/page.tsx`
- Project details in `app/projects/[id]/page.tsx`

### Skills
Update skills in `components/skills-section.tsx`

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The project is configured for static export and can be deployed on:
- Netlify
- GitHub Pages
- Any static hosting service

## 📱 Admin Dashboard

Access the admin dashboard at `/admin` with your Firebase credentials:

**Features:**
- ✅ Add/Edit/Delete projects
- ✅ Manage contact form messages
- ✅ Upload project screenshots
- ✅ Real-time updates

## 🔒 Security

- Firebase Security Rules configured
- Protected admin routes
- Input validation and sanitization
- CSRF protection

## 🧑‍💻 About Hassan Khan

Software Engineer and Web Developer passionate about creating innovative digital solutions. Experienced in full-stack development with modern technologies including React, Next.js, Node.js, and cloud platforms.

**Skills:** HTML5, CSS3, JavaScript, React.js, Next.js, Tailwind CSS, Redux, Node.js, Express.js, MongoDB, Firebase, Git/GitHub, REST APIs, JWT, Cloudinary

**Experience:** 2+ years in video editing and freelance development, with expertise in web development and creative content production.

## 📄 License

This project is open source and available under the MIT License.