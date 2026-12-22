#!/usr/bin/env python3
"""Build MOTIF's zero-cost local structural context graph with Graphify.

This uses only Graphify's deterministic local Markdown extractor:
- page nodes (one per Markdown file),
- heading nodes (ATX headings inside each file),
- EXTRACTED ``contains`` and ``references`` edges.

No LLM, API key, network call or paid service is used. Unchanged files are
served from Graphify's local content-hash cache on later runs.

Run with Graphify's Python interpreter (the graphify package is installed
there):
  & "$env:APPDATA\\uv\\tools\\graphifyy\\Scripts\\python.exe" docs\\CONTEXT\\build-context-graph.py
"""
from __future__ import annotations

import hashlib
import json
import os
import subprocess
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

from graphify.build import build_from_json
from graphify.export import to_json
from graphify.extract import extract

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "graphify-out"
GRAPH_PATH = OUT_DIR / "graph.json"
CORPUS_RECORD_PATH = OUT_DIR / "context-corpus.json"

# Explicit root documents (canonical authority / continuity / evidence).
ROOT_DOCS = [
    "AGENTS.md",
    "DECISIONS.md",
    "ENVIRONMENT.md",
    "HANDOVER.md",
    "HANDS-ON-REVIEW-LOG.md",
    "PROJECT.md",
    "README.md",
    "ROADMAP.md",
    "STATE.md",
]

# Canonical GSD Markdown records (phase directories are scanned at top level
# only, so .gsd-returns/ temporary artifacts are never included).
GSD_CORE_DOCS = [
    ".planning/INGEST-CONFLICTS.md",
    ".planning/PROJECT.md",
    ".planning/REQUIREMENTS.md",
    ".planning/ROADMAP.md",
    ".planning/STATE.md",
    ".planning/WINDOWS.md",
]

# Non-Markdown operational records that are NOT indexed in the graph (the
# Markdown extractor does not index JSON/YAML content) and must be read
# directly when needed.
SUPPLEMENTARY_RECORDS = [
    ".planning/state.json",
    ".planning/config.json",
    ".planning/estimation-calibration.json",
    ".planning/milestone.lock",
    ".gsd-ingest-manifest.yaml",
    ".planning/phases/01-world-01-design-originality-approval/checks/root-docs.sha256.json",
]

EXCLUDED = {
    ".planning/intel/**": "Generated GSD ingest derivatives/summaries (context.md, constraints.md, decisions.md, requirements.md, SYNTHESIS.md, classifications/*.json); not independent authority and can lag canonical docs. Not indexed.",
    ".planning/phases/**/.gsd-returns/**": "Temporary subagent return artifacts; not canonical records.",
    "docs/CONTEXT/**": "Retrieval-layer instructions and manifest (meta-documentation, not source evidence).",
    ".opencode/**, opencode.json, .agents/**, skills-lock.json": "Local agent runtime/integration files and caches; not project memory.",
    "graphify-out/**": "Generated graph outputs and cache (gitignored); never indexed as source.",
    "THIRD_PARTY_NOTICES/**, LICENSE": "Licensing/attribution boilerplate; not MOTIF knowledge records.",
    ".git/**, node_modules/**, dist/**, build/**, .venv/**, caches": "VCS metadata, dependencies and generated/cache outputs.",
    ".env, .env.*, *.pem, *.key, credentials and other secrets": "Secrets and credentials are never indexed.",
    "Conversation archives, exports or duplicate historical snapshots (e.g. a 371-page archive, if present locally)": "Explicitly excluded duplicate/historical bulk material; canonical records are indexed instead.",
}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def collect_corpus() -> tuple[dict[str, list[Path]], list[Path]]:
    groups: dict[str, list[Path]] = {}
    groups["root"] = [ROOT / rel for rel in ROOT_DOCS]
    groups["world-01-emergence"] = sorted((ROOT / "docs" / "world-01-emergence").glob("*.md"))
    groups["research-emergence"] = sorted((ROOT / "research" / "emergence").glob("*.md"))
    groups["gsd-core"] = [ROOT / rel for rel in GSD_CORE_DOCS]
    groups["gsd-phase-01"] = sorted(
        p for phase in sorted((ROOT / ".planning" / "phases").glob("*"))
        if phase.is_dir()
        for p in sorted(phase.glob("*.md"))
    )
    missing = [str(p.relative_to(ROOT)) for paths in groups.values() for p in paths if not p.is_file()]
    if missing:
        raise SystemExit(f"Missing canonical corpus files: {missing}")
    for key in ("root", "gsd-core"):
        groups[key] = [p for p in groups[key] if p.is_file()]
    all_paths = sorted({p.resolve() for paths in groups.values() for p in paths})
    return groups, all_paths


def main() -> int:
    groups, corpus = collect_corpus()
    rel_of = {p: p.relative_to(ROOT).as_posix() for p in corpus}

    OUT_DIR.mkdir(parents=True, exist_ok=True)

    import importlib.metadata as importlib_metadata
    import graphify

    try:
        pkg_version = importlib_metadata.version("graphifyy")
    except importlib_metadata.PackageNotFoundError:
        pkg_version = "unknown"

    print(f"[motif-context] repo: {ROOT}")
    print(f"[motif-context] python: {sys.executable}")
    print(f"[motif-context] graphify package: {pkg_version} ({Path(graphify.__file__).parent})")
    print(f"[motif-context] corpus: {len(corpus)} Markdown files")

    # Deterministic local extraction, sequential to avoid Windows spawn-pool
    # issues; cache_root=ROOT puts the content-hash cache in graphify-out/cache.
    extraction = extract(corpus, cache_root=ROOT, root=ROOT, parallel=False)
    in_tokens = int(extraction.get("input_tokens", 0) or 0)
    out_tokens = int(extraction.get("output_tokens", 0) or 0)
    if in_tokens or out_tokens:
        raise SystemExit(f"Refusing to continue: extraction reported non-zero tokens ({in_tokens}/{out_tokens})")
    failed = extraction.get("failed_sources") or []
    skipped = extraction.get("skipped_sources") or []
    print(f"[motif-context] extraction tokens: input={in_tokens} output={out_tokens}")
    print(f"[motif-context] extraction failed={len(failed)} skipped={len(skipped)}")
    if failed:
        raise SystemExit(f"Extraction failed for: {failed}")

    G = build_from_json(extraction, root=ROOT)
    ok = to_json(G, {}, str(GRAPH_PATH), force=True)
    if not ok or not GRAPH_PATH.is_file():
        raise SystemExit("Graphify to_json did not write graphify-out/graph.json")

    # Deterministic community partitioning, placeholders only (no LLM labels),
    # no HTML visualization.
    cluster = subprocess.run(
        [sys.executable, "-m", "graphify", "cluster-only", str(ROOT), "--no-label", "--no-viz"],
        cwd=str(ROOT),
        text=True,
        capture_output=True,
    )
    if cluster.stdout.strip():
        print(cluster.stdout.strip())
    if cluster.stderr.strip():
        print(cluster.stderr.strip(), file=sys.stderr)
    if cluster.returncode != 0:
        raise SystemExit(f"graphify cluster-only failed with exit code {cluster.returncode}")

    graph_data = json.loads(GRAPH_PATH.read_text(encoding="utf-8"))
    nodes = graph_data.get("nodes", [])
    links = graph_data.get("links", graph_data.get("edges", []))
    node_kinds = Counter(n.get("node_kind") for n in nodes)
    file_types = Counter(n.get("file_type") for n in nodes)
    relations = Counter(e.get("relation") for e in links)
    confidences = Counter(e.get("confidence") for e in links)
    communities = {n.get("community") for n in nodes if n.get("community") is not None}
    source_files = sorted({n.get("source_file") for n in nodes if n.get("source_file")})

    page_sources = sorted(
        {n.get("source_file") for n in nodes if n.get("node_kind") == "page" and n.get("source_file")}
    )
    expected = sorted(rel_of.values())
    missing_pages = [rel for rel in expected if rel not in page_sources]
    unexpected_sources = [rel for rel in source_files if rel not in expected and not str(rel).endswith(".md")]
    if missing_pages:
        raise SystemExit(f"Missing page nodes for corpus files: {missing_pages}")

    corpus_rows = []
    total_lines = 0
    total_bytes = 0
    for p in corpus:
        raw = p.read_bytes()
        text = raw.decode("utf-8-sig")
        lines = len(text.splitlines())
        total_lines += lines
        total_bytes += len(raw)
        corpus_rows.append({
            "path": rel_of[p],
            "category": next(k for k, paths in groups.items() if p in [x.resolve() for x in paths]),
            "lines": lines,
            "bytes": len(raw),
            "sha256": hashlib.sha256(raw).hexdigest(),
        })

    # Record supplementary non-Markdown records for direct reading/provenance.
    supp_rows = []
    for rel in SUPPLEMENTARY_RECORDS:
        p = ROOT / rel
        supp_rows.append({
            "path": rel,
            "exists": p.is_file(),
            "bytes": p.stat().st_size if p.is_file() else None,
            "sha256": sha256_file(p) if p.is_file() else None,
        })

    try:
        head = subprocess.run(
            ["git", "rev-parse", "HEAD"], cwd=str(ROOT), text=True,
            capture_output=True, check=True,
        ).stdout.strip()
    except Exception:
        head = None
    try:
        branch = subprocess.run(
            ["git", "branch", "--show-current"], cwd=str(ROOT), text=True,
            capture_output=True, check=True,
        ).stdout.strip()
    except Exception:
        branch = None

    record = {
        "schema": "motif-context-corpus-v1",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "tool": {
            "graphify_version": pkg_version,
            "graphify_package": str(Path(graphify.__file__).parent),
            "python_executable": sys.executable,
            "extractor": "graphify.extract.extract -> build_from_json -> to_json; graphify cluster-only --no-label --no-viz",
            "parallel": False,
            "llm_used": False,
        },
        "git": {"head": head, "branch": branch},
        "corpus_totals": {
            "files": len(corpus_rows),
            "lines": total_lines,
            "bytes": total_bytes,
            "categories": {k: len(v) for k, v in groups.items()},
        },
        "corpus": corpus_rows,
        "extraction": {
            "input_tokens": in_tokens,
            "output_tokens": out_tokens,
            "extracted_sources": extraction.get("extracted_sources"),
            "failed_sources": failed,
            "skipped_sources": skipped,
        },
        "graph": {
            "path": "graphify-out/graph.json",
            "sha256": sha256_file(GRAPH_PATH),
            "bytes": GRAPH_PATH.stat().st_size,
            "nodes": len(nodes),
            "links": len(links),
            "node_kinds": dict(node_kinds),
            "file_types": dict(file_types),
            "relations": dict(relations),
            "confidences": dict(confidences),
            "source_files": len(source_files),
            "page_nodes": len(page_sources),
            "communities": len(communities),
        },
        "non_markdown_operational_records": supp_rows,
        "excluded": EXCLUDED,
    }
    CORPUS_RECORD_PATH.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print("[motif-context] corpus summary:", json.dumps(record["corpus_totals"], ensure_ascii=True))
    print("[motif-context] graph summary:", json.dumps(record["graph"], ensure_ascii=True))
    print(f"[motif-context] wrote {GRAPH_PATH.relative_to(ROOT)} and {CORPUS_RECORD_PATH.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
