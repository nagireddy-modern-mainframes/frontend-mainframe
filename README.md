# IBM i reverse engineering agent (demo)

All sample code here is synthetic.

Demo: https://nagireddy-modern-mainframes.github.io/migration-demo/

    python agent.py legacy
    python -m unittest discover -s tests -t .

For AI explanations: `pip install anthropic`, set `ANTHROPIC_API_KEY`, then `python agent.py legacy --ai`.
`CLAUDE_MODEL` selects the model. `--ai` sends source code to the API, so use it only with approval.

## Limits
- Parses free-format RPG and simple CL. Fixed-format RPG, DDS field analysis and runtime analysis are not covered.
- The Python rewrite was written by hand. Tests compare it with expectations read from the source, not with a run on IBM i.
