from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
from claim_detection import detect_claims
from claim_clustering import cluster_claims
from claim_verification import verify_clusters_logic

app = FastAPI(title="SatyaDoot ML Service", version="0.1.0")

# Enable CORS for local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class DetectRequest(BaseModel):
    texts: List[str]


class ClusterRequest(BaseModel):
    claims: List[Dict[str, Any]]


class VerifyRequest(BaseModel):
    clusters: List[Dict[str, Any]]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/ml/detect")
def ml_detect(req: DetectRequest):
    results = detect_claims(req.texts)
    return {"claims": results}


@app.post("/ml/cluster")
def ml_cluster(req: ClusterRequest):
    clusters = cluster_claims(req.claims)
    return {"clusters": clusters}


@app.post("/ml/verify")
def ml_verify(req: VerifyRequest):
    results = verify_clusters_logic(req.clusters)
    # attach timestamp
    now = datetime.utcnow().isoformat()
    for r in results:
        r["verifiedAt"] = now
    return {"results": results}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
