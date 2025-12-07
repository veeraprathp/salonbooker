# WhatsApp Salon Booking SaaS

A multi-tenant SaaS platform for salon booking via WhatsApp, powered by AI.

## Project Structure

```
salonbooker/
├── backend/          # FastAPI backend + Celery workers
├── frontend/         # React + TypeScript frontend
├── infra/           # Docker & deployment configs
└── docs/            # Documentation
```

## Tech Stack

- **Frontend**: React + TypeScript (Vite)
- **Backend**: FastAPI (Python 3.11+)
- **Database**: Supabase (PostgreSQL + Auth)
- **Queue**: Celery + Redis
- **LLM**: DeepSeek
- **WhatsApp**: WhatsApp Cloud API

## Quick Start

### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Edit .env with your credentials

# Run development server
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`
- Docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Development Status

✅ **Phase 1**: Skeleton Apps (COMPLETED)
- Backend FastAPI app with health check and webhook stub
- Frontend React app with routing

🚧 **Next Steps**: Phase 2 - Supabase Authentication

## Documentation

See the [Implementation Plan](docs/IMPLEMENTATION_PLAN.md) for detailed technical documentation.

## License

Private - All Rights Reserved
