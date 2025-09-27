# AI Marketing Assistant

A modern, intuitive web application that helps small businesses automate their marketing efforts using AI. Built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## Features

### Core Features
- **Brand Setup Wizard**: Upload your logo and business info to auto-generate brand colors, voice, and style guidelines
- **Content Generator**: AI-powered content creation for social media posts, ads, and campaigns
- **Campaign Management**: Create, track, and optimize marketing campaigns across multiple platforms
- **Analytics Dashboard**: Real-time insights into your marketing performance
- **Multi-Platform Support**: Facebook, Instagram, Twitter/X, LinkedIn, TikTok integration

### Advanced Features
- **Automated Posting**: Schedule and auto-post content across platforms
- **Brand Consistency**: AI ensures all content matches your brand voice and style
- **Performance Tracking**: Detailed analytics and ROI measurement
- **Smart Recommendations**: AI suggestions for optimal posting times and content types
- **Budget Management**: Track spending and get alerts when approaching limits

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS v4
- **UI Components**: Shadcn/ui (Radix UI + Tailwind)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS with custom design system
- **Package Manager**: pnpm

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- A Supabase project (get one at [supabase.com](https://supabase.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-marketing-assistant
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up the database**

   Run the SQL schema in your Supabase SQL editor:
   ```sql
   -- Copy the contents of database/schema.sql and run it in Supabase
   ```

5. **Run the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   ├── dashboard/      # Dashboard page
│   │   ├── brand-setup/    # Brand setup wizard
│   │   ├── content-generator/ # Content creation
│   │   ├── campaigns/      # Campaign management
│   │   ├── analytics/      # Analytics dashboard
│   │   ├── settings/       # User preferences
│   │   ├── globals.css     # Global styles
│   │   └── layout.tsx      # Root layout
│   ├── components/         # Reusable UI components
│   │   └── ui/            # Shadcn/ui components
│   └── lib/               # Utility functions
│       ├── supabase.ts    # Database client and types
│       └── utils.ts       # General utilities
├── database/
│   └── schema.sql         # Database schema
├── public/               # Static assets
└── README.md
```

## API Routes

- `GET/POST /api/user` - User profile management
- `GET/POST /api/brand-profile` - Brand profile operations
- `GET/POST /api/campaigns` - Campaign management
- `GET/POST /api/posts` - Post management
- `GET/POST /api/analytics` - Analytics and metrics
- `GET/POST /api/preferences` - User preferences

## Database Schema

The database includes the following main tables:
- `users` - User profiles and business information
- `brand_profiles` - AI-generated brand profiles
- `social_accounts` - Connected social media accounts
- `campaigns` - Marketing campaigns
- `posts` - Generated and scheduled posts
- `analytics` - Performance metrics
- `user_preferences` - User settings and preferences

## Development

### Key Technologies Used
- **Next.js 15** with App Router for modern React development
- **TypeScript** for type safety
- **Tailwind CSS v4** for styling
- **Shadcn/ui** for consistent, accessible UI components
- **Supabase** for database and authentication
- **Radix UI** for headless UI primitives

### Code Style
- Uses ESLint and Prettier for code formatting
- Follows Next.js best practices
- TypeScript strict mode enabled
- Responsive design with mobile-first approach

## Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- Self-hosted

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, email support@yourapp.com or create an issue in the repository.

---

Built with ❤️ for South African small businesses