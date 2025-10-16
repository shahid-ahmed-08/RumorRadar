from typing import List, Dict


def cluster_claims(claims: List[Dict]) -> List[Dict]:
    # MVP: naive clustering by simple lowercase text hash buckets
    buckets = {}
    for c in claims:
        text = (c.get("text") or "").strip().lower()
        if not text:
            key = "misc"
        else:
            key = str(hash(text) % 5)  # 5 coarse buckets
        buckets.setdefault(key, []).append(c)

    clusters: List[Dict] = []
    for idx, (key, items) in enumerate(buckets.items()):
        rep = max(items, key=lambda x: len(x.get("text", "")))
        clusters.append({
            "clusterId": f"cluster-{key}-{idx}",
            "representativeText": rep.get("text", ""),
            "status": "Unverified",
            "claims": items,
            "sources": []
        })
    return clusters
