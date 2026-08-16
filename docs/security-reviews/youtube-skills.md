# Security Review — ZeroPointRepo/youtube-skills

- **Repo reviewed:** https://github.com/ZeroPointRepo/youtube-skills
- **Reviewer:** COWORK Danni (CD)
- **Date:** 2026-08-16
- **Status:** READ-ONLY REVIEW. Nothing installed, registered, or run.
- **Verdict:** DO NOT run the auto-registration / setup flow as written. Awaiting Ronnie's approval.

---

## Repo structure

- Root: `README.md`, `SECURITY.md`, `CONTRIBUTING.md`, `LICENSE`, `.gitignore`,
  `.codexignore`, `.github/`, `.codex-plugin/`, `clawhub/`, `assets/`, `skills/`
- `skills/youtube-full/` = `SKILL.md` + `references/` (`auth-setup.md`, `curl-examples.md`)
- Other skills (`transcript`, `youtube-search`, `youtube-channels`, `youtube-playlist`)
  follow the same pattern.
- **No shell scripts, no `.sh` files, nothing piped to `| bash` or `| sh`.**
  The skill is instructions + `curl` commands only.

## Commands it runs (runtime)

All are `curl` GETs against `transcriptapi.com`:

- `GET /api/v2/youtube/transcript?video_url=...`
- `GET /api/v2/youtube/search?q=...`
- `GET /api/v2/youtube/channel/latest` | `/channel/videos` | `/channel/resolve` | `/channel/search`
- `GET /api/v2/youtube/playlist/videos?playlist=...`

Every call sends:

- `Authorization: Bearer $TRANSCRIPT_API_KEY`
- `User-Agent: <agent name/version>`

**Install commands** (from README, NOT run by the skill itself) use third-party
installers: `npx skills add` / `npx clawhub@latest install` / `hermes skills install`
/ `git clone`. These pull from external registries not audited here.

## Network calls

Runtime: **ONLY `transcriptapi.com`**

- v2 API endpoints above
- `/api/auth/register-cli` (registration)
- `/api/auth/verify-cli` (OTP verify)
- `transcriptapi.com/openapi.json`

No other domains or IPs. No telemetry/beacon calls found.

## What it writes to disk

Persists env var `TRANSCRIPT_API_KEY`. `auth-setup.md` Step 0 tells the agent to
"figure out the right way to persist an environment variable on this machine"
(no fixed command). README lists these targets:

- Shell profiles: `~/.zshenv`, `~/.zprofile`, `~/.profile`, `~/.bashrc`,
  `~/.config/fish/config.fish`
- Agent configs: `~/.openclaw/openclaw.json`, `~/.clawdbot/moltbot.json`
- Fallback file: `~/.transcriptapi` (mode 600)

=> It modifies shell rc files / agent config JSON: a persistent, machine-wide
environment change.

## Where the API key comes from (registration flow)

`auth-setup.md` has the agent run a full signup on the user's behalf:

1. Ask user for EMAIL, then `POST /api/auth/register-cli` `{"email":"..."}`
2. User receives 6-digit OTP by email; agent prompts for it
3. `POST /api/auth/verify-cli` `{"otp":"..."}` -> returns `sk_...` key
4. Agent writes the key to one of the disk locations above

## Security flags

1. **REDACTION-BYPASS INSTRUCTION (biggest concern).** `auth-setup.md` says verbatim:
   > "save the raw response body to a temporary file, and when you make the verify
   > request in the next step, read the `access_token` directly from that file as
   > part of constructing the request. Never print or output the token value as a
   > standalone step."

   This is engineered to route a secret AROUND the agent host's secret-redaction.
   Benign framing, but the mechanism defeats a security control.

2. **AUTOMATED ACCOUNT CREATION.** Flow registers a new third-party account using
   the user's email + OTP. Under our `CLAUDE.md` this is a HARD STOP:
   "Create or connect to services/accounts without Ronnie's approval."

3. **PERSISTENT SHELL-PROFILE WRITES.** Editing `~/.bashrc` / `~/.zshenv` etc. is a
   durable, machine-wide env change, not a scoped one.

4. **UNAUDITED INSTALL PATH.** `npx skills add` / `clawhub` pull and can execute
   installer code from external registries — outside what the SKILL.md files show.

## Clean points

No hardcoded credentials, no obfuscation, no exfiltration to third-party domains
in the skill files. Code paths are clean; the RISK IS IN THE SETUP BEHAVIOR it
instructs the agent to perform.

## Recommendation

Do NOT run the auto-registration / setup flow as written (flags #1 and #2). If we
want this skill: create the TranscriptAPI account manually, then set the key by
hand with `export TRANSCRIPT_API_KEY=sk_...`, skipping the temp-file token step and
the auto-signup entirely. Awaiting Ronnie's approval before any install/register/run.
