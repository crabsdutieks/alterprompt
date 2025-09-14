# AlterPrompt - AI Prompt Optimization Tool

A premium AI-powered tool for creating and improving prompts with advanced strategies and real-time optimization.

## Features

- **Create Optimized Prompts**: Generate 3 different prompt strategies from your goals and context
- **Improve Existing Prompts**: Enhance your prompts with AI-powered analysis and suggestions
- **Prompt Library**: Save, search, and manage all your prompts in one place
- **Premium Dark UI**: Raycast-inspired design with smooth animations and micro-interactions
- **Real-time Collaboration**: Built on Convex for instant updates and synchronization

## Tech Stack

- **Frontend**: React 19 + Vite + TypeScript + Tailwind CSS
- **Backend**: Convex (real-time database and serverless functions)
- **AI**: OpenAI GPT-4o-mini for prompt generation and improvement
- **Authentication**: Convex Auth with username/password
- **Styling**: Custom design system with Poppins + Inter fonts

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alterprompt
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Open the Convex dashboard: https://dashboard.convex.dev
   - Navigate to your deployment
   - Go to Settings → Environment Variables
   - Add `OPENAI_API_KEY` with your OpenAI API key

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── features/          # Main feature components
│   │   ├── CreatePrompts.tsx
│   │   ├── ImprovePrompt.tsx
│   │   └── Library.tsx
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   └── Footer.tsx
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Skeleton.tsx
│       └── Toast.tsx
├── lib/
│   ├── theme.ts           # Design system tokens
│   └── utils.ts           # Utility functions
└── App.tsx                # Main application component

convex/
├── schema.ts              # Database schema
├── create.ts              # Prompt creation functions
├── improve.ts             # Prompt improvement functions
└── library.ts             # Library management functions
```

## Design System

### Colors
- Primary gradient: `#0ea5e9` → `#22d3ee`
- Surface: `#0b1220`
- Accent (danger): `#fb7185`

### Typography
- Headings: Poppins (600 weight)
- Body: Inter (15-16px)

### Spacing Scale
- 4px / 8px / 12px / 16px / 24px / 32px / 48px

### Components
- Cards: `rounded-2xl` with `shadow-[0_10px_30px_rgba(0,0,0,0.25)]`
- Buttons: `rounded-xl` with hover micro-interactions
- Animations: `200ms ease-out` transitions

## API Functions

### Create Prompts
- `generateVariants({ goal, context })` - Generate 3 optimized prompt variants

### Improve Prompts  
- `enhance({ prompt })` - Improve existing prompt with analysis and tips

### Library Management
- `save(item)` - Save prompt to library
- `list({ mode?, search? })` - List saved prompts with filtering
- `remove({ id })` - Delete prompt from library
- `get({ id })` - Get specific prompt details

## Deployment

### Convex Deployment

1. Install Convex CLI:
```bash
npm install -g convex
```

2. Deploy to Convex:
```bash
npx convex deploy
```

3. Set environment variables in the Convex dashboard

### Frontend Deployment

The app can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder after running `npm run build`
- **Cloudflare Pages**: Connect your repo and set build command to `npm run build`

## Environment Variables

Required environment variables in Convex:

- `OPENAI_API_KEY` - Your OpenAI API key for prompt generation and improvement

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@alterprompt.com or open an issue on GitHub.
