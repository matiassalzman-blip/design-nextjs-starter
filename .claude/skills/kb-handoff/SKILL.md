---
name: kb-handoff
description: Draft a plain-text handoff brief for the linked Knowledge Base — captures what was built and why in this prototype, ready to paste as the first message of a Claude Code session in the KB repo. Use when the user says "documentá esto en la KB", "quiero pasar esto a la KB", "reflect this in the knowledge base", or when `pre-pr-review` surfaces it based on the personal proactivity preference.
---

This skill hands off **intent**, not documents. It does not open the KB, does not
write into it, does not choose a layer or a file path. The KB's own `CLAUDE.md` and
companion decide all of that when the brief arrives — it has more state on that repo
than this session does.

## Steps

1. **Read the link config**:
   - `.claude/kb-link.json` → `kb_repo_url`. If missing, tell the user to run
     `repo-init` first; there's nothing linked to hand off to.
   - `.claude/kb-link.local.json` → `kb_local_path`. If missing, resolve it the same
     way `repo-init`'s step 6 does (sibling check, then ask) — and offer to save it
     so the next handoff doesn't ask again.

2. **Gather the intent**. Use whatever's already in front of you first, ask only for
   what's missing. Sources, in order of preference:
   - Current conversation (what has this session been doing?).
   - `git log origin/main..HEAD --oneline` and `git diff origin/main...HEAD --stat`
     for the current branch — cheap and often enough.
   - Direct user answers.

   The brief needs, at minimum:
   - **What** was built or changed (feature, flow, screen — one or two lines).
   - **Why** it was built that way — the decisions and tradeoffs a reviewer wouldn't
     recover from the code alone (states considered/discarded, alternatives tried,
     accessibility considerations).
   - **Relevant paths** in this repo — file paths, routes.
   - **Reference link** if any — Vercel preview, PR URL.

3. **Layer signal** — a light heuristic, not a classification:
   - If the summary reads mostly as "why does this exist / who is it for / what
     problem" → likely Layer 1 (Product), owned by PM. The KB companion may pause
     for a Layer 1 final before writing Layer 2.
   - If it reads mostly as "how it looks / behaves / what states / what
     interactions" → likely Layer 2 (Design), your lane.
   - If mixed, note it. Don't reclassify — add one line to the brief so nobody's
     surprised on the KB side.

4. **Compose the brief.** Keep the language matching the user's — this team writes
   bilingual (see the Git for Designers doc); mirror what they used in this session.
   Plain text, no YAML frontmatter, no layer path guesses.

   Template:
   ```
   Contexto: <prototype-repo-name> — prototipo de UI de alta fidelidad, sin backend.
   Qué se construyó: <one-liner>
   Detalle: <2–4 bullets: states, decisions, tradeoffs, discarded options>
   Archivos/rutas relevantes: <paths>
   Link de referencia: <preview or PR URL, or "no aplica">
   Señal de capa: <"parece Layer 2" | "parece Layer 1" | "mixto — ver detalle">

   Por favor reflejá esto en la KB siguiendo tus propias reglas de capas,
   secuenciación y frontmatter. Si falta un Layer 1 final antes de que Layer 2
   pueda cerrarse, avisame primero en vez de escribir.
   ```

   `<prototype-repo-name>` comes from `basename "$(pwd)"` or the repo remote.

5. **Deliver.** Show the composed brief to the user and tell them, in one line:
   "Abrí una sesión de Claude Code en `<kb_local_path>` y pegá esto como primer
   mensaje." Don't try to open a session there yourself — the copy-paste flow is the
   supported one, and Claude Code sessions are per working directory. If the harness
   this session is running under does support opening a subsession elsewhere, offer
   it as an option, don't assume.

Skip: choosing a layer, a file path, or a filename for the KB side. Skip: any write
into the KB repo from this session — even reading `layers/**/final/*.md` from the KB
is fine (context), but writing is the KB session's job.
