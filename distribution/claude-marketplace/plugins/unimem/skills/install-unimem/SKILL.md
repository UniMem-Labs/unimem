---
name: install-unimem
description: Install UniMem and set up a store for this project. Use when the user asks to install, set up or try UniMem, or to measure whether their agent's memory helps.
---

Install and check the CLI, then create a store for the function this agent performs.

```bash
python3 -m pip install "unimem-ai[serve]>=1.0,<2"
# the serve extra carries the MCP runtime — the plugin's server cannot start without it
# PyPI carries Linux and macOS wheels; on Windows run this inside WSL (native wheels pending)
unimem doctor
unimem function list          # support, sales, hr, coding, marketing, robotics, legal, finance, clinical
unimem init --function <the closest one> --dest .
```

Ask the user which function fits and how many tasks (tickets, pull requests, episodes) the agent handles per day.
Never pick a function or a volume for them. Then use the `prove-memory` skill.

Nothing is withheld from the agent until a proof is started on purpose. If `unimem doctor` reports a problem,
show it to the user as printed.
