from typing import List, Dict
from datetime import datetime


def detect_claims(texts: List[str]) -> List[Dict]:
    # MVP: naive rule-based detection – treat each non-empty text as a claim
    results: List[Dict] = []
    now = datetime.utcnow().isoformat()
    for i, t in enumerate(texts):
        t = (t or '').strip()
        if not t:
            continue
        results.append({
            "id": f"claim-{i}",
            "text": t,
            "timestamp": now,
            "status": "Unverified"
        })
    return results
