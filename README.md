Akshata Bhoje — Developer Portfolio

A modern, responsive developer portfolio showcasing projects across Python Development, Backend Engineering, Data Science, and AI/ML. Built with React + Tailwind CSS + Lucide Icons on the frontend and a Python FastAPI + SQLAlchemy (SQLite / PostgreSQL) backend featuring a JWT-authenticated Admin Dashboard.

Key Features

Hero & About: Professional profile showcase with permanent photo, quick stats, and direct social links.

Technical Skills: Categorized skills across Programming, Data Science, Backend, Frontend, Databases, AI/ML, Testing, and Tools.

Projects Showcase: Filterable gallery of 11 GitHub projects with problem, solution, features, and tech stack details.

Experience & Achievements: Career timeline, leadership roles, hackathon awards, and IJIRCCE research publication.

Verified Certifications: Filterable gallery of 19 certifications with an interactive detail modal and verification links.

Resume Center: 4 role-specific resume tracks with one-click View PDF and Download.

Contact Form: Saves messages directly to the backend inbox for review.

Protected Admin Dashboard: JWT-authenticated console to manage Contact Messages, Projects, and Certificates.

Project Structure

my portfolio/
├── frontend/
│   ├── public/
│   │   ├── profile.jpg
│   │   └── resumes/
│   │       ├── Akshata_AI_Resume.pdf
│   │       ├── Akshata_Bhoje_Data_Analyst_Resume.pdf
│   │       ├── Akshata_Bhoje_Software_Developer_Resume.pdf
│   │       └── Akshata_Full_Stack_Developer_Resume.pdf
│   └── src/
│       └── App.jsx
├── main.py
├── requirements.txt
└── README.md


How to Run Locally

1. Start the Backend (Terminal 1)

Open a terminal in the root project folder (my portfolio/):

# Activate virtual environment (Windows PowerShell)
.\venv\Scripts\activate

# Install dependencies (first time only)
pip install -r requirements.txt

# Set Admin credentials for the Admin Dashboard
$env:ADMIN_USERNAME="your_admin_username"
$env:ADMIN_PASSWORD="your_strong_password"

# Run the FastAPI server
uvicorn main:app --reload


Backend API runs at: http://localhost:8000

Interactive API Docs (Swagger): http://localhost:8000/docs

2. Start the Frontend (Terminal 2)

Open a second terminal tab in VS Code:

cd frontend
npm install    # first time only
npm run dev


Frontend Portfolio runs at: http://localhost:5173

Deployment

Frontend: Deploy the frontend/ directory to Vercel (Framework Preset: Vite, Root Directory: frontend).

Backend: Deploy the FastAPI backend (main.py & requirements.txt) to Render, Railway, or Fly.io with PostgreSQL.

Environment Variables: Configure DATABASE_URL, SECRET_KEY, FRONTEND_ORIGIN, ADMIN_USERNAME, and ADMIN_PASSWORD on your hosting platform.