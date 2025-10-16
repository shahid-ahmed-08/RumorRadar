from typing import List, Dict

FAKE_FACT_DB = {
    # representativeText lowercased substring -> status and sources
    "earth is flat": ("False", ["ExampleFactCheck.org/earth-flat"]),
    "drink bleach": ("False", ["WHO.int/bleach"]),
    "vaccine causes": ("False", ["CDC.gov/vaccines"]),
    "evacuate zone": ("True", ["Gov.example/evacuation-order"]),
}


def verify_clusters_logic(clusters: List[Dict]) -> List[Dict]:
    results: List[Dict] = []
    for c in clusters:
        text = (c.get("text") or c.get("representativeText") or "").lower()
        status = "Unverified"
        sources: List[str] = []
        for key, (st, srcs) in FAKE_FACT_DB.items():
            if key in text:
                status = st
                sources = srcs
                break
        results.append({
            "clusterId": c.get("clusterId") or c.get("id") or "cluster-unknown",
            "status": status,
            "sources": sources,
        })
    return results
