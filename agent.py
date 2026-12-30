"""Reverse engineering agent for IBM i source (RPGLE, CL, DDS).

python agent.py legacy            static analysis only, nothing leaves your machine
python agent.py legacy --ai       also asks Claude to explain each program
"""
import argparse
import hashlib
import os
import pathlib
import re

TYPES = {".rpgle": "RPG program", ".clle": "CL program", ".pf": "Physical file", ".lf": "Logical file"}
CALL = re.compile(r"CALL\s+PGM\(([\w/]+)\)|\bcall[bp]?\s+'(\w+)'", re.I)
FILE = re.compile(r"^\s*dcl-f\s+(\w+)(.*);", re.I)
RULE = re.compile(r"^\s*(if|elseif|else|when|other)\b(.*?);", re.I)
STATUS = re.compile(r"^\s*pStatus\s*=\s*'([^']+)'\s*;", re.I)
END = re.compile(r"^\s*(endif|endsl)\b", re.I)
NEST = re.compile(r"^\s*(if|select)\b", re.I)
OVR = re.compile(r"\bOVRDBF\b.*?\bFILE\(\s*([\w/]+)\s*\).*?\bTOFILE\(\s*([\w/]+)\s*\)", re.I)


def read(folder):
    return {p.stem.upper(): p for p in sorted(pathlib.Path(folder).iterdir()) if p.suffix.lower() in TYPES}


def analyse(sources):
    edges, rules, overrides = [], [], []
    for name, path in sources.items():
        current, depth, nested = None, 0, False
        for no, line in enumerate(path.read_text().splitlines(), 1):
            if line.lstrip().startswith(("//", "/*")):
                continue
            if m := CALL.search(line):
                edges.append((name, (m[1] or m[2]).split("/")[-1].upper(), "calls"))
            if m := FILE.match(line):
                mode = "writes" if "*output" in m[2].lower() else "updates" if "*update" in m[2].lower() else "reads"
                edges.append((name, m[1].upper(), mode))
            if path.suffix.lower() == ".rpgle" and (m := RULE.match(line)):
                rules.append([name, no, f"{m[1]} {m[2].strip()}".strip(), ""])
                current = rules[-1]
            if path.suffix.lower() == ".rpgle":
                if NEST.match(line):
                    depth += 1
                    nested = nested or depth > 1
                elif END.match(line):
                    depth -= 1
                    current = None
                    nested = nested and depth > 0
                elif (m := STATUS.match(line)) and current and not nested:
                    current[3] = m[1]
            if m := OVR.search(line):
                overrides.append((name, m[1].upper(), m[2].upper()))
    for name, path in sources.items():
        if path.suffix.lower() == ".clle":
            for m in re.finditer(r"OVRDBF\s+FILE\((\w+)\)\s+TOFILE\(([\w/]+)\)", path.read_text(), re.I):
                overrides.append((name, m[1].upper(), m[2].upper()))
    return edges, rules, list(dict.fromkeys(overrides))


def context(name, sources, edges):
    """Send only the program and what it directly uses, to save tokens."""
    wanted = [name] + [t for s, t, _ in edges if s == name and t in sources]
    return "\n\n".join(f"=== {sources[n].name}\n{sources[n].read_text()}" for n in wanted)


def explain(name, text, out):
    model = os.getenv("CLAUDE_MODEL", "claude-sonnet-5-6")
    cache = out / "cache" / (hashlib.sha256((model + text).encode()).hexdigest()[:16] + ".md")
    if not cache.exists():
        import anthropic
        reply = anthropic.Anthropic().messages.create(
            model=model,
            max_tokens=4000,
            messages=[{"role": "user", "content":
                       f"Explain IBM i program {name}: purpose, inputs, outputs, business rules with "
                       "line references, and anything uncertain. Use only this source.\n\n" + text}],
        )
        cache.parent.mkdir(parents=True, exist_ok=True)
        cache.write_text("".join(b.text for b in reply.content if b.type == "text"))
    return cache.read_text()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("source")
    ap.add_argument("--out", default="report")
    ap.add_argument("--ai", action="store_true")
    args = ap.parse_args()
    sources = read(args.source)
    if not sources:
        raise SystemExit("No .rpgle, .clle, .pf or .lf files found")
    edges, rules, overrides = analyse(sources)
    out = pathlib.Path(args.out)
    out.mkdir(exist_ok=True)
    md = ["# Reverse engineering report", "", "## Inventory", "", "| Object | Type |", "|---|---|"]
    md += [f"| {n} | {TYPES[p.suffix.lower()]} |" for n, p in sources.items()]
    md += ["", "## Dependencies", "", "```mermaid", "graph LR"]
    md += [f"  {s} -->|{kind}| {t}" for s, t, kind in edges]
    md += ["```", "", "## Rule candidates (confirm with an expert)", "", "| Program | Line | Condition | pStatus |", "|---|---|---|---|"]
    md += [f"| {n} | {no} | `{c}` | {st} |" for n, no, c, st in rules]
    md += ["", "## CL file overrides", "", "| Program | File | To file |", "|---|---|---|"]
    md += [f"| {n} | {f} | {t} |" for n, f, t in overrides]
    if args.ai:
        for n, p in sources.items():
            if p.suffix.lower() in (".rpgle", ".clle"):
                md += ["", f"## AI explanation: {n} (unverified)", "", explain(n, context(n, sources, edges), out)]
    (out / "REPORT.md").write_text("\n".join(md) + "\n")
    print(f"Wrote {out / 'REPORT.md'}: {len(sources)} objects, {len(edges)} links, {len(rules)} rule lines")


if __name__ == "__main__":
    main()
