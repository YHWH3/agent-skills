# Agent skills

## unslop-design

A research-led design process for AI agents: study premium references, find what they have in common, match it to your real content, build with design and anti-slop writing rules combined, then critique and verify. Use it for any website, landing page, app screen or UI that should not look AI-made.

It only runs when you call it by name: `/unslop-design` in Claude Code, `$unslop-design` in Codex. Agents won't start it on their own.

### Install in Claude Code

One step (Claude Code 2.1.275 or later):

```
/plugin install unslop-design --marketplace YHWH3/agent-skills
```

Or in two steps:

```
/plugin marketplace add YHWH3/agent-skills
/plugin install unslop-design@yhwh3-skills
```

Updates come with `/plugin marketplace update yhwh3-skills`.

### Install in Codex

```bash
codex plugin marketplace add YHWH3/agent-skills
codex plugin add unslop-design@yhwh3-skills
```

Restart Codex, then type `$unslop-design` (or pick it from `/skills`). Updates come with `codex plugin marketplace upgrade`.

### Install in Antigravity

For all projects (Antigravity app, CLI and IDE):

```bash
git clone --depth 1 https://github.com/YHWH3/agent-skills.git /tmp/agent-skills && mkdir -p ~/.gemini/config/skills && cp -R /tmp/agent-skills/plugins/unslop-design/skills/unslop-design ~/.gemini/config/skills/ && rm -rf /tmp/agent-skills
```

For one project only, copy the same folder into that project's `.agents/skills/` instead. Then type `/unslop-design`.

### Install in other agents

The skill is a plain folder with a `SKILL.md` (the open Agent Skills format): `plugins/unslop-design/skills/unslop-design/`. Copy it into your agent's skills folder, or use the cross-agent installer, which asks which agents to install into:

```bash
npx skills add YHWH3/agent-skills --skill unslop-design -g
```

See [plugins/unslop-design/README.md](plugins/unslop-design/README.md) for what it does.
