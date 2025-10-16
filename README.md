# SatyaDoot — Real-time Crisis Misinformation Tracker (MVP)

A local MVP that detects, clusters, verifies, and displays emerging crisis-related rumors.

## Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + MongoDB (Mongoose)
- ML Service: FastAPI (Python)

## Prerequisites
- Node.js 18+
- Python 3.10+
- MongoDB running locally (default `mongodb://127.0.0.1:27017/satyadoot`)

## Setup

1) Backend
```bash
cd backend
npm install
npm run dev
```
The API will run at `http://localhost:4000`.

Routes:
- `GET /api/claims`
- `POST /api/claims`
- `GET /api/clusters`
- `POST /api/clusters`
- `POST /api/verify`

2) ML Service
```bash
cd ../ml-service
python -m venv .venv
source .venv/bin/activate # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
python app.py
```
The ML service will run at `http://localhost:8000`.

3) Frontend
```bash
cd ../frontend
npm install
npm start
```
Open `http://localhost:5173`.

## Sample Flow (local data)
Use `ml-service/sample_data.json` with `texts` array to test ML endpoints via REST client or curl:
```bash
curl -X POST http://localhost:8000/ml/detect -H "Content-Type: application/json" -d @sample_data.json
```

Then send detected claims to `/ml/cluster` and persist clusters via backend `POST /api/clusters`. Use backend `POST /api/verify` to propagate verification labels to clusters and claims.

## Environment
- Backend reads `MONGODB_URI`, `PORT`, `ML_SERVICE_URL` from environment. Copy `.env` sample from README values if needed.

## Dev Script
You can optionally run each service in its own terminal. A `run.sh` is included for reference.
