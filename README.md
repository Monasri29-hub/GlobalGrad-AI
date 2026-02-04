# GlobalGrad AI 🎓

> Your AI-powered gateway to 100% full-tuition scholarships worldwide

GlobalGrad AI is a comprehensive web platform designed to help international Master's aspirants discover and apply for prestigious full-tuition scholarships. Powered by smart matching algorithms and an AI admissions concierge, we make the scholarship search process simple, efficient, and personalized.

## ✨ Features

### 🎯 Smart Matching Algorithm
- **Weighted Scoring System**: Analyzes your profile across 5 key dimensions
  - Field of Study (30%)
  - Country Eligibility (25%)
  - GPA Requirements (20%)
  - Language Proficiency (15%)
  - Other Criteria (10%)
- **Personalized Rankings**: See your eligibility percentage for each scholarship
- **Detailed Insights**: Understand why you match and what requirements you're missing

### 🤖 AI Admissions Concierge
- **Conversational Search**: Ask in natural language (e.g., "Find CS scholarships in Germany")
- **Document Checklists**: Get personalized lists of required documents
- **Application Guidance**: Step-by-step help throughout your journey
- **24/7 Availability**: Get answers anytime

### 🔍 Advanced Search & Filters
- **Multi-dimensional Filtering**: Region, country, field, coverage options
- **Real-time Search**: Instant results as you type
- **Smart Sorting**: By deadline, name, or country
- **Active Filter Management**: Easily see and remove applied filters

### 📊 Application Tracker
- **Dashboard Overview**: Track all your applications in one place
- **Deadline Monitoring**: Never miss an important date
- **Progress Tracking**: Gamified profile completion
- **Status Management**: Organize by interested, preparing, applied

### 🌍 Curated Scholarship Database
Currently featuring 10 prestigious scholarships:
- Fulbright (USA)
- Erasmus Mundus (Europe)
- DAAD (Germany)
- Chevening (UK)
- Swedish Institute (Sweden)
- Australia Awards (Australia)
- Gates Cambridge (UK)
- Rhodes (UK)
- Eiffel (France)
- Schwarzman (China)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd obsidian-schrodinger
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your API keys to `.env.local`:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter, Outfit)
- **AI**: OpenAI API (ready for integration)

## 📁 Project Structure

```
obsidian-schrodinger/
├── app/                        # Next.js app directory
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Landing page
│   ├── scholarships/           # Scholarship pages
│   ├── chat/                   # AI chatbot
│   └── dashboard/              # User dashboard
├── src/
│   ├── components/             # React components
│   │   ├── ui/                 # Reusable UI components
│   │   └── ScholarshipCard.tsx # Scholarship display
│   ├── lib/                    # Utilities and logic
│   │   ├── data/               # Seed data
│   │   ├── matching-algorithm.ts
│   │   └── utils.ts
│   └── types/                  # TypeScript definitions
└── public/                     # Static assets
```

## 🎨 Design System

### Colors
- **Primary**: Deep blues (#2563eb - #1e3a8a)
- **Secondary**: Slate grays (#f8fafc - #0f172a)
- **Accent**: Vibrant purple (#d946ef)
- **Success**: Green (#22c55e)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)

### Typography
- **Headings**: Outfit (bold, display font)
- **Body**: Inter (clean, readable)

### Effects
- Glassmorphism with backdrop blur
- Smooth transitions and hover effects
- Premium gradient backgrounds
- Custom animations (fade-in, slide-up, float)

## 🔧 Configuration

### Tailwind CSS
Custom design system configured in `app/globals.css` with:
- Brand color palette
- Custom animations
- Glassmorphism utilities
- Gradient backgrounds

### TypeScript
Strict type checking enabled with path aliases:
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/types` → `src/types`

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🌟 Key Pages

### Landing Page (`/`)
- Hero section with search
- Feature highlights
- Featured scholarships
- How it works section

### Scholarships (`/scholarships`)
- Browse all scholarships
- Advanced filtering
- Search functionality
- Detailed scholarship cards

### Scholarship Details (`/scholarships/[id]`)
- Complete scholarship information
- Eligibility requirements
- Required documents
- Application deadline

### AI Chat (`/chat`)
- Conversational interface
- Suggested prompts
- Real-time responses (demo mode)

### Dashboard (`/dashboard`)
- Profile completion tracker
- Saved scholarships
- Upcoming deadlines
- Application stats

## 🚧 Roadmap

### Phase 1: MVP (Current)
- ✅ Landing page
- ✅ Scholarship database
- ✅ Search and filters
- ✅ Matching algorithm
- ✅ AI chat interface (UI)
- ✅ Dashboard

### Phase 2: AI Integration
- [ ] OpenAI API integration
- [ ] RAG implementation
- [ ] Document checklist generation
- [ ] Conversational search

### Phase 3: User Features
- [ ] User authentication
- [ ] Profile creation
- [ ] Application tracking
- [ ] Document upload
- [ ] Email notifications

### Phase 4: Advanced Features
- [ ] Vector search (Pinecone)
- [ ] Recommendation engine
- [ ] Browser extension
- [ ] Mobile app

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Scholarship data sourced from official program websites
- Icons by Lucide
- Fonts by Google Fonts

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ to help students achieve their dreams of studying abroad**
