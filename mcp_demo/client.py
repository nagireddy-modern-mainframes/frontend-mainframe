"""MCP client: starts the server, discovers its tools and calls them."""
import asyncio
import pathlib
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

SERVER = str(pathlib.Path(__file__).with_name("server.py"))


async def main():
    params = StdioServerParameters(command=sys.executable, args=[SERVER])
    async with stdio_client(params) as (r, w), ClientSession(r, w) as session:
        await session.initialize()
        print("Tools found:", [t.name for t in (await session.list_tools()).tools])
        for name, args in [("dependencies", {}), ("execution_paths", {"program": "WARRCLM"})]:
            result = await session.call_tool(name, args)
            print(f"\n== {name} ==")
            for block in result.content:
                print(block.text)


asyncio.run(main())
