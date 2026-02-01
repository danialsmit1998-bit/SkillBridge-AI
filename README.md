# SkillBridge AI 🚀

SkillBridge AI is an AI-powered career navigation platform that helps professionals bridge the gap between their current skills and their dream roles.

## Features ✨

- **AI Resume Parsing**: Instant extraction of skills and experience from PDF/DOCX.
- **Skill Gap Analysis**: Compass-driven comparison between your profile and market requirements.
- **Personalized Learning Roadmaps**: Dynamic, step-by-step navigation with curated resources.
- **AI Mock Interviews**: Realistic interview simulations with instant feedback.
- **Career Readiness Score**: Data-driven metric of your preparation level.

## Tech Stack 🛠️

### Backend
- **Framework**: FastAPI
- **Database**: MongoDB (Atlas) with Beanie ODM
- **AI/NLP**: OpenAI API, spaCy, pdftotext
- **Auth**: JWT with Passlib (Bcrypt)
- **Deployment**: Render

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **State**: React Hooks
- **Deployment**: Vercel

## Getting Started 🚀

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB instance (local or Atlas)

### Backend Setup
1. Navigate to `/backend`.
2. Install dependencies: `pip install -r requirements.txt`.
3. Create a `.env` file based on the template.
4. Run the server: `python main.py`.

### Frontend Setup
1. Navigate to `/frontend`.
2. Install dependencies: `npm install`.
3. Run the dev server: `npm run dev`.

## Deployment 🌐

### Backend (Render)
1. Link your GitHub repository.
2. Select the `backend` folder.
3. Use the `Dockerfile` or the provided build/start commands.

### Frontend (Vercel)
1. Link your GitHub repository.
2. Select the `frontend` folder as the root.
3. Deploy!

## License 📄
MIT License. Created by Antigravity AI.
