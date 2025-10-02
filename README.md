# AI-Centric Project Manager

An intelligent project management application with AI-powered chat and project insertion capabilities built with Next.js and React.

## Features

- 🤖 **AI-Integrated Chat**: Chat with an AI assistant that helps with project management and insights
- 📁 **Project Management**: Create, manage, and organize projects with an intuitive interface
- 📋 **Project Insertion**: Easily insert and manage project files and content
- 💬 **Real-time Chat**: Interactive chat interface with typing indicators and message history
- 🎨 **Modern UI**: Clean, responsive design built with Tailwind CSS
- ⚡ **Fast Performance**: Built with Next.js 15 and Turbopack for optimal performance

## Tech Stack

- **Frontend**: Next.js 15 with React 19
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Build Tool**: Turbopack
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- **Docker Desktop** (required for local AI)
- npm or yarn package manager

### Quick Start with Local AI

**Step 1:** Install dependencies
```bash
npm install
```

**Step 2:** Start the AI service (one-time setup)
```bash
.\setup-ai.ps1
```
This PowerShell script will:
- Start Ollama container with Llama 3.2 model (~2GB download)
- Start Open WebUI at http://localhost:3001 (optional AI management interface)
- Configure environment variables automatically

**Step 3:** Start the development server
```bash
npm run dev
```

**Step 4:** Open http://localhost:3000 and start chatting with your local AI! 🎉

### Managing AI Services

```bash
# Stop AI containers
docker-compose down

# View AI logs
docker-compose logs -f ollama

# Restart AI
docker-compose restart ollama
```

### Installation

1. Clone the repository or open in VS Code
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── chat/          # AI chat endpoints
│   │   └── projects/      # Project management endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   └── AIChatInterface.tsx # Main chat interface
└── lib/                   # Utility functions
    └── utils.ts           # Helper utilities
```

## API Endpoints

### Chat API
- `GET /api/chat` - Health check for chat service
- `POST /api/chat` - Send message to AI assistant

### Projects API
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project
- `PUT /api/projects` - Update an existing project
- `DELETE /api/projects?id={id}` - Delete a project

## Features Overview

### AI Chat Interface
- Interactive chat with AI assistant
- Real-time message exchange
- Typing indicators
- Message history
- Project-aware responses

### Project Management
- Create new projects with descriptions
- View project list in sidebar
- Project-specific chat contexts
- File and content insertion capabilities

### Responsive Design
- Mobile-friendly interface
- Clean, modern UI
- Accessible components

## Development

### Adding New Features

1. **Components**: Add new React components in `src/components/`
2. **API Routes**: Create new API endpoints in `src/app/api/`
3. **Pages**: Add new pages in `src/app/`
4. **Styles**: Use Tailwind CSS classes for styling

### Code Style

- TypeScript for type safety
- ESLint for code linting
- Consistent naming conventions
- Component-based architecture

## Future Enhancements

- [ ] Integration with external AI services (OpenAI, Anthropic)
- [ ] Real-time collaboration features
- [ ] File upload and management
- [ ] User authentication and authorization
- [ ] Project templates and scaffolding
- [ ] Advanced AI-powered code generation
- [ ] Integration with version control systems
- [ ] Advanced project analytics and insights

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## API Routes

This directory contains example API routes for the headless API app.

For more details, see [route.js file convention](https://nextjs.org/docs/app/api-reference/file-conventions/route).
