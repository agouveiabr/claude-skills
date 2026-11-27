# kit — Claude Code plugin

Skills and agents for UI and product work. Instructions are written in Portuguese (PT-BR).

| Skill | What it does |
|---|---|
| `motion` | Fluid, lightweight web animation (envelope/storytelling sites, page transitions, scroll, micro-interactions) with an FPS probe (`scripts/fps-probe.js`). |
| `deslop` | Audit and fix AI-looking screens against the project's design system. |
| `perf` | Measure-first performance work (data-oriented design). |
| `web-interface-guidelines` | Review UI code against web interface guidelines. |
| `projeto-novo` | Start a project from zero: idea, scope and rules, stack, brand and design system, screens, scaffold, plan. |

| Agent | Model | Role |
|---|---|---|
| `implementer` | Sonnet | Implements a well-scoped task from an approved plan. |
| `verifier` | Sonnet | Runs tests/lint/build and checks screens in the browser; reports pass/fail with evidence. |

## Install

Claude Code (CLI or desktop):

```bash
claude plugin marketplace add agouveiabr/claude-skills
claude plugin install kit@agouveiabr
```

Claude Code on the web: add the marketplace `agouveiabr/claude-skills` at claude.ai/customize/plugins and enable `kit`.

Skills are invoked as `/kit:motion`, `/kit:deslop`, … and also load automatically when the task matches.

## License

MIT
