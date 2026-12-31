# NextStep – Career Guidance Platform

NextStep is a career guidance platform designed to help students explore career opportunities, assess their skills, and access resources to support their professional development.

## Features

- **Dashboard:** Centralized platform dashboard.
- **Career Assessments:** Evaluate skills and interests.
- **AI Career Tools:** AI-based career guidance.
- **Mentorship:** Mentorship-related features.
- **Learning Resources:** Career and learning materials.
- **User Authentication:** Login and registration.

## Tech Stack

**Frontend**
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Radix UI
- Recharts

**Backend**
- Python
- FastAPI
- Pydantic
- Uvicorn

## Project Structure

```text
NextStep/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── public/
│   └── styles/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   └── main.py
│   └── requirements.txt
└── README.md
```

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/tanvid12/NextStep.git
cd NextStep
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
python -m venv venv
```

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

## Author

**Tanvi Durshetwar**

- [GitHub](https://github.com/tanvid12)
- [LinkedIn](https://www.linkedin.com/in/tanvi-durshetwar-65813a26a/)
- [Portfolio](https://tanvi-portfolio-xi.vercel.app/)