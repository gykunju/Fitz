# Fitz - AI-Powered Fashion Fit Generator

A Progressive Web App (PWA) that helps you create perfect outfits using AI. Upload your wardrobe, get personalized outfit suggestions for any mood or event, and see how they look on you.

## Features

- **Smart Wardrobe**: Upload and organize your clothing items
- **AI Outfit Generator**: Get outfit suggestions based on mood, event, weather
- **Virtual Try-On**: Visualize outfits on your body model
- **Favorites**: Save your best combinations
- **Share**: Share outfit ideas with friends
- **Offline Access**: Works without internet connection
- **Cross-Platform**: Use on web or install on your phone

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: FastAPI (Python) or Next.js API Routes
- **Database**: PostgreSQL (Supabase)
- **AI**: OpenAI GPT-4 Vision
- **Storage**: Cloudinary
- **PWA**: Workbox, Service Workers

## Documentation

- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md) - Detailed technical specs and architecture
- [Getting Started Guide](./GETTING_STARTED.md) - Step-by-step setup instructions
- [Project Structure](./PROJECT_STRUCTURE.md) - Code organization

## Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd Fitz

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev

# Open http://localhost:3000
```

## Development Status

This project is currently in the planning phase. See [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) for the complete implementation roadmap.

## License

MIT

## Contributing

Contributions welcome! Please read our contributing guidelines first.
