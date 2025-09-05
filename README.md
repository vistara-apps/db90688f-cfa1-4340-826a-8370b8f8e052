# Citizen's Shield 🛡️

**Know Your Rights, Instantly**

A mobile-first Progressive Web Application providing immediate, actionable legal guidance and incident documentation tools for individuals encountering law enforcement.

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.2-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-green?style=flat-square&logo=supabase)](https://supabase.com/)

## 🌟 Features

### Core Functionality
- **📚 Know Your Rights Guide** - Instant access to essential legal information and constitutional rights
- **🎙️ One-Tap Incident Recording** - Discreet recording with automatic location and timestamp capture
- **🤖 AI-Powered Summaries** - Smart incident summaries for easy sharing with legal counsel
- **🌍 Multilingual Support** - Available in English and Spanish with culturally appropriate guidance
- **📍 State-Specific Information** - Location-based legal guidance tailored to your jurisdiction

### Technical Features
- **📱 Progressive Web App (PWA)** - Native app-like experience with offline capabilities
- **🔒 End-to-End Security** - Encrypted storage and secure data transmission
- **⚡ Real-time Sync** - Background synchronization when connectivity is restored
- **🎨 Responsive Design** - Optimized for mobile, tablet, and desktop devices
- **♿ Accessibility First** - WCAG 2.1 AA compliant with screen reader support

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0 or higher
- npm 8.0 or higher
- Supabase account
- OpenAI API key (optional, for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/citizens-shield.git
   cd citizens-shield
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   OPENAI_API_KEY=your_openai_api_key
   ```

4. **Set up the database**
   ```bash
   # Run the database migrations (see Database Setup section)
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **AI**: OpenAI GPT-4 for content generation
- **Blockchain**: Base network integration
- **PWA**: Service Workers, Web App Manifest
- **State Management**: React Context + Custom Hooks

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, etc.)
│   ├── AppShell.tsx    # Main application layout
│   ├── GuideCard.tsx   # Legal guide display component
│   └── ActionButton.tsx # Specialized action buttons
├── contexts/           # React Context providers
│   ├── AuthContext.tsx # Authentication state
│   ├── LocationContext.tsx # Geolocation services
│   └── SubscriptionContext.tsx # Subscription management
├── hooks/              # Custom React hooks
│   ├── useAuth.ts      # Authentication hook
│   ├── useLocation.ts  # Location services hook
│   └── useIncidents.ts # Incident management hook
├── lib/                # Utility libraries
│   ├── supabase.ts     # Database client
│   └── utils.ts        # Helper functions
├── pages/              # Next.js pages
│   ├── _app.tsx        # App wrapper
│   ├── _document.tsx   # HTML document
│   └── index.tsx       # Home page
├── styles/             # Global styles
│   └── globals.css     # Tailwind CSS imports
└── types/              # TypeScript type definitions
    ├── index.ts        # Main type exports
    └── common.ts       # Common interface types
```

## 🗄️ Database Setup

### Supabase Schema

1. **Create the following tables in your Supabase project:**

```sql
-- Users table
CREATE TABLE users (
  "userId" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "subscriptionStatus" TEXT DEFAULT 'free' CHECK ("subscriptionStatus" IN ('free', 'premium')),
  "preferredLanguage" TEXT DEFAULT 'en' CHECK ("preferredLanguage" IN ('en', 'es')),
  "displayName" TEXT,
  "avatar" TEXT,
  "preferences" JSONB DEFAULT '{}',
  "subscriptionDetails" JSONB,
  "usage" JSONB DEFAULT '{}',
  "profileComplete" BOOLEAN DEFAULT FALSE,
  "onboardingComplete" BOOLEAN DEFAULT FALSE,
  "lastLoginAt" TIMESTAMP WITH TIME ZONE,
  "emailVerified" BOOLEAN DEFAULT FALSE,
  "phoneVerified" BOOLEAN DEFAULT FALSE,
  "defaultLocation" JSONB,
  "privacySettings" JSONB DEFAULT '{}',
  "role" TEXT DEFAULT 'user',
  "permissions" TEXT[] DEFAULT '{}'
);

-- Incidents table
CREATE TABLE incidents (
  "incidentId" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID REFERENCES users("userId") ON DELETE CASCADE,
  "recordedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "latitude" DECIMAL(10, 8) NOT NULL,
  "longitude" DECIMAL(11, 8) NOT NULL,
  "audioPath" TEXT,
  "videoPath" TEXT,
  "summaryText" TEXT,
  "sharedAt" TIMESTAMP WITH TIME ZONE,
  "title" TEXT,
  "description" TEXT,
  "category" TEXT NOT NULL,
  "status" TEXT DEFAULT 'draft',
  "priority" TEXT DEFAULT 'medium',
  "locationDetails" JSONB DEFAULT '{}',
  "mediaFiles" JSONB DEFAULT '[]',
  "aiSummary" JSONB,
  "transcription" JSONB,
  "shares" JSONB DEFAULT '[]',
  "collaborators" UUID[] DEFAULT '{}',
  "evidenceQuality" TEXT DEFAULT 'fair',
  "legalRelevance" JSONB DEFAULT '{}',
  "metadata" JSONB DEFAULT '{}',
  "isPrivate" BOOLEAN DEFAULT FALSE,
  "encryptionEnabled" BOOLEAN DEFAULT TRUE,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "deletedAt" TIMESTAMP WITH TIME ZONE
);

-- Legal guides table
CREATE TABLE legal_guides (
  "guideId" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "state" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "language" TEXT DEFAULT 'en' CHECK ("language" IN ('en', 'es')),
  "title" TEXT NOT NULL,
  "description" TEXT,
  "category" TEXT NOT NULL,
  "subcategory" TEXT,
  "sections" JSONB DEFAULT '[]',
  "quickTips" JSONB DEFAULT '[]',
  "scripts" JSONB DEFAULT '[]',
  "version" TEXT DEFAULT '1.0.0',
  "lastUpdated" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updatedBy" UUID REFERENCES users("userId"),
  "jurisdiction" JSONB DEFAULT '{}',
  "applicableLaws" JSONB DEFAULT '[]',
  "precedents" JSONB DEFAULT '[]',
  "verificationStatus" TEXT DEFAULT 'pending',
  "verifiedBy" UUID REFERENCES users("userId"),
  "verifiedAt" TIMESTAMP WITH TIME ZONE,
  "accuracy" DECIMAL(3, 2) DEFAULT 0.0,
  "viewCount" INTEGER DEFAULT 0,
  "bookmarkCount" INTEGER DEFAULT 0,
  "shareCount" INTEGER DEFAULT 0,
  "rating" DECIMAL(3, 2) DEFAULT 0.0,
  "reviewCount" INTEGER DEFAULT 0,
  "readingLevel" TEXT DEFAULT 'high_school',
  "estimatedReadTime" INTEGER DEFAULT 5,
  "tags" TEXT[] DEFAULT '{}',
  "keywords" TEXT[] DEFAULT '{}',
  "isPublic" BOOLEAN DEFAULT TRUE,
  "requiresSubscription" BOOLEAN DEFAULT FALSE,
  "availableOffline" BOOLEAN DEFAULT TRUE,
  "relatedGuides" UUID[] DEFAULT '{}',
  "prerequisites" TEXT[] DEFAULT '{}',
  "followUpGuides" UUID[] DEFAULT '{}'
);
```

2. **Set up Row Level Security (RLS):**

```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE legal_guides ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid()::text = "userId"::text);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid()::text = "userId"::text);

-- Incidents policies
CREATE POLICY "Users can view own incidents" ON incidents
  FOR SELECT USING (auth.uid()::text = "userId"::text);

CREATE POLICY "Users can create own incidents" ON incidents
  FOR INSERT WITH CHECK (auth.uid()::text = "userId"::text);

CREATE POLICY "Users can update own incidents" ON incidents
  FOR UPDATE USING (auth.uid()::text = "userId"::text);

-- Legal guides are public
CREATE POLICY "Legal guides are viewable by everyone" ON legal_guides
  FOR SELECT USING ("isPublic" = true);
```

## 🎨 Design System

### Color Palette
```css
:root {
  --color-bg: 220 30% 15%;           /* Dark background */
  --color-surface: 220 30% 20%;      /* Card/surface color */
  --color-primary: 210 80% 50%;      /* Primary blue */
  --color-accent: 160 70% 45%;       /* Accent green */
  --color-text-primary: 210 15% 95%; /* Primary text */
  --color-text-secondary: 210 15% 70%; /* Secondary text */
}
```

### Typography Scale
- **Display**: 2rem (32px) - Bold headings
- **Heading**: 1.25rem (20px) - Section headers
- **Body**: 1rem (16px) - Regular text
- **Caption**: 0.875rem (14px) - Small text

### Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run type-check   # Run TypeScript checks
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run analyze      # Analyze bundle size
```

### Code Quality
- **ESLint** - Code linting with Next.js recommended rules
- **Prettier** - Code formatting
- **TypeScript** - Type safety
- **Husky** - Git hooks for pre-commit checks
- **Lint-staged** - Run linters on staged files

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
# Build the application
npm run build

# Start the production server
npm start
```

### Docker Deployment
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

## 🔒 Security

### Data Protection
- **Encryption at Rest** - All sensitive data encrypted in database
- **Encryption in Transit** - HTTPS/TLS for all communications
- **Authentication** - Supabase Auth with JWT tokens
- **Authorization** - Row Level Security (RLS) policies
- **Input Validation** - Server-side validation for all inputs

### Privacy Features
- **Data Minimization** - Only collect necessary data
- **User Control** - Users can delete their data
- **Anonymization** - Personal data can be anonymized
- **Consent Management** - Clear consent for data collection

## 📱 PWA Features

### Offline Capabilities
- **Service Worker** - Caches critical resources
- **Background Sync** - Syncs data when connection restored
- **Offline Fallbacks** - Graceful degradation when offline

### Native Features
- **Push Notifications** - Legal updates and alerts
- **Install Prompt** - Add to home screen
- **Share Target** - Receive shared content
- **Shortcuts** - Quick actions from home screen

## 🌐 Internationalization

### Supported Languages
- **English (en)** - Default language
- **Spanish (es)** - Full translation support

### Adding New Languages
1. Create translation files in `src/locales/`
2. Update language selector component
3. Add language option to user preferences

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Ensure all tests pass
6. Submit a pull request

### Code Style
- Follow the existing code style
- Use TypeScript for type safety
- Write meaningful commit messages
- Add JSDoc comments for complex functions

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help
- **Documentation** - Check this README and inline code comments
- **Issues** - Report bugs or request features on GitHub
- **Discussions** - Join community discussions
- **Email** - Contact support@citizensshield.app

### Reporting Security Issues
Please report security vulnerabilities to security@citizensshield.app

## 🙏 Acknowledgments

- **Legal Experts** - For guidance on legal content accuracy
- **Civil Rights Organizations** - For feature requirements and testing
- **Open Source Community** - For the amazing tools and libraries
- **Beta Testers** - For feedback and bug reports

## 📊 Analytics & Monitoring

### Performance Monitoring
- **Core Web Vitals** - Lighthouse CI integration
- **Error Tracking** - Sentry for error monitoring
- **Analytics** - Privacy-focused analytics with user consent

### Health Checks
- **API Health** - `/api/health` endpoint
- **Database Health** - Connection monitoring
- **Service Worker** - Update notifications

---

**Built with ❤️ for civil rights and digital safety**

*Citizen's Shield - Know Your Rights, Instantly* 🛡️

