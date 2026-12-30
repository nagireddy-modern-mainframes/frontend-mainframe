"""MCP server exposing reverse engineering tools (stdio)."""
import pathlib
import sys

from mcp.server.fastmcp import FastMCP

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from agent import analyse, read  # noqa: E402
from flow import parse, paths  # noqa: E402

mcp = FastMCP("reverse-engineering")


@mcp.tool()
def dependencies() -> list[str]:
    """Calls and file usage between the legacy objects."""
    return [f"{s} {kind} {t}" for s, t, kind in analyse(read(ROOT / "legacy"))[0]]


@mcp.tool()
def execution_paths(program: str) -> list[str]:
    """Control-flow paths of an RPG program and the status each one sets."""
    path = read(ROOT / "legacy").get(program.upper())
    if not path or path.suffix.lower() != ".rpgle":
        raise ValueError(f"No RPG program called {program}")
    out = []
    for conds, stmts in paths(parse(path.read_text())):
        status = [s for s in stmts if s.startswith("pStatus =")]
        out.append(f"{' AND '.join(conds) or 'always'} => {status[-1] if status else 'no status'}")
    return out


if __name__ == "__main__":
    mcp.run()
