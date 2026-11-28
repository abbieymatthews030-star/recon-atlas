# RECON ATLAS

Public website of OSINT, reconnaissance, and search tools. OSINT Framework-style tree, with GitHub install commands on click. Unverified and abandoned projects stay listed.

**Live:** https://abbieymatthews030-star.github.io/recon-atlas/

## Pages

| Path | What |
|---|---|
| `/` | Home |
| `/atlas.html` | Directory — click a node to copy install commands |
| `/kit.html` | Core recon install script |
| `/about.html` | Sources, badges, legal |

Share a tool: `atlas.html#tool=sherlock`  
Share a category: `atlas.html#cat=username`

## Run locally

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/

## Rebuild the catalog

```powershell
python data\build_catalog.py
```

## Legal

Authorized investigations only. This site does not ship exploits or malware. Review every repo before you run it.
