#!/usr/bin/env bash
set -euo pipefail

# Start ML service
(cd ml-service && python app.py) &
ML_PID=$!

# Start backend
(cd backend && npm run dev) &
BE_PID=$!

# Start frontend
(cd frontend && npm start) &
FE_PID=$!

trap "kill $ML_PID $BE_PID $FE_PID" INT TERM
wait
