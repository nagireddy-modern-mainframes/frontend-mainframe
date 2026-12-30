"""Small AST for the if/elseif/else subset of free-format RPG."""
import re

WORD = re.compile(r"^\s*(if|elseif|else|endif)\b\s*(.*?);", re.I)


def parse(text):
    root = []
    stack = [root]          # statement lists being filled
    blocks = []             # open if-nodes
    for no, line in enumerate(text.splitlines(), 1):
        code = line.strip()
        if not code or code.startswith("//"):
            continue
        m = WORD.match(line)
        word = m[1].lower() if m else None
        if word == "if":
            node = {"branches": [{"when": m[2], "line": no, "body": []}]}
            stack[-1].append(node)
            blocks.append(node)
            stack.append(node["branches"][0]["body"])
        elif word in ("elseif", "else"):
            branch = {"when": m[2] or "else", "line": no, "body": []}
            blocks[-1]["branches"].append(branch)
            stack[-1] = branch["body"]
        elif word == "endif":
            blocks.pop()
            stack.pop()
        else:
            stack[-1].append(code)
    return root


def paths(nodes, taken=()):
    """Every execution path as (conditions, statements)."""
    results = [(list(taken), [])]
    for node in nodes:
        if isinstance(node, str):
            results = [(c, s + [node]) for c, s in results]
            continue
        branches = list(node["branches"])
        if branches[-1]["when"] != "else":
            branches.append({"when": "else", "line": 0, "body": []})
        expanded = []
        for conds, stmts in results:
            earlier = []
            for b in branches:
                here = [f"not ({e})" for e in earlier]
                if b["when"] != "else":
                    here.append(b["when"])
                    earlier.append(b["when"])
                expanded += [(c, stmts + s) for c, s in paths(b["body"], conds + here)]
        results = expanded
    return results
