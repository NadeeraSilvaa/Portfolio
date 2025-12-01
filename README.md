# Premium Developer Portfolio

A modern, fully animated portfolio website for Nadeera Weerasinghe built with Next.js, featuring:

- 🎨 Premium UI with Framer Motion animations
- 🤖 AI-powered chatbot assistant
- 📱 Fully responsive design
- ⚡ Optimized for performance
- 🎯 SEO-ready

## Features

- **Hero Section**: Eye-catching landing with animated gradient backgrounds
- **About**: Professional bio and resume download
- **Skills**: Categorized technical expertise with visual tags
- **Projects**: Showcase of work with hover effects
- **Experience**: Timeline of professional journey
- **Services**: Clear service offerings
- **Testimonials**: Client feedback slider
- **Contact**: Multi-channel contact options with Fiverr CTA
- **AI Chatbot**: Smart assistant that answers questions about skills and services

## Tech Stack

- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- AI SDK v5 + OpenAI
- Lucide React Icons

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Build

To create a production build:

```bash
npm run build
npm start
```

## Customization

To customize for your own portfolio:

1. Update personal information in all section components (`src/components/sections/`)
2. Replace project data in `Projects.tsx`
3. Update experience timeline in `Experience.tsx`
4. Modify the AI chatbot system prompt in `src/app/api/chat/route.ts`
5. Update social links in `Footer.tsx` and `Navbar.tsx`  
6. Add your resume PDF to the `public` folder

## Note

The AI chatbot requires a valid OpenAI API key to function. Without it, the chat feature won't work.

---

Built with ❤️ using Next.js
