window.RECON_ATLAS = {
  "generated": "2026-11-29",
  "coreKit": "# Core recon kit — Debian/Kali/Ubuntu or Windows WSL2\n# Review each repo before running. Authorized investigations only.\nsudo apt update\nsudo apt install -y git python3-pip python3-venv golang-go nmap whois dnsutils curl jq\npython3 -m pip install --user pipx\nexport PATH=\"$PATH:$HOME/.local/bin:$(go env GOPATH 2>/dev/null)/bin\"\npipx ensurepath\npipx install sherlock-project\npipx install maigret\npipx install holehe\npipx install h8mail\npipx install theHarvester\npipx install instaloader\npipx install social-analyzer\ngo install -v github.com/owasp-amass/amass/v4/...@master\ngo install -v github.com/projectdiscovery/pdtm/cmd/pdtm@latest\npdtm -ia\ngo install -v github.com/lc/gau/v2/cmd/gau@latest\ngo install -v github.com/tomnomnom/waybackurls@latest\ngo install -v github.com/tomnomnom/assetfinder@latest\ngo install -v github.com/ffuf/ffuf/v2@latest\ngit clone https://github.com/smicallef/spiderfoot.git\ngit clone https://github.com/lanmaster53/recon-ng.git\ngit clone https://github.com/six2dez/reconftw.git\necho 'export PATH=\"$PATH:$(go env GOPATH)/bin\"' >> ~/.bashrc\n\n# Windows (admin PowerShell) prereqs, then use WSL for the kit above:\nwinget install -e --id Git.Git\nwinget install -e --id Python.Python.3.12\nwinget install -e --id GoLang.Go\nwinget install -e --id Insecure.Nmap",
  "categories": [
    {
      "id": "frameworks",
      "name": "Frameworks & kits"
    },
    {
      "id": "username",
      "name": "Username search"
    },
    {
      "id": "email",
      "name": "Email OSINT"
    },
    {
      "id": "phone",
      "name": "Phone numbers"
    },
    {
      "id": "people",
      "name": "People search"
    },
    {
      "id": "social",
      "name": "Social networks (multi)"
    },
    {
      "id": "twitter",
      "name": "X / Twitter"
    },
    {
      "id": "facebook",
      "name": "Facebook"
    },
    {
      "id": "instagram",
      "name": "Instagram"
    },
    {
      "id": "tiktok",
      "name": "TikTok"
    },
    {
      "id": "linkedin",
      "name": "LinkedIn"
    },
    {
      "id": "reddit",
      "name": "Reddit"
    },
    {
      "id": "telegram",
      "name": "Telegram"
    },
    {
      "id": "discord",
      "name": "Discord"
    },
    {
      "id": "code",
      "name": "GitHub / code search"
    },
    {
      "id": "domain",
      "name": "Domain & DNS"
    },
    {
      "id": "subdomain",
      "name": "Subdomain enum"
    },
    {
      "id": "ip",
      "name": "IP & network"
    },
    {
      "id": "scan",
      "name": "Internet scan engines"
    },
    {
      "id": "certs",
      "name": "Certificates / CT"
    },
    {
      "id": "webtech",
      "name": "Web fingerprint"
    },
    {
      "id": "crawl",
      "name": "Crawlers & URLs"
    },
    {
      "id": "archive",
      "name": "Archives & history"
    },
    {
      "id": "dorks",
      "name": "Dorks & operators"
    },
    {
      "id": "search",
      "name": "Search engines"
    },
    {
      "id": "docs",
      "name": "Documents & files"
    },
    {
      "id": "image",
      "name": "Images & reverse search"
    },
    {
      "id": "video",
      "name": "Video OSINT"
    },
    {
      "id": "geo",
      "name": "GEOINT & maps"
    },
    {
      "id": "transport",
      "name": "Transport & vehicles"
    },
    {
      "id": "company",
      "name": "Companies & corporate"
    },
    {
      "id": "records",
      "name": "Public records"
    },
    {
      "id": "breach",
      "name": "Breaches & leaks"
    },
    {
      "id": "paste",
      "name": "Pastes"
    },
    {
      "id": "darkweb",
      "name": "Dark web search"
    },
    {
      "id": "threat",
      "name": "Threat intelligence"
    },
    {
      "id": "metadata",
      "name": "Metadata"
    },
    {
      "id": "wireless",
      "name": "Wireless / RF / cell"
    },
    {
      "id": "crypto",
      "name": "Crypto / blockchain"
    },
    {
      "id": "ext",
      "name": "Browser extensions"
    },
    {
      "id": "guides",
      "name": "Guides & playbooks"
    },
    {
      "id": "lists",
      "name": "Awesome lists & maps"
    },
    {
      "id": "vms",
      "name": "OSINT distros & VMs"
    }
  ],
  "tools": [
    {
      "id": "core-recon-kit",
      "name": "Core recon kit",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "One paste that installs a practical OSINT/recon starter set (pipx + Go + git clones).",
      "tags": [
        "kit",
        "install"
      ],
      "install": [
        {
          "label": "bash / WSL",
          "cmd": "# Core recon kit — Debian/Kali/Ubuntu or Windows WSL2\n# Review each repo before running. Authorized investigations only.\nsudo apt update\nsudo apt install -y git python3-pip python3-venv golang-go nmap whois dnsutils curl jq\npython3 -m pip install --user pipx\nexport PATH=\"$PATH:$HOME/.local/bin:$(go env GOPATH 2>/dev/null)/bin\"\npipx ensurepath\npipx install sherlock-project\npipx install maigret\npipx install holehe\npipx install h8mail\npipx install theHarvester\npipx install instaloader\npipx install social-analyzer\ngo install -v github.com/owasp-amass/amass/v4/...@master\ngo install -v github.com/projectdiscovery/pdtm/cmd/pdtm@latest\npdtm -ia\ngo install -v github.com/lc/gau/v2/cmd/gau@latest\ngo install -v github.com/tomnomnom/waybackurls@latest\ngo install -v github.com/tomnomnom/assetfinder@latest\ngo install -v github.com/ffuf/ffuf/v2@latest\ngit clone https://github.com/smicallef/spiderfoot.git\ngit clone https://github.com/lanmaster53/recon-ng.git\ngit clone https://github.com/six2dez/reconftw.git\necho 'export PATH=\"$PATH:$(go env GOPATH)/bin\"' >> ~/.bashrc\n\n# Windows (admin PowerShell) prereqs, then use WSL for the kit above:\nwinget install -e --id Git.Git\nwinget install -e --id Python.Python.3.12\nwinget install -e --id GoLang.Go\nwinget install -e --id Insecure.Nmap"
        }
      ],
      "usage": "bash -c \"$(cat core-kit.sh)\"",
      "note": "Does not exploit anything. Installs public recon tools only. Run in a VM or WSL."
    },
    {
      "id": "osint-framework",
      "name": "OSINT Framework",
      "cat": "frameworks",
      "type": "web",
      "status": "verified",
      "desc": "The original clickable mind-map of OSINT resources by category.",
      "url": "https://osintframework.com",
      "github": "lockfale/OSINT-Framework",
      "tags": [
        "map",
        "directory"
      ],
      "install": [
        {
          "label": "git (self-host the tree)",
          "cmd": "git clone https://github.com/lockfale/OSINT-Framework.git && cd OSINT-Framework && python3 -m http.server 8000"
        },
        {
          "label": "open",
          "cmd": "Start https://osintframework.com"
        }
      ]
    },
    {
      "id": "spiderfoot",
      "name": "SpiderFoot",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Automated OSINT engine with 200+ modules, web UI, and correlation.",
      "url": "https://github.com/smicallef/spiderfoot",
      "github": "smicallef/spiderfoot",
      "tags": [
        "python",
        "ui",
        "automate"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/smicallef/spiderfoot.git && cd spiderfoot && pip install -r requirements.txt"
        },
        {
          "label": "docker",
          "cmd": "docker run -p 5001:5001 spiderfoot/spiderfoot"
        },
        {
          "label": "pip",
          "cmd": "pip install spiderfoot"
        }
      ],
      "usage": "python3 sf.py -l 127.0.0.1:5001"
    },
    {
      "id": "recon-ng",
      "name": "Recon-ng",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Metasploit-style modular recon framework with workspaces and a marketplace.",
      "url": "https://github.com/lanmaster53/recon-ng",
      "github": "lanmaster53/recon-ng",
      "tags": [
        "python",
        "modules"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/lanmaster53/recon-ng.git && cd recon-ng && pip install -r REQUIREMENTS"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install recon-ng"
        }
      ],
      "usage": "cd recon-ng && ./recon-ng",
      "note": "Some marketplace modules need third-party API keys. Maintenance is slower than Amass."
    },
    {
      "id": "reconftw",
      "name": "reconFTW",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Opinionated recon pipeline wrapping Amass, ProjectDiscovery, nuclei, and more.",
      "url": "https://github.com/six2dez/reconftw",
      "github": "six2dez/reconftw",
      "tags": [
        "pipeline",
        "bash"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/six2dez/reconftw.git && cd reconftw && ./install.sh"
        },
        {
          "label": "docker",
          "cmd": "docker pull six2dez/reconftw:main"
        }
      ],
      "usage": "./reconftw.sh -d example.com -r",
      "note": "Active recon against a domain. Authorized targets only."
    },
    {
      "id": "bbot",
      "name": "BBOT",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Recursive OSINT/recon scanner from Black Lantern Security. Graph-based.",
      "url": "https://github.com/blacklanternsecurity/bbot",
      "github": "blacklanternsecurity/bbot",
      "tags": [
        "python",
        "graph"
      ],
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install bbot"
        },
        {
          "label": "pip",
          "cmd": "pip install bbot"
        }
      ],
      "usage": "bbot -t example.com -f subdomain-enum"
    },
    {
      "id": "sn0int",
      "name": "sn0int",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Semi-automatic OSINT framework and package manager for recon modules.",
      "url": "https://github.com/kpcyrk/sn0int",
      "github": "kpcyrk/sn0int",
      "tags": [
        "rust"
      ],
      "install": [
        {
          "label": "cargo",
          "cmd": "cargo install sn0int"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install sn0int"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/kpcyrk/sn0int.git && cd sn0int"
        }
      ],
      "usage": "sn0int run"
    },
    {
      "id": "osrframework",
      "name": "OSRFramework",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Username, domain, and phone-pattern collection of Python OSINT tools (usufy, mailfy, searchfy).",
      "url": "https://github.com/i3visio/osrframework",
      "github": "i3visio/osrframework",
      "tags": [
        "python"
      ],
      "install": [
        {
          "label": "pip",
          "cmd": "pip install osrframework"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/i3visio/osrframework.git && cd osrframework && pip install -r requirements.txt"
        }
      ],
      "usage": "usufy -n username"
    },
    {
      "id": "finalrecon",
      "name": "FinalRecon",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Web recon wrapper: WHOIS, headers, SSL, crawl, and small OSINT checks.",
      "url": "https://github.com/thewhiteh4t/FinalRecon",
      "github": "thewhiteh4t/FinalRecon",
      "tags": [
        "python",
        "web"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/thewhiteh4t/FinalRecon.git && cd FinalRecon && pip install -r requirements.txt"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install finalrecon"
        }
      ],
      "usage": "python3 finalrecon.py --url https://example.com --full"
    },
    {
      "id": "maltego",
      "name": "Maltego",
      "cat": "frameworks",
      "type": "web",
      "status": "verified",
      "desc": "Visual link-analysis desktop app. Community edition plus paid transforms.",
      "url": "https://www.maltego.com",
      "tags": [
        "graph",
        "gui"
      ],
      "note": "Installer is on maltego.com. Transforms often need API keys."
    },
    {
      "id": "osint-spy",
      "name": "OSINT-SPY",
      "cat": "frameworks",
      "type": "cli",
      "status": "unverified",
      "desc": "Python wrapper around several public OSINT APIs (domain, IP, email, bitcoin).",
      "url": "https://github.com/SharadKumar97/OSINT-SPY",
      "github": "SharadKumar97/OSINT-SPY",
      "tags": [
        "python",
        "api"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/SharadKumar97/OSINT-SPY.git && cd OSINT-SPY && pip install -r requirements.txt"
        }
      ],
      "usage": "python3 osint-spy.py",
      "note": "Older project. Check whether APIs still accept the bundled clients."
    },
    {
      "id": "datasploit",
      "name": "Datasploit",
      "cat": "frameworks",
      "type": "cli",
      "status": "abandoned",
      "desc": "Once-popular automated OSINT toolkit. Largely unmaintained.",
      "url": "https://github.com/DataSploit/datasploit",
      "github": "DataSploit/datasploit",
      "tags": [
        "python"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/DataSploit/datasploit.git && cd datasploit && pip install -r requirements.txt"
        }
      ],
      "note": "Expect breakage. Prefer SpiderFoot, bbot, or reconFTW."
    },
    {
      "id": "reconspider",
      "name": "ReconSpider",
      "cat": "frameworks",
      "type": "cli",
      "status": "unverified",
      "desc": "All-in-one OSINT scanner claiming IP, domain, and dark-web checks.",
      "url": "https://github.com/bhavsec/reconspider",
      "github": "bhavsec/reconspider",
      "tags": [
        "python"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/bhavsec/reconspider.git && cd reconspider && python3 setup.py install"
        }
      ],
      "usage": "python3 reconspider.py"
    },
    {
      "id": "discover",
      "name": "Discover (leebaird)",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Custom bash recon scripts used in many pentest labs. Heavy Kali focus.",
      "url": "https://github.com/leebaird/discover",
      "github": "leebaird/discover",
      "tags": [
        "bash",
        "kali"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/leebaird/discover.git && cd discover && ./update.sh"
        }
      ],
      "usage": "sudo ./discover.sh"
    },
    {
      "id": "autorecon",
      "name": "AutoRecon",
      "cat": "frameworks",
      "type": "cli",
      "status": "verified",
      "desc": "Multi-threaded network recon orchestrator (nmap-first). More pentest than classic OSINT.",
      "url": "https://github.com/Tib3rius/AutoRecon",
      "github": "Tib3rius/AutoRecon",
      "tags": [
        "python",
        "nmap"
      ],
      "install": [
        {
          "label": "pip",
          "cmd": "pip install git+https://github.com/Tib3rius/AutoRecon.git"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/Tib3rius/AutoRecon.git && cd AutoRecon && pip install -r requirements.txt"
        }
      ],
      "usage": "autorecon example.com",
      "note": "Authorized network testing only."
    },
    {
      "id": "osint-san",
      "name": "OSINT-SAN",
      "cat": "frameworks",
      "type": "cli",
      "status": "unverified",
      "desc": "Russian-language OSINT helper collection (people, nick, phone, auto).",
      "url": "https://github.com/Hackplayers/OSINT-SAN",
      "github": "Hackplayers/OSINT-SAN",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/Hackplayers/OSINT-SAN.git && cd OSINT-SAN"
        }
      ],
      "note": "Repo path and forks vary. Confirm the live fork before clone."
    },
    {
      "id": "hackingtool",
      "name": "hackingtool (Z4nzu)",
      "cat": "frameworks",
      "type": "cli",
      "status": "unverified",
      "desc": "Huge menu installer of offensive and recon tools. Quality varies per item.",
      "url": "https://github.com/Z4nzu/hackingtool",
      "github": "Z4nzu/hackingtool",
      "tags": [
        "installer"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/Z4nzu/hackingtool.git && cd hackingtool && sudo bash install.sh"
        }
      ],
      "note": "Kitchen-sink installer. Review each tool. Many entries are unverified."
    },
    {
      "id": "awesome-osint-arsenal",
      "name": "Awesome OSINT Arsenal",
      "cat": "frameworks",
      "type": "cli",
      "status": "unverified",
      "desc": "753-tool catalog with stack installers (osint.sh, redteam.sh, termux.sh).",
      "url": "https://github.com/rawfilejson/awesome-osint-arsenal",
      "github": "rawfilejson/awesome-osint-arsenal",
      "tags": [
        "installer",
        "list"
      ],
      "install": [
        {
          "label": "full",
          "cmd": "git clone https://github.com/rawfilejson/awesome-osint-arsenal.git && cd awesome-osint-arsenal && sudo bash install.sh"
        },
        {
          "label": "osint only",
          "cmd": "git clone https://github.com/rawfilejson/awesome-osint-arsenal.git && cd awesome-osint-arsenal && sudo bash osint.sh"
        }
      ],
      "note": "Community megapack. Scripts install far more than OSINT. Read them first."
    },
    {
      "id": "prism-osint",
      "name": "PRISM OSINT",
      "cat": "frameworks",
      "type": "cli",
      "status": "unverified",
      "desc": "Self-hosted web dashboard wrapping public OSINT modules.",
      "url": "https://github.com/trulysoulless/prism",
      "github": "trulysoulless/prism",
      "tags": [
        "ui"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/trulysoulless/prism.git && cd prism"
        }
      ],
      "note": "Newer project. Confirm the current GitHub owner/name before cloning."
    },
    {
      "id": "sherlock",
      "name": "Sherlock",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "Check a username across 400+ sites. The default first sweep.",
      "url": "https://github.com/sherlock-project/sherlock",
      "github": "sherlock-project/sherlock",
      "tags": [
        "python"
      ],
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install sherlock-project"
        },
        {
          "label": "pip",
          "cmd": "pip install sherlock-project"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/sherlock-project/sherlock.git && cd sherlock && pip install -r requirements.txt"
        },
        {
          "label": "docker",
          "cmd": "docker pull sherlock/sherlock && docker run --rm sherlock/sherlock user"
        }
      ],
      "usage": "sherlock username --timeout 10"
    },
    {
      "id": "maigret",
      "name": "Maigret",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "Deeper Sherlock-style hunt across 3000+ sites, with profile parsing and reports.",
      "url": "https://github.com/soxoj/maigret",
      "github": "soxoj/maigret",
      "tags": [
        "python"
      ],
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install maigret"
        },
        {
          "label": "pip",
          "cmd": "pip install maigret"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/soxoj/maigret.git && cd maigret && pip install -r requirements.txt"
        }
      ],
      "usage": "maigret username --timeout 10"
    },
    {
      "id": "blackbird",
      "name": "Blackbird",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "Fast username and email account search across social networks.",
      "url": "https://github.com/p1ngul1n0/blackbird",
      "github": "p1ngul1n0/blackbird",
      "tags": [
        "python"
      ],
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/p1ngul1n0/blackbird.git && cd blackbird && pip install -r requirements.txt"
        },
        {
          "label": "pip",
          "cmd": "pip install blackbird-osint"
        }
      ],
      "usage": "python blackbird.py -u username"
    },
    {
      "id": "whatsmyname",
      "name": "WhatsMyName",
      "cat": "username",
      "type": "web",
      "status": "verified",
      "desc": "Web UI plus JSON check files for username enumeration across hundreds of sites.",
      "url": "https://whatsmyname.app",
      "github": "WebBreacher/WhatsMyName",
      "tags": [
        "web",
        "json"
      ],
      "install": [
        {
          "label": "git (check files)",
          "cmd": "git clone https://github.com/WebBreacher/WhatsMyName.git && cd WhatsMyName"
        }
      ]
    },
    {
      "id": "nexfil",
      "name": "NExfil",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "Find profiles by username across many platforms. Python.",
      "url": "https://github.com/thewhiteh4t/nexfil",
      "github": "thewhiteh4t/nexfil",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install nexfil"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/thewhiteh4t/nexfil.git && cd nexfil && pip install -r requirements.txt"
        }
      ],
      "usage": "nexfil -u username"
    },
    {
      "id": "social-analyzer",
      "name": "social-analyzer",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "API and CLI that analyzes a username across websites and returns metadata.",
      "url": "https://github.com/qeeqbox/social-analyzer",
      "github": "qeeqbox/social-analyzer",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install social-analyzer"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/qeeqbox/social-analyzer.git && cd social-analyzer && pip install ."
        }
      ],
      "usage": "social-analyzer --username username --metadata"
    },
    {
      "id": "socialscan",
      "name": "socialscan",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "Check email and username availability on several platforms without notifying them.",
      "url": "https://github.com/iojw/socialscan",
      "github": "iojw/socialscan",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install socialscan"
        }
      ],
      "usage": "socialscan user@email.com username"
    },
    {
      "id": "snoop",
      "name": "Snoop",
      "cat": "username",
      "type": "cli",
      "status": "unverified",
      "desc": "Username search with a strong CIS/RU site list. Terminal UI.",
      "url": "https://github.com/snooppr/snoop",
      "github": "snooppr/snoop",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/snooppr/snoop.git && cd snoop && pip install -r requirements.txt"
        },
        {
          "label": "pip",
          "cmd": "pip install snoop"
        }
      ],
      "usage": "python snoop.py username"
    },
    {
      "id": "userrecon",
      "name": "UserRecon",
      "cat": "username",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old bash username checker. Many clones, lots of dead endpoints.",
      "url": "https://github.com/wishihab/userrecon",
      "github": "wishihab/userrecon",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/wishihab/userrecon.git && cd userrecon"
        }
      ],
      "usage": "bash userrecon.sh",
      "note": "Unmaintained. Prefer Sherlock or Maigret."
    },
    {
      "id": "namechk",
      "name": "Namechk",
      "cat": "username",
      "type": "web",
      "status": "verified",
      "desc": "Web username and domain availability checker.",
      "url": "https://namechk.com"
    },
    {
      "id": "knowem",
      "name": "KnowEm",
      "cat": "username",
      "type": "web",
      "status": "verified",
      "desc": "Brand/username presence across social networks.",
      "url": "https://knowem.com"
    },
    {
      "id": "instantusername",
      "name": "Instant Username Search",
      "cat": "username",
      "type": "web",
      "status": "verified",
      "desc": "Fast browser username check.",
      "url": "https://instantusername.com"
    },
    {
      "id": "usersearch",
      "name": "UserSearch",
      "cat": "username",
      "type": "web",
      "status": "unverified",
      "desc": "Professional username, email and phone research across public and premium data in one platform.",
      "url": "https://usersearch.com/",
      "note": "Some username searches need no account. Full access requires an approved professional account (18+); premium data is paid. Quality and index freshness vary."
    },
    {
      "id": "idcrawl",
      "name": "IDCrawl",
      "cat": "username",
      "type": "web",
      "status": "verified",
      "desc": "Username, email, and phone people-search frontend.",
      "url": "https://www.idcrawl.com"
    },
    {
      "id": "socid-extractor",
      "name": "socid-extractor",
      "cat": "username",
      "type": "cli",
      "status": "verified",
      "desc": "Extract profile identifiers from social URLs (VK, Instagram, Telegram, etc.).",
      "url": "https://github.com/soxoj/socid-extractor",
      "github": "soxoj/socid-extractor",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install socid-extractor"
        }
      ],
      "usage": "socid_extractor --url https://example.com/user/x"
    },
    {
      "id": "aliased",
      "name": "Aliased",
      "cat": "username",
      "type": "cli",
      "status": "unverified",
      "desc": "Small username permutation / alias hunter.",
      "url": "https://github.com/DedSecInside/Aliased",
      "github": "DedSecInside/Aliased",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/DedSecInside/Aliased.git && cd Aliased"
        }
      ]
    },
    {
      "id": "handlefinder",
      "name": "HandleFinder",
      "cat": "username",
      "type": "web",
      "status": "unverified",
      "desc": "Web username search. Confirm current domain; clones exist.",
      "url": "https://handlefinder.com"
    },
    {
      "id": "sherlock-unofficial",
      "name": "Sherlock forks / copies",
      "cat": "username",
      "type": "cli",
      "status": "unverified",
      "desc": "Dozens of unofficial Sherlock clones on GitHub. Some add sites, many are stale.",
      "url": "https://github.com/search?q=sherlock+username",
      "note": "Use the official sherlock-project/sherlock unless you have a reason not to."
    },
    {
      "id": "holehe",
      "name": "holehe",
      "cat": "email",
      "type": "cli",
      "status": "verified",
      "desc": "Check if an email is registered on 120+ sites (account-existence OSINT).",
      "url": "https://github.com/megadose/holehe",
      "github": "megadose/holehe",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install holehe"
        },
        {
          "label": "pip",
          "cmd": "pip install holehe"
        }
      ],
      "usage": "holehe user@email.com"
    },
    {
      "id": "h8mail",
      "name": "h8mail",
      "cat": "email",
      "type": "cli",
      "status": "verified",
      "desc": "Email OSINT and breach-query CLI. Local files plus optional paid APIs.",
      "url": "https://github.com/khast3x/h8mail",
      "github": "khast3x/h8mail",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install h8mail"
        },
        {
          "label": "pip",
          "cmd": "pip install h8mail"
        }
      ],
      "usage": "h8mail -t user@email.com"
    },
    {
      "id": "theharvester",
      "name": "theHarvester",
      "cat": "email",
      "type": "cli",
      "status": "verified",
      "desc": "Classic harvester of emails, subdomains, names, and hosts from public sources.",
      "url": "https://github.com/laramies/theHarvester",
      "github": "laramies/theHarvester",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install theHarvester"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install theharvester"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/laramies/theHarvester.git && cd theHarvester && pip install -r requirements.txt"
        }
      ],
      "usage": "theHarvester -d example.com -b all"
    },
    {
      "id": "ghunt",
      "name": "GHunt",
      "cat": "email",
      "type": "cli",
      "status": "verified",
      "desc": "Google account OSINT (Gmail, Maps reviews, YouTube, Calendar) after a one-time cookie setup.",
      "url": "https://github.com/mxrch/GHunt",
      "github": "mxrch/GHunt",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install ghunt"
        },
        {
          "label": "pip",
          "cmd": "pip install pipx && pipx install ghunt"
        }
      ],
      "usage": "ghunt email user@gmail.com",
      "note": "Needs your own Google session cookies. Do not use stolen cookies."
    },
    {
      "id": "mosint",
      "name": "Mosint",
      "cat": "email",
      "type": "cli",
      "status": "verified",
      "desc": "Go email OSINT: breach, social, DNS, and related accounts.",
      "url": "https://github.com/alpkeskin/mosint",
      "github": "alpkeskin/mosint",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/alpkeskin/mosint/v3/cmd/mosint@latest"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/alpkeskin/mosint.git && cd mosint"
        }
      ],
      "usage": "mosint user@email.com"
    },
    {
      "id": "infoga",
      "name": "Infoga",
      "cat": "email",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old email harvesting tool from search engines. Often broken.",
      "url": "https://github.com/m4ll0k/Infoga",
      "github": "m4ll0k/Infoga",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/m4ll0k/Infoga.git && cd Infoga && pip install -r requirements.txt"
        }
      ],
      "usage": "python infoga.py --info user@email.com",
      "note": "Unmaintained. Prefer theHarvester or holehe."
    },
    {
      "id": "email2phonenumber",
      "name": "email2phonenumber",
      "cat": "email",
      "type": "cli",
      "status": "abandoned",
      "desc": "Attempted email-to-phone via password-reset flows. Fragile and ToS-hostile.",
      "url": "https://github.com/martinvigo/email2phonenumber",
      "github": "martinvigo/email2phonenumber",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/martinvigo/email2phonenumber.git && cd email2phonenumber && pip install -r requirements.txt"
        }
      ],
      "note": "Unverified against current sites. Easy to lock accounts. Avoid on live identities you do not own."
    },
    {
      "id": "hunter-io",
      "name": "Hunter.io",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "Domain email pattern search and finder. Free tier + API.",
      "url": "https://hunter.io"
    },
    {
      "id": "epieos",
      "name": "Epieos",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "Email and phone OSINT dashboard (Google, image, docs, calendar signals).",
      "url": "https://epieos.com"
    },
    {
      "id": "emailrep",
      "name": "EmailRep",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "Email reputation API and lookup.",
      "url": "https://emailrep.io"
    },
    {
      "id": "skymem",
      "name": "Skymem",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "Indexed emails harvested from public documents and pages.",
      "url": "https://www.skymem.info"
    },
    {
      "id": "phonebook-cz",
      "name": "Phonebook.cz (IntelX)",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "IntelX public search of emails, domains, and URLs.",
      "url": "https://phonebook.cz"
    },
    {
      "id": "email-format",
      "name": "Email Format",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "Corporate email pattern guesser by domain.",
      "url": "https://www.email-format.com"
    },
    {
      "id": "mxtoolbox",
      "name": "MXToolbox",
      "cat": "email",
      "type": "web",
      "status": "verified",
      "desc": "MX, SPF, DKIM, DMARC, blacklist, and whois lookups.",
      "url": "https://mxtoolbox.com"
    },
    {
      "id": "buster-email",
      "name": "Buster",
      "cat": "email",
      "type": "cli",
      "status": "unverified",
      "desc": "Email recon via Google, Yahoo, Bing plus optional hunter/emailrep keys.",
      "url": "https://github.com/sham00n/buster",
      "github": "sham00n/buster",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/sham00n/buster.git && cd buster && pip install -r requirements.txt"
        }
      ],
      "usage": "buster -e user@email.com"
    },
    {
      "id": "emdx",
      "name": "EmDoX / email OSINT scripts",
      "cat": "email",
      "type": "cli",
      "status": "unverified",
      "desc": "Assorted small GitHub email hunters. Names and quality drift.",
      "url": "https://github.com/search?q=email+osint"
    },
    {
      "id": "phoneinfoga",
      "name": "PhoneInfoga",
      "cat": "phone",
      "type": "cli",
      "status": "verified",
      "desc": "Phone number OSINT framework: scanners, Google dorks, numverify, local format.",
      "url": "https://github.com/sundowndev/phoneinfoga",
      "github": "sundowndev/phoneinfoga",
      "install": [
        {
          "label": "docker",
          "cmd": "docker run --rm -it sundowndev/phoneinfoga scan -n \"+15551234567\""
        },
        {
          "label": "go",
          "cmd": "go install github.com/sundowndev/phoneinfoga/v2/cmd/phoneinfoga@latest"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/sundowndev/phoneinfoga.git && cd phoneinfoga"
        }
      ],
      "usage": "phoneinfoga scan -n +15551234567"
    },
    {
      "id": "ignorant",
      "name": "Ignorant",
      "cat": "phone",
      "type": "cli",
      "status": "verified",
      "desc": "holehe-style check of whether a phone is registered on selected sites.",
      "url": "https://github.com/megadose/ignorant",
      "github": "megadose/ignorant",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install ignorant"
        }
      ],
      "usage": "ignorant 1 5551234567"
    },
    {
      "id": "numverify",
      "name": "Numverify",
      "cat": "phone",
      "type": "web",
      "status": "verified",
      "desc": "Carrier, line type, and country lookup API.",
      "url": "https://numverify.com"
    },
    {
      "id": "spydialer",
      "name": "SpyDialer",
      "cat": "phone",
      "type": "web",
      "status": "verified",
      "desc": "US reverse phone with Google Voice-style reverse lookup and audio.",
      "url": "https://spydialer.com"
    },
    {
      "id": "truecaller",
      "name": "Truecaller",
      "cat": "phone",
      "type": "web",
      "status": "verified",
      "desc": "Crowd-sourced caller ID. Web and app. Privacy implications.",
      "url": "https://www.truecaller.com"
    },
    {
      "id": "usphonebook",
      "name": "USPhoneBook",
      "cat": "phone",
      "type": "web",
      "status": "verified",
      "desc": "US reverse phone index.",
      "url": "https://www.usphonebook.com"
    },
    {
      "id": "freecarrier",
      "name": "FreeCarrierLookup",
      "cat": "phone",
      "type": "web",
      "status": "verified",
      "desc": "CNAM/carrier lookup.",
      "url": "https://freecarrierlookup.com"
    },
    {
      "id": "oldphonebook",
      "name": "OldPhoneBook",
      "cat": "phone",
      "type": "web",
      "status": "verified",
      "desc": "Historical US white-pages style listings.",
      "url": "https://www.oldphonebook.com"
    },
    {
      "id": "phonenumbers-lib",
      "name": "phonenumbers (libphonenumber)",
      "cat": "phone",
      "type": "cli",
      "status": "verified",
      "desc": "Google's phone parsing/validation library. Useful in scripts.",
      "url": "https://github.com/daviddrysdale/python-phonenumbers",
      "github": "daviddrysdale/python-phonenumbers",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install phonenumbers"
        }
      ],
      "usage": "python -c \"import phonenumbers; print(phonenumbers.parse('+15551234567', None))\""
    },
    {
      "id": "fastpeoplesearch",
      "name": "FastPeopleSearch",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "US people search (addresses, relatives, phones) from public records.",
      "url": "https://www.fastpeoplesearch.com"
    },
    {
      "id": "truepeoplesearch",
      "name": "TruePeopleSearch",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "US people search. Common first hop after a name.",
      "url": "https://www.truepeoplesearch.com"
    },
    {
      "id": "thatsthem",
      "name": "That's Them",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Name, email, phone, address, IP, and VIN search.",
      "url": "https://thatsthem.com"
    },
    {
      "id": "whitepages",
      "name": "Whitepages",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Classic US people and reverse-phone directory.",
      "url": "https://www.whitepages.com"
    },
    {
      "id": "familytreenow",
      "name": "FamilyTreeNow",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Free US public-records people search with household graphs.",
      "url": "https://www.familytreenow.com"
    },
    {
      "id": "webmii",
      "name": "WebMii",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "People name search aggregating public web mentions.",
      "url": "https://webmii.com"
    },
    {
      "id": "peekyou",
      "name": "PeekYou",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "People search combining web and social.",
      "url": "https://www.peekyou.com"
    },
    {
      "id": "zabasearch",
      "name": "ZabaSearch",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "US people search.",
      "url": "https://www.zabasearch.com"
    },
    {
      "id": "spokeo",
      "name": "Spokeo",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Paid people-search aggregator.",
      "url": "https://www.spokeo.com"
    },
    {
      "id": "pipl",
      "name": "Pipl",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Deep identity search (mostly paid API).",
      "url": "https://pipl.com"
    },
    {
      "id": "nuwber",
      "name": "Nuwber",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "US people search.",
      "url": "https://nuwber.com"
    },
    {
      "id": "radaris",
      "name": "Radaris",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "People search with profiles and possible relatives.",
      "url": "https://radaris.com"
    },
    {
      "id": "yasni",
      "name": "Yasni",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "People search engine (stronger on EU names).",
      "url": "https://www.yasni.com"
    },
    {
      "id": "192-com",
      "name": "192.com",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "UK people, business, and electoral-roll style lookups.",
      "url": "https://www.192.com"
    },
    {
      "id": "canada411",
      "name": "Canada411",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Canadian phone/people directory.",
      "url": "https://www.canada411.ca"
    },
    {
      "id": "pagesjaunes",
      "name": "PagesJaunes",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "French directory.",
      "url": "https://www.pagesjaunes.fr"
    },
    {
      "id": "infobel",
      "name": "Infobel",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "International directories.",
      "url": "https://www.infobel.com"
    },
    {
      "id": "opensanctions",
      "name": "OpenSanctions",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Sanctions, PEPs, and watchlists as open data.",
      "url": "https://www.opensanctions.org",
      "github": "opensanctions/opensanctions",
      "install": [
        {
          "label": "docker",
          "cmd": "docker pull ghcr.io/opensanctions/yente"
        }
      ]
    },
    {
      "id": "icij-leaks",
      "name": "ICIJ Offshore Leaks",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Search Panama/Pandora/Paradise Papers style offshore graphs.",
      "url": "https://offshoreleaks.icij.org"
    },
    {
      "id": "littlesis",
      "name": "LittleSis",
      "cat": "people",
      "type": "web",
      "status": "verified",
      "desc": "Who-knows-who database of powerful people and orgs.",
      "url": "https://littlesis.org"
    },
    {
      "id": "social-searcher",
      "name": "Social Searcher",
      "cat": "social",
      "type": "web",
      "status": "verified",
      "desc": "Free live search across several social networks.",
      "url": "https://www.social-searcher.com"
    },
    {
      "id": "intelx",
      "name": "Intelligence X",
      "cat": "social",
      "type": "web",
      "status": "verified",
      "desc": "Search engine for selectors: email, domain, URL, bitcoin, leaked files, historical copies.",
      "url": "https://intelx.io"
    },
    {
      "id": "osint-industries",
      "name": "OSINT Industries",
      "cat": "social",
      "type": "web",
      "status": "verified",
      "desc": "Paid selector search across hundreds of sites.",
      "url": "https://www.osint.industries"
    },
    {
      "id": "sowsearch",
      "name": "Sowsearch / Facebook search tools",
      "cat": "social",
      "type": "web",
      "status": "unverified",
      "desc": "Community recreations of Graph Search style queries.",
      "url": "https://sowsearch.info",
      "note": "Facebook regularly breaks these. Treat as unverified."
    },
    {
      "id": "x-search",
      "name": "X advanced search",
      "cat": "twitter",
      "type": "web",
      "status": "verified",
      "desc": "Native operators: from:, to:, since:, filter:follows, etc.",
      "url": "https://x.com/search-advanced"
    },
    {
      "id": "snscrape",
      "name": "snscrape",
      "cat": "twitter",
      "type": "cli",
      "status": "abandoned",
      "desc": "Scrape social sites without an official API. Twitter module often broken after API lock-down.",
      "url": "https://github.com/JustAnotherArchivist/snscrape",
      "github": "JustAnotherArchivist/snscrape",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install snscrape"
        },
        {
          "label": "git",
          "cmd": "pip install git+https://github.com/JustAnotherArchivist/snscrape.git"
        }
      ],
      "usage": "snscrape twitter-user handle",
      "note": "Maintenance is irregular. Test before relying on it."
    },
    {
      "id": "twint",
      "name": "Twint",
      "cat": "twitter",
      "type": "cli",
      "status": "abandoned",
      "desc": "Twitter OSINT without API keys. Effectively dead after X changes.",
      "url": "https://github.com/twintproject/twint",
      "github": "twintproject/twint",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/twintproject/twint.git && cd twint && pip install -r requirements.txt"
        }
      ],
      "note": "Abandoned. Listed because every OSINT map still names it."
    },
    {
      "id": "twint-zero",
      "name": "twint-zero",
      "cat": "twitter",
      "type": "cli",
      "status": "unverified",
      "desc": "Rewrite attempt of Twint. Status fluctuates.",
      "url": "https://github.com/thelinuxchoice/twint-zero",
      "github": "thelinuxchoice/twint-zero",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/thelinuxchoice/twint-zero.git && cd twint-zero"
        }
      ],
      "note": "Confirm the current maintained fork; original may 404."
    },
    {
      "id": "gallery-dl",
      "name": "gallery-dl",
      "cat": "twitter",
      "type": "cli",
      "status": "verified",
      "desc": "Download galleries from X, Instagram, Reddit, vsco, and 100+ sites.",
      "url": "https://github.com/mikf/gallery-dl",
      "github": "mikf/gallery-dl",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install gallery-dl"
        }
      ],
      "usage": "gallery-dl https://x.com/handle"
    },
    {
      "id": "accountanalysis",
      "name": "Account Analysis",
      "cat": "twitter",
      "type": "web",
      "status": "verified",
      "desc": "Behavioral stats for an X account (clients, timing, languages).",
      "url": "https://accountanalysis.app"
    },
    {
      "id": "socialbearing",
      "name": "Social Bearing",
      "cat": "twitter",
      "type": "web",
      "status": "unverified",
      "desc": "Historical tweet analytics UI. Availability varies with X API.",
      "url": "https://socialbearing.com"
    },
    {
      "id": "tinfoleak",
      "name": "Tinfoleak",
      "cat": "twitter",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old Twitter OSINT report generator.",
      "url": "https://github.com/vaguileradiaz/tinfoleak",
      "github": "vaguileradiaz/tinfoleak",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/vaguileradiaz/tinfoleak.git && cd tinfoleak"
        }
      ]
    },
    {
      "id": "stalkscan",
      "name": "Stalkscan",
      "cat": "facebook",
      "type": "web",
      "status": "unverified",
      "desc": "Facebook search-link generator. Breaks whenever Facebook changes search.",
      "url": "https://stalkscan.com"
    },
    {
      "id": "lookup-id",
      "name": "Lookup-ID",
      "cat": "facebook",
      "type": "web",
      "status": "verified",
      "desc": "Resolve Facebook numeric IDs from profile URLs.",
      "url": "https://lookup-id.com"
    },
    {
      "id": "sowdust-fb",
      "name": "Sowdust Facebook search",
      "cat": "facebook",
      "type": "web",
      "status": "unverified",
      "desc": "Graph-search recreation pages used by investigators.",
      "url": "https://sowdust.github.io/fb-search"
    },
    {
      "id": "facebook-scraper",
      "name": "facebook-scraper",
      "cat": "facebook",
      "type": "cli",
      "status": "abandoned",
      "desc": "Python scraper for public Facebook pages/posts. Regularly broken.",
      "url": "https://github.com/kevinzg/facebook-scraper",
      "github": "kevinzg/facebook-scraper",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install facebook-scraper"
        }
      ]
    },
    {
      "id": "instaloader",
      "name": "Instaloader",
      "cat": "instagram",
      "type": "cli",
      "status": "verified",
      "desc": "Download public Instagram posts, stories (if allowed), metadata, and hashtags.",
      "url": "https://github.com/instaloader/instaloader",
      "github": "instaloader/instaloader",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install instaloader"
        },
        {
          "label": "pip",
          "cmd": "pip install instaloader"
        }
      ],
      "usage": "instaloader profile username"
    },
    {
      "id": "toutatis",
      "name": "Toutatis",
      "cat": "instagram",
      "type": "cli",
      "status": "verified",
      "desc": "Extract Instagram account info from a session ID (email/phone if the account exposes them to you).",
      "url": "https://github.com/megadose/toutatis",
      "github": "megadose/toutatis",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install toutatis"
        }
      ],
      "usage": "toutatis -s SESSIONID -u username",
      "note": "Uses your own logged-in session. Do not use hijacked cookies."
    },
    {
      "id": "osintgram",
      "name": "Osintgram",
      "cat": "instagram",
      "type": "cli",
      "status": "unverified",
      "desc": "Interactive Instagram OSINT shell. Frequently breaks on API/login changes.",
      "url": "https://github.com/Datalux/Osintgram",
      "github": "Datalux/Osintgram",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/Datalux/Osintgram.git && cd Osintgram && pip install -r requirements.txt"
        }
      ],
      "usage": "python3 main.py username",
      "note": "Expect login challenges. Prefer Instaloader for public data."
    },
    {
      "id": "instagram-scraper",
      "name": "instagram-scraper",
      "cat": "instagram",
      "type": "cli",
      "status": "abandoned",
      "desc": "Older scraper. Largely superseded by Instaloader.",
      "url": "https://github.com/arc298/instagram-scraper",
      "github": "arc298/instagram-scraper",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install instagram-scraper"
        }
      ]
    },
    {
      "id": "picuki",
      "name": "Picuki",
      "cat": "instagram",
      "type": "web",
      "status": "unverified",
      "desc": "Web viewer for public Instagram content without an account.",
      "url": "https://www.picuki.com"
    },
    {
      "id": "imginn",
      "name": "Imginn",
      "cat": "instagram",
      "type": "web",
      "status": "unverified",
      "desc": "Anonymous Instagram web viewer. Availability fluctuates.",
      "url": "https://imginn.com"
    },
    {
      "id": "osi-ig",
      "name": "osi.ig",
      "cat": "instagram",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old Instagram info script.",
      "url": "https://github.com/th3unkn0n/osi.ig",
      "github": "th3unkn0n/osi.ig",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/th3unkn0n/osi.ig.git && cd osi.ig && pip install -r requirements.txt"
        }
      ]
    },
    {
      "id": "tiktokapi",
      "name": "TikTokApi",
      "cat": "tiktok",
      "type": "cli",
      "status": "unverified",
      "desc": "Unofficial TikTok Python API. Breaks often.",
      "url": "https://github.com/davidteather/TikTok-Api",
      "github": "davidteather/TikTok-Api",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install TikTokApi"
        }
      ],
      "usage": "python -c \"from TikTokApi import TikTokApi\""
    },
    {
      "id": "exolyt",
      "name": "Exolyt",
      "cat": "tiktok",
      "type": "web",
      "status": "verified",
      "desc": "TikTok account and video analytics.",
      "url": "https://exolyt.com"
    },
    {
      "id": "toksight",
      "name": "TokSight / TikTok web search",
      "cat": "tiktok",
      "type": "web",
      "status": "unverified",
      "desc": "Third-party TikTok search UIs. Domains change.",
      "url": "https://www.tiktok.com/search"
    },
    {
      "id": "crosslinked",
      "name": "CrossLinked",
      "cat": "linkedin",
      "type": "cli",
      "status": "verified",
      "desc": "LinkedIn enumeration via search-engine dorks. Builds name/email lists for a company.",
      "url": "https://github.com/m8sec/CrossLinked",
      "github": "m8sec/CrossLinked",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install crosslinked"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/m8sec/CrossLinked.git && cd CrossLinked && pip install -r requirements.txt"
        }
      ],
      "usage": "crosslinked -f '{first}.{last}@example.com' CompanyName"
    },
    {
      "id": "linkedint",
      "name": "LinkedInt",
      "cat": "linkedin",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old LinkedIn recon script.",
      "url": "https://github.com/vysecurity/LinkedInt",
      "github": "vysecurity/LinkedInt",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/vysecurity/LinkedInt.git && cd LinkedInt"
        }
      ]
    },
    {
      "id": "scrapedin",
      "name": "ScrapedIn",
      "cat": "linkedin",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old LinkedIn scraper. Likely dead and ToS-violating on current LinkedIn.",
      "url": "https://github.com/dchrastil/ScrapedIn",
      "github": "dchrastil/ScrapedIn",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/dchrastil/ScrapedIn.git && cd ScrapedIn"
        }
      ]
    },
    {
      "id": "theorg",
      "name": "The Org",
      "cat": "linkedin",
      "type": "web",
      "status": "verified",
      "desc": "Public org charts and employee graphs.",
      "url": "https://theorg.com"
    },
    {
      "id": "signalhire",
      "name": "SignalHire",
      "cat": "linkedin",
      "type": "web",
      "status": "verified",
      "desc": "People/contact database overlapping LinkedIn-style profiles.",
      "url": "https://www.signalhire.com"
    },
    {
      "id": "rocketreach",
      "name": "RocketReach",
      "cat": "linkedin",
      "type": "web",
      "status": "verified",
      "desc": "Work email and phone finder for professionals.",
      "url": "https://rocketreach.co"
    },
    {
      "id": "pullpush",
      "name": "PullPush / Arctic Shift",
      "cat": "reddit",
      "type": "web",
      "status": "verified",
      "desc": "Reddit historical search after Pushshift shutdown.",
      "url": "https://pullpush.io"
    },
    {
      "id": "camas",
      "name": "Camas Reddit Search",
      "cat": "reddit",
      "type": "web",
      "status": "verified",
      "desc": "Fast Reddit comment/post search UI on public datasets.",
      "url": "https://camas.github.io/reddit-search"
    },
    {
      "id": "reveddit",
      "name": "Reveddit",
      "cat": "reddit",
      "type": "web",
      "status": "verified",
      "desc": "See removed Reddit content.",
      "url": "https://www.reveddit.com"
    },
    {
      "id": "redditmetis",
      "name": "RedditMetis",
      "cat": "reddit",
      "type": "web",
      "status": "verified",
      "desc": "Per-user Reddit analytics.",
      "url": "https://redditmetis.com"
    },
    {
      "id": "redective",
      "name": "Redective",
      "cat": "reddit",
      "type": "web",
      "status": "verified",
      "desc": "Reddit user investigation helper.",
      "url": "https://www.redective.com"
    },
    {
      "id": "tgstat",
      "name": "TGStat",
      "cat": "telegram",
      "type": "web",
      "status": "verified",
      "desc": "Telegram channel analytics and search (CIS-heavy, global coverage).",
      "url": "https://tgstat.com"
    },
    {
      "id": "lyzem",
      "name": "Lyzem",
      "cat": "telegram",
      "type": "web",
      "status": "verified",
      "desc": "Telegram search engine for messages/channels.",
      "url": "https://lyzem.com"
    },
    {
      "id": "telegago",
      "name": "Telegago",
      "cat": "telegram",
      "type": "web",
      "status": "verified",
      "desc": "Google Custom Search over Telegram public content.",
      "url": "https://cse.google.com/cse?cx=006368241527607789266:xo469pxwwe4"
    },
    {
      "id": "telemetr",
      "name": "Telemetr.io",
      "cat": "telegram",
      "type": "web",
      "status": "verified",
      "desc": "Channel analytics.",
      "url": "https://telemetr.io"
    },
    {
      "id": "telegramdb",
      "name": "TelegramDB",
      "cat": "telegram",
      "type": "web",
      "status": "unverified",
      "desc": "Indexed Telegram groups/bots search. Trust the operator before querying sensitive selectors.",
      "url": "https://telegramdb.org"
    },
    {
      "id": "usdebt-telegram",
      "name": "Telegram OSINT scripts",
      "cat": "telegram",
      "type": "cli",
      "status": "unverified",
      "desc": "Various GitHub scrapers using Telethon. Quality varies; many want API credentials.",
      "url": "https://github.com/LonamiWebs/Telethon",
      "github": "LonamiWebs/Telethon",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install telethon"
        }
      ],
      "note": "Official MTProto library — not a turnkey OSINT tool. Build only what your ToS/law allow."
    },
    {
      "id": "discord-id",
      "name": "Discord ID lookup",
      "cat": "discord",
      "type": "web",
      "status": "verified",
      "desc": "Snowflake timestamp and user lookup utilities.",
      "url": "https://discord.id"
    },
    {
      "id": "disboard",
      "name": "Disboard",
      "cat": "discord",
      "type": "web",
      "status": "verified",
      "desc": "Public Discord server index.",
      "url": "https://disboard.org"
    },
    {
      "id": "discordleaks",
      "name": "DiscordLeaks",
      "cat": "discord",
      "type": "web",
      "status": "unverified",
      "desc": "Search leaked Discord messages from public leak archives. Source quality varies.",
      "url": "https://discordleaks.squareweb.app"
    },
    {
      "id": "github-search",
      "name": "GitHub code search",
      "cat": "code",
      "type": "web",
      "status": "verified",
      "desc": "Native code search across public repos.",
      "url": "https://github.com/search?type=code"
    },
    {
      "id": "grep-app",
      "name": "grep.app",
      "cat": "code",
      "type": "web",
      "status": "verified",
      "desc": "Regex search over GitHub, GitLab, and more.",
      "url": "https://grep.app"
    },
    {
      "id": "searchcode",
      "name": "searchcode",
      "cat": "code",
      "type": "web",
      "status": "verified",
      "desc": "Independent source-code search engine.",
      "url": "https://searchcode.com"
    },
    {
      "id": "sourcegraph",
      "name": "Sourcegraph",
      "cat": "code",
      "type": "web",
      "status": "verified",
      "desc": "Code intelligence and search across public and private code.",
      "url": "https://sourcegraph.com"
    },
    {
      "id": "publicwww",
      "name": "PublicWWW",
      "cat": "code",
      "type": "web",
      "status": "verified",
      "desc": "Source-code search of websites (JS keys, widgets, trackers).",
      "url": "https://publicwww.com"
    },
    {
      "id": "nerdydata",
      "name": "NerdyData",
      "cat": "code",
      "type": "web",
      "status": "verified",
      "desc": "Search HTML/JS across the web.",
      "url": "https://nerdydata.com"
    },
    {
      "id": "gitleaks",
      "name": "Gitleaks",
      "cat": "code",
      "type": "cli",
      "status": "verified",
      "desc": "Find secrets in git history and public repos.",
      "url": "https://github.com/gitleaks/gitleaks",
      "github": "gitleaks/gitleaks",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/zricethezav/gitleaks/v8@latest"
        },
        {
          "label": "docker",
          "cmd": "docker pull zricethezav/gitleaks"
        },
        {
          "label": "brew",
          "cmd": "brew install gitleaks"
        }
      ],
      "usage": "gitleaks detect -s . -v",
      "note": "Secret scanning of code you are allowed to scan."
    },
    {
      "id": "trufflehog",
      "name": "TruffleHog",
      "cat": "code",
      "type": "cli",
      "status": "verified",
      "desc": "High-signal secret discovery across git, GitHub, S3, etc.",
      "url": "https://github.com/trufflesecurity/trufflehog",
      "github": "trufflesecurity/trufflehog",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install trufflehog"
        },
        {
          "label": "docker",
          "cmd": "docker pull trufflesecurity/trufflehog:latest"
        },
        {
          "label": "go",
          "cmd": "go install github.com/trufflesecurity/trufflehog/v3@latest"
        }
      ],
      "usage": "trufflehog git https://github.com/org/repo --only-verified"
    },
    {
      "id": "gitdorker",
      "name": "GitDorker",
      "cat": "code",
      "type": "cli",
      "status": "unverified",
      "desc": "GitHub dork runner using a personal access token.",
      "url": "https://github.com/obheda12/GitDorker",
      "github": "obheda12/GitDorker",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/obheda12/GitDorker.git && cd GitDorker && pip install -r requirements.txt"
        }
      ],
      "usage": "python3 GitDorker.py -tf tokens.txt -q example.com -d Dorks/all.txt"
    },
    {
      "id": "github-dorks",
      "name": "github-dorks",
      "cat": "code",
      "type": "cli",
      "status": "unverified",
      "desc": "Collection of GitHub dorks plus a Python runner.",
      "url": "https://github.com/techgaun/github-dorks",
      "github": "techgaun/github-dorks",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/techgaun/github-dorks.git && cd github-dorks && pip install -r requirements.txt"
        }
      ]
    },
    {
      "id": "gitgraber",
      "name": "gitGraber",
      "cat": "code",
      "type": "cli",
      "status": "unverified",
      "desc": "Monitor GitHub for sensitive data matching dorks in real time.",
      "url": "https://github.com/hisxo/gitGraber",
      "github": "hisxo/gitGraber",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/hisxo/gitGraber.git && cd gitGraber && pip install -r requirements.txt"
        }
      ]
    },
    {
      "id": "shhgit",
      "name": "shhgit",
      "cat": "code",
      "type": "cli",
      "status": "abandoned",
      "desc": "Live GitHub secret finder. Project went quiet.",
      "url": "https://github.com/eth0izzle/shhgit",
      "github": "eth0izzle/shhgit",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/eth0izzle/shhgit.git && cd shhgit"
        }
      ]
    },
    {
      "id": "gitfive",
      "name": "GitFive",
      "cat": "code",
      "type": "cli",
      "status": "verified",
      "desc": "GitHub OSINT: emails, commits, overlapping accounts.",
      "url": "https://github.com/mxrch/GitFive",
      "github": "mxrch/GitFive",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install gitfive"
        }
      ],
      "usage": "gitfive user username"
    },
    {
      "id": "enumerepo",
      "name": "Enumerepo",
      "cat": "code",
      "type": "cli",
      "status": "unverified",
      "desc": "Enumerate GitHub org repos including possibly hidden ones via ID guessing.",
      "url": "https://github.com/trickest/enumerepo",
      "github": "trickest/enumerepo",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/trickest/enumerepo@latest"
        }
      ]
    },
    {
      "id": "gitrob",
      "name": "Gitrob",
      "cat": "code",
      "type": "cli",
      "status": "abandoned",
      "desc": "Classic GitHub org secret recon. Unmaintained.",
      "url": "https://github.com/michenriksen/gitrob",
      "github": "michenriksen/gitrob",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/michenriksen/gitrob@latest"
        }
      ]
    },
    {
      "id": "whois",
      "name": "whois",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Standard registration lookup.",
      "url": "https://who.is",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install whois"
        },
        {
          "label": "winget",
          "cmd": "winget install GnuWin32.WhoIs"
        }
      ],
      "usage": "whois example.com"
    },
    {
      "id": "securitytrails",
      "name": "SecurityTrails",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Historical DNS, WHOIS, and subdomain API.",
      "url": "https://securitytrails.com"
    },
    {
      "id": "viewdns",
      "name": "ViewDNS",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Reverse IP, DNS history, WHOIS, port scan wrappers.",
      "url": "https://viewdns.info"
    },
    {
      "id": "dnsdumpster",
      "name": "DNSdumpster",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Domain map from public DNS records.",
      "url": "https://dnsdumpster.com"
    },
    {
      "id": "intodns",
      "name": "intoDNS",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "DNS health and configuration report.",
      "url": "https://intodns.com"
    },
    {
      "id": "dnsrecon",
      "name": "dnsrecon",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "DNS enumeration: std, brute, zone walk, SPTRs.",
      "url": "https://github.com/darkoperator/dnsrecon",
      "github": "darkoperator/dnsrecon",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install dnsrecon"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install dnsrecon"
        }
      ],
      "usage": "dnsrecon -d example.com"
    },
    {
      "id": "dnsenum",
      "name": "dnsenum",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Perl DNS enumerator.",
      "url": "https://github.com/fwaeytens/dnsenum",
      "github": "fwaeytens/dnsenum",
      "install": [
        {
          "label": "kali",
          "cmd": "sudo apt install dnsenum"
        }
      ],
      "usage": "dnsenum example.com"
    },
    {
      "id": "fierce",
      "name": "fierce",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "DNS recon targeting overlooked subdomains.",
      "url": "https://github.com/mschwager/fierce",
      "github": "mschwager/fierce",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install fierce"
        }
      ],
      "usage": "fierce --domain example.com"
    },
    {
      "id": "dnsx",
      "name": "dnsx",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Fast DNS toolkit from ProjectDiscovery.",
      "url": "https://github.com/projectdiscovery/dnsx",
      "github": "projectdiscovery/dnsx",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/dnsx/cmd/dnsx@latest"
        },
        {
          "label": "pdtm",
          "cmd": "pdtm -i dnsx"
        }
      ],
      "usage": "echo example.com | dnsx -recon"
    },
    {
      "id": "massdns",
      "name": "massdns",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "High-performance DNS stub resolver for huge wordlists.",
      "url": "https://github.com/blechschmidt/massdns",
      "github": "blechschmidt/massdns",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/blechschmidt/massdns.git && cd massdns && make"
        }
      ],
      "usage": "./bin/massdns -r resolvers.txt -t A wordlist.txt"
    },
    {
      "id": "puredns",
      "name": "puredns",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Fast domain resolver and bruteforcer built on massdns.",
      "url": "https://github.com/d3mondev/puredns",
      "github": "d3mondev/puredns",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/d3mondev/puredns/v2@latest"
        }
      ],
      "usage": "puredns bruteforce wordlist.txt example.com"
    },
    {
      "id": "shuffledns",
      "name": "shuffledns",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Wrapper around massdns for brute and resolve.",
      "url": "https://github.com/projectdiscovery/shuffledns",
      "github": "projectdiscovery/shuffledns",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/shuffledns/cmd/shuffledns@latest"
        }
      ],
      "usage": "shuffledns -d example.com -w subdomains.txt -r resolvers.txt"
    },
    {
      "id": "altdns",
      "name": "altdns",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Permutation-based subdomain discovery.",
      "url": "https://github.com/infosec-au/altdns",
      "github": "infosec-au/altdns",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install py-altdns"
        }
      ],
      "usage": "altdns -i subs.txt -o data_output -w words.txt -r -s results.txt"
    },
    {
      "id": "dnsgen",
      "name": "dnsgen",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Generate subdomain permutations.",
      "url": "https://github.com/ProjectAnte/dnsgen",
      "github": "ProjectAnte/dnsgen",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install dnsgen"
        }
      ],
      "usage": "cat subs.txt | dnsgen -"
    },
    {
      "id": "gotator",
      "name": "gotator",
      "cat": "domain",
      "type": "cli",
      "status": "verified",
      "desc": "Fast DNS permutation generator.",
      "url": "https://github.com/Josue87/gotator",
      "github": "Josue87/gotator",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/Josue87/gotator@latest"
        }
      ]
    },
    {
      "id": "whoisxml",
      "name": "WhoisXML API",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Commercial WHOIS/DNS/reverse APIs used in many recon tools.",
      "url": "https://whoisxmlapi.com"
    },
    {
      "id": "domaintools",
      "name": "DomainTools",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "WHOIS history, reverse WHOIS, Iris Investigate.",
      "url": "https://www.domaintools.com"
    },
    {
      "id": "robtex",
      "name": "Robtex",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "IP/domain graph from public routing and DNS.",
      "url": "https://www.robtex.com"
    },
    {
      "id": "domainbigdata",
      "name": "DomainBigData",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Pivot on WHOIS emails, names, and IPs.",
      "url": "https://domainbigdata.com"
    },
    {
      "id": "whoxy",
      "name": "Whoxy",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "WHOIS API and reverse WHOIS.",
      "url": "https://www.whoxy.com"
    },
    {
      "id": "completedns",
      "name": "CompleteDNS",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Historical DNS.",
      "url": "https://completedns.com"
    },
    {
      "id": "urlscan",
      "name": "urlscan.io",
      "cat": "domain",
      "type": "web",
      "status": "verified",
      "desc": "Scan and search rendered URLs, domains, IPs, hashes.",
      "url": "https://urlscan.io"
    },
    {
      "id": "spyse",
      "name": "Spyse",
      "cat": "domain",
      "type": "web",
      "status": "abandoned",
      "desc": "Internet assets search. Service shut down; listed because old playbooks still cite it.",
      "url": "https://spyse.com",
      "note": "Dead service. Use SecurityTrails, Censys, or Netlas."
    },
    {
      "id": "amass",
      "name": "OWASP Amass",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "In-depth attack-surface mapping: passive + active DNS, CT, brute, graph.",
      "url": "https://github.com/owasp-amass/amass",
      "github": "owasp-amass/amass",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/owasp-amass/amass/v4/...@master"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install amass"
        },
        {
          "label": "docker",
          "cmd": "docker pull caffix/amass"
        }
      ],
      "usage": "amass enum -passive -d example.com"
    },
    {
      "id": "subfinder",
      "name": "subfinder",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Fast passive subdomain discovery (ProjectDiscovery).",
      "url": "https://github.com/projectdiscovery/subfinder",
      "github": "projectdiscovery/subfinder",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest"
        },
        {
          "label": "pdtm",
          "cmd": "pdtm -i subfinder"
        }
      ],
      "usage": "subfinder -d example.com -all -silent"
    },
    {
      "id": "assetfinder",
      "name": "assetfinder",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Find related domains and subdomains from passive sources.",
      "url": "https://github.com/tomnomnom/assetfinder",
      "github": "tomnomnom/assetfinder",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/tomnomnom/assetfinder@latest"
        }
      ],
      "usage": "assetfinder --subs-only example.com"
    },
    {
      "id": "findomain",
      "name": "Findomain",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Cross-platform subdomain monitor/enum.",
      "url": "https://github.com/Findomain/Findomain",
      "github": "Findomain/Findomain",
      "install": [
        {
          "label": "cargo",
          "cmd": "cargo install findomain"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/Findomain/Findomain.git && cd Findomain"
        }
      ],
      "usage": "findomain -t example.com"
    },
    {
      "id": "sublist3r",
      "name": "Sublist3r",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Classic Python subdomain enum via search engines.",
      "url": "https://github.com/aboul3la/Sublist3r",
      "github": "aboul3la/Sublist3r",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/aboul3la/Sublist3r.git && cd Sublist3r && pip install -r requirements.txt"
        },
        {
          "label": "pip",
          "cmd": "pip install sublist3r"
        }
      ],
      "usage": "python sublist3r.py -d example.com"
    },
    {
      "id": "knockpy",
      "name": "Knockpy",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Subdomain scan via wordlist plus Passive sources.",
      "url": "https://github.com/guelfoweb/knock",
      "github": "guelfoweb/knock",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install knock-subdomains"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/guelfoweb/knock.git && cd knock"
        }
      ],
      "usage": "knockpy example.com"
    },
    {
      "id": "github-subdomains",
      "name": "github-subdomains",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Find subdomains in GitHub code using a PAT.",
      "url": "https://github.com/gwen001/github-subdomains",
      "github": "gwen001/github-subdomains",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/gwen001/github-subdomains@latest"
        }
      ],
      "usage": "github-subdomains -d example.com -t GITHUB_TOKEN"
    },
    {
      "id": "crtsh-cli",
      "name": "crt.sh",
      "cat": "subdomain",
      "type": "web",
      "status": "verified",
      "desc": "Certificate Transparency search. Gold mine for subdomains.",
      "url": "https://crt.sh"
    },
    {
      "id": "oneforall",
      "name": "OneForAll",
      "cat": "subdomain",
      "type": "cli",
      "status": "unverified",
      "desc": "Chinese all-in-one subdomain collector. Powerful, heavier setup.",
      "url": "https://github.com/shmilylty/OneForAll",
      "github": "shmilylty/OneForAll",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/shmilylty/OneForAll.git && cd OneForAll && pip install -r requirements.txt"
        }
      ],
      "usage": "python3 oneforall.py --target example.com run"
    },
    {
      "id": "sudomy",
      "name": "Sudomy",
      "cat": "subdomain",
      "type": "cli",
      "status": "unverified",
      "desc": "Subdomain enum framework wrapping many tools.",
      "url": "https://github.com/screetsec/Sudomy",
      "github": "screetsec/Sudomy",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/screetsec/Sudomy.git && cd Sudomy"
        }
      ],
      "usage": "./sudomy -d example.com"
    },
    {
      "id": "lazyrecon",
      "name": "lazyrecon",
      "cat": "subdomain",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old recon wrapper script. Many dead calls.",
      "url": "https://github.com/nahamsec/lazyrecon",
      "github": "nahamsec/lazyrecon",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/nahamsec/lazyrecon.git && cd lazyrecon"
        }
      ]
    },
    {
      "id": "chaos",
      "name": "Chaos / ProjectDiscovery datasets",
      "cat": "subdomain",
      "type": "web",
      "status": "verified",
      "desc": "Public bug-bounty subdomain datasets plus chaos-client.",
      "url": "https://chaos.projectdiscovery.io",
      "github": "projectdiscovery/chaos-client",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/chaos-client/cmd/chaos@latest"
        }
      ],
      "usage": "chaos -d example.com"
    },
    {
      "id": "subdominator",
      "name": "Subdominator",
      "cat": "subdomain",
      "type": "cli",
      "status": "unverified",
      "desc": "Passive subdomain enum across many APIs.",
      "url": "https://github.com/RevoltSecurities/Subdominator",
      "github": "RevoltSecurities/Subdominator",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install subdominator"
        }
      ],
      "usage": "subdominator -d example.com"
    },
    {
      "id": "nmap",
      "name": "Nmap",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "The network mapper. Host discovery, ports, service/os fingerprint.",
      "url": "https://github.com/nmap/nmap",
      "github": "nmap/nmap",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install nmap"
        },
        {
          "label": "winget",
          "cmd": "winget install Insecure.Nmap"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/nmap/nmap.git && cd nmap"
        }
      ],
      "usage": "nmap -sV -sC example.com",
      "note": "Active scanning. Authorized targets only."
    },
    {
      "id": "masscan",
      "name": "masscan",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "Asynchronous port scanner. Internet-scale speed.",
      "url": "https://github.com/robertdavidgraham/masscan",
      "github": "robertdavidgraham/masscan",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install masscan"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/robertdavidgraham/masscan.git && cd masscan && make"
        }
      ],
      "usage": "masscan -p80,443 192.0.2.0/24 --rate 1000"
    },
    {
      "id": "rustscan",
      "name": "RustScan",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "Fast port scanner that hands results to nmap.",
      "url": "https://github.com/RustScan/RustScan",
      "github": "RustScan/RustScan",
      "install": [
        {
          "label": "cargo",
          "cmd": "cargo install rustscan"
        },
        {
          "label": "docker",
          "cmd": "docker pull rustscan/rustscan"
        }
      ],
      "usage": "rustscan -a example.com -- -sV"
    },
    {
      "id": "naabu",
      "name": "naabu",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "ProjectDiscovery port scanner.",
      "url": "https://github.com/projectdiscovery/naabu",
      "github": "projectdiscovery/naabu",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/naabu/v2/cmd/naabu@latest"
        }
      ],
      "usage": "naabu -host example.com -top-ports 1000"
    },
    {
      "id": "ipinfo",
      "name": "IPinfo",
      "cat": "ip",
      "type": "web",
      "status": "verified",
      "desc": "IP geolocation, ASN, company, privacy-detection.",
      "url": "https://ipinfo.io"
    },
    {
      "id": "bgp-he",
      "name": "Hurricane Electric BGP",
      "cat": "ip",
      "type": "web",
      "status": "verified",
      "desc": "ASN, prefixes, whois, DNS, looking glass.",
      "url": "https://bgp.he.net"
    },
    {
      "id": "bgp-tools",
      "name": "BGP.tools",
      "cat": "ip",
      "type": "web",
      "status": "verified",
      "desc": "Modern BGP toolkit.",
      "url": "https://bgp.tools"
    },
    {
      "id": "ripe-stat",
      "name": "RIPEstat",
      "cat": "ip",
      "type": "web",
      "status": "verified",
      "desc": "RIPEstat widgets: whois, geo, routing, abuse.",
      "url": "https://stat.ripe.net"
    },
    {
      "id": "greynoise",
      "name": "GreyNoise",
      "cat": "ip",
      "type": "web",
      "status": "verified",
      "desc": "Classify internet-wide scanner noise vs targeted traffic.",
      "url": "https://www.greynoise.io"
    },
    {
      "id": "abuseipdb",
      "name": "AbuseIPDB",
      "cat": "ip",
      "type": "web",
      "status": "verified",
      "desc": "Community IP abuse reports.",
      "url": "https://www.abuseipdb.com"
    },
    {
      "id": "mapcidr",
      "name": "mapcidr",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "CIDR expand/collapse utilities.",
      "url": "https://github.com/projectdiscovery/mapcidr",
      "github": "projectdiscovery/mapcidr",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/mapcidr/cmd/mapcidr@latest"
        }
      ],
      "usage": "mapcidr -cidr 192.0.2.0/24"
    },
    {
      "id": "asnmap",
      "name": "asnmap",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "ASN to CIDR mapping.",
      "url": "https://github.com/projectdiscovery/asnmap",
      "github": "projectdiscovery/asnmap",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/asnmap/cmd/asnmap@latest"
        }
      ],
      "usage": "asnmap -i example.com"
    },
    {
      "id": "cdncheck",
      "name": "cdncheck",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "Detect CDNs and wafs on IPs/hosts.",
      "url": "https://github.com/projectdiscovery/cdncheck",
      "github": "projectdiscovery/cdncheck",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/cdncheck/cmd/cdncheck@latest"
        }
      ]
    },
    {
      "id": "uncover",
      "name": "uncover",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "Query Shodan, Censys, FOFA, Quake, Hunter, ZoomEye from the CLI.",
      "url": "https://github.com/projectdiscovery/uncover",
      "github": "projectdiscovery/uncover",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/uncover/cmd/uncover@latest"
        }
      ],
      "usage": "uncover -q 'ssl:\"example.com\"' -e shodan"
    },
    {
      "id": "zmap",
      "name": "ZMap",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "Internet-wide network scanner.",
      "url": "https://github.com/zmap/zmap",
      "github": "zmap/zmap",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install zmap"
        }
      ],
      "usage": "zmap -p 443 192.0.2.0/24",
      "note": "Internet-wide scans have legal/ToS implications. Know your authorization."
    },
    {
      "id": "shodan",
      "name": "Shodan",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Search engine of internet-connected devices and banners.",
      "url": "https://www.shodan.io",
      "github": "achillean/shodan-python",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install shodan"
        },
        {
          "label": "cli login",
          "cmd": "shodan init YOUR_API_KEY"
        }
      ],
      "usage": "shodan search apache country:US"
    },
    {
      "id": "censys",
      "name": "Censys",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Internet-wide scan data, hosts, and certificates.",
      "url": "https://search.censys.io",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install censys"
        }
      ],
      "usage": "censys search 'services.service_name: HTTP'"
    },
    {
      "id": "zoomeye",
      "name": "ZoomEye",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Cyberspace search engine (Knownsec).",
      "url": "https://www.zoomeye.org"
    },
    {
      "id": "fofa",
      "name": "FOFA",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Cyberspace search (very strong on CN assets).",
      "url": "https://fofa.info"
    },
    {
      "id": "netlas",
      "name": "Netlas",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Attack-surface search: domains, responses, certs, WHOIS.",
      "url": "https://netlas.io"
    },
    {
      "id": "onyphe",
      "name": "ONYPHE",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Cyber intelligence search engine.",
      "url": "https://www.onyphe.io"
    },
    {
      "id": "fullhunt",
      "name": "FullHunt",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Attack surface search engine.",
      "url": "https://fullhunt.io"
    },
    {
      "id": "leakix",
      "name": "LeakIX",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Search for leaked/open services and public buckets.",
      "url": "https://leakix.net"
    },
    {
      "id": "hunterhow",
      "name": "Hunter.how",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Internet asset search engine.",
      "url": "https://hunter.how"
    },
    {
      "id": "criminalip",
      "name": "Criminal IP",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Threat intelligence plus asset search.",
      "url": "https://www.criminalip.io"
    },
    {
      "id": "binaryedge",
      "name": "BinaryEdge",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Internet-wide scanning platform and API.",
      "url": "https://www.binaryedge.io"
    },
    {
      "id": "quake360",
      "name": "360 Quake",
      "cat": "scan",
      "type": "web",
      "status": "verified",
      "desc": "Cyberspace mapping from 360.",
      "url": "https://quake.360.net"
    },
    {
      "id": "ivre",
      "name": "IVRE",
      "cat": "scan",
      "type": "cli",
      "status": "verified",
      "desc": "Self-hosted network recon framework (Nmap/ZMap/Masscan/Bro results).",
      "url": "https://github.com/ivre/ivre",
      "github": "ivre/ivre",
      "install": [
        {
          "label": "docker",
          "cmd": "git clone https://github.com/ivre/ivre.git && cd ivre/docker && docker compose up -d"
        },
        {
          "label": "pip",
          "cmd": "pip install ivre"
        }
      ]
    },
    {
      "id": "natlas",
      "name": "Natlas",
      "cat": "scan",
      "type": "cli",
      "status": "unverified",
      "desc": "Self-hosted Shodan-like nmap portal.",
      "url": "https://github.com/natlas/natlas",
      "github": "natlas/natlas",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/natlas/natlas.git && cd natlas"
        }
      ]
    },
    {
      "id": "crtsh",
      "name": "crt.sh",
      "cat": "certs",
      "type": "web",
      "status": "verified",
      "desc": "Public CT log search.",
      "url": "https://crt.sh"
    },
    {
      "id": "certspotter",
      "name": "CertSpotter",
      "cat": "certs",
      "type": "cli",
      "status": "verified",
      "desc": "CT monitor from SSLMate.",
      "url": "https://github.com/SSLMate/certspotter",
      "github": "SSLMate/certspotter",
      "install": [
        {
          "label": "go",
          "cmd": "go install software.sslmate.com/src/certspotter/cmd/certspotter@latest"
        }
      ]
    },
    {
      "id": "tlsx",
      "name": "tlsx",
      "cat": "certs",
      "type": "cli",
      "status": "verified",
      "desc": "TLS grabber: JA3, certs, SAN, versions.",
      "url": "https://github.com/projectdiscovery/tlsx",
      "github": "projectdiscovery/tlsx",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/projectdiscovery/tlsx/cmd/tlsx@latest"
        }
      ],
      "usage": "echo example.com | tlsx -san -cn -silent"
    },
    {
      "id": "testssl",
      "name": "testssl.sh",
      "cat": "certs",
      "type": "cli",
      "status": "verified",
      "desc": "TLS/SSL capability and cert inspection.",
      "url": "https://github.com/drwetter/testssl.sh",
      "github": "drwetter/testssl.sh",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/drwetter/testssl.sh.git && cd testssl.sh"
        }
      ],
      "usage": "./testssl.sh example.com"
    },
    {
      "id": "sslyze",
      "name": "SSLyze",
      "cat": "certs",
      "type": "cli",
      "status": "verified",
      "desc": "Fast SSL/TLS scanning library and CLI.",
      "url": "https://github.com/nabla-c0d3/sslyze",
      "github": "nabla-c0d3/sslyze",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install sslyze"
        }
      ],
      "usage": "sslyze example.com"
    },
    {
      "id": "wappalyzer",
      "name": "Wappalyzer",
      "cat": "webtech",
      "type": "web",
      "status": "verified",
      "desc": "Identify CMS, frameworks, analytics, CDNs.",
      "url": "https://www.wappalyzer.com",
      "github": "wappalyzer/wappalyzer"
    },
    {
      "id": "builtwith",
      "name": "BuiltWith",
      "cat": "webtech",
      "type": "web",
      "status": "verified",
      "desc": "Technology lookup and relationship profiles.",
      "url": "https://builtwith.com"
    },
    {
      "id": "whatweb",
      "name": "WhatWeb",
      "cat": "webtech",
      "type": "cli",
      "status": "verified",
      "desc": "Next-gen web scanner for technologies.",
      "url": "https://github.com/urbanadventurer/WhatWeb",
      "github": "urbanadventurer/WhatWeb",
      "install": [
        {
          "label": "kali",
          "cmd": "sudo apt install whatweb"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/urbanadventurer/WhatWeb.git && cd WhatWeb"
        }
      ],
      "usage": "whatweb example.com"
    },
    {
      "id": "webanalyze",
      "name": "webanalyze",
      "cat": "webtech",
      "type": "cli",
      "status": "verified",
      "desc": "Wappalyzer rules on the command line.",
      "url": "https://github.com/rverton/webanalyze",
      "github": "rverton/webanalyze",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/rverton/webanalyze/cmd/webanalyze@latest"
        }
      ],
      "usage": "webanalyze -hosts hosts.txt -crawl 1"
    },
    {
      "id": "httpx",
      "name": "httpx",
      "cat": "webtech",
      "type": "cli",
      "status": "verified",
      "desc": "HTTP probe: status, title, tech, favicon hash, CN.",
      "url": "https://github.com/projectdiscovery/httpx",
      "github": "projectdiscovery/httpx",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest"
        }
      ],
      "usage": "subfinder -d example.com -silent | httpx -title -tech-detect"
    },
    {
      "id": "wafw00f",
      "name": "wafw00f",
      "cat": "webtech",
      "type": "cli",
      "status": "verified",
      "desc": "Identify and fingerprint Web Application Firewalls.",
      "url": "https://github.com/EnableSecurity/wafw00f",
      "github": "EnableSecurity/wafw00f",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install wafw00f"
        }
      ],
      "usage": "wafw00f https://example.com"
    },
    {
      "id": "cmseek",
      "name": "CMSeeK",
      "cat": "webtech",
      "type": "cli",
      "status": "verified",
      "desc": "CMS detection and version enum.",
      "url": "https://github.com/Tuhinshubhra/CMSeeK",
      "github": "Tuhinshubhra/CMSeeK",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/Tuhinshubhra/CMSeeK.git && cd CMSeeK && pip install -r requirements.txt"
        }
      ],
      "usage": "python3 cmseek.py -u example.com"
    },
    {
      "id": "fingerprintx",
      "name": "fingerprintx",
      "cat": "webtech",
      "type": "cli",
      "status": "verified",
      "desc": "Service fingerprinting like nmap -sV, faster for recon pipelines.",
      "url": "https://github.com/praetorian-inc/fingerprintx",
      "github": "praetorian-inc/fingerprintx",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/praetorian-inc/fingerprintx/cmd/fingerprintx@latest"
        }
      ]
    },
    {
      "id": "whatwaf",
      "name": "WhatWaf",
      "cat": "webtech",
      "type": "cli",
      "status": "unverified",
      "desc": "WAF detection and bypass research tool. Easy to misuse.",
      "url": "https://github.com/Ekultek/WhatWaf",
      "github": "Ekultek/WhatWaf",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/Ekultek/WhatWaf.git && cd WhatWaf && pip install -r requirements.txt"
        }
      ],
      "note": "Fingerprint WAFs on authorized targets only."
    },
    {
      "id": "katana",
      "name": "Katana",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Next-gen crawler from ProjectDiscovery. JS parsing, headless mode.",
      "url": "https://github.com/projectdiscovery/katana",
      "github": "projectdiscovery/katana",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/projectdiscovery/katana/cmd/katana@latest"
        }
      ],
      "usage": "katana -u https://example.com -jc -d 3"
    },
    {
      "id": "gau",
      "name": "gau",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Fetch known URLs from AlienVault, Wayback, Common Crawl, URLScan.",
      "url": "https://github.com/lc/gau",
      "github": "lc/gau",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/lc/gau/v2/cmd/gau@latest"
        }
      ],
      "usage": "gau example.com"
    },
    {
      "id": "waybackurls",
      "name": "waybackurls",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Pull URLs from the Wayback Machine for a host.",
      "url": "https://github.com/tomnomnom/waybackurls",
      "github": "tomnomnom/waybackurls",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/tomnomnom/waybackurls@latest"
        }
      ],
      "usage": "echo example.com | waybackurls"
    },
    {
      "id": "waymore",
      "name": "waymore",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "More complete URL harvest from archives + Common Crawl + AlienVault + URLScan.",
      "url": "https://github.com/xnl-h4ck3r/waymore",
      "github": "xnl-h4ck3r/waymore",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install waymore"
        }
      ],
      "usage": "waymore -i example.com -mode U"
    },
    {
      "id": "hakrawler",
      "name": "hakrawler",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Simple fast web crawler for recon.",
      "url": "https://github.com/hakluke/hakrawler",
      "github": "hakluke/hakrawler",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/hakluke/hakrawler@latest"
        }
      ],
      "usage": "echo https://example.com | hakrawler"
    },
    {
      "id": "gospider",
      "name": "GoSpider",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Fast web spider written in Go.",
      "url": "https://github.com/jaeles-project/gospider",
      "github": "jaeles-project/gospider",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/jaeles-project/gospider@latest"
        }
      ],
      "usage": "gospider -s https://example.com -o output"
    },
    {
      "id": "photon",
      "name": "Photon",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "OSINT-oriented crawler: emails, secrets, files, subdomains.",
      "url": "https://github.com/s0md3v/Photon",
      "github": "s0md3v/Photon",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/s0md3v/Photon.git && cd Photon && pip install -r requirements.txt"
        },
        {
          "label": "pip",
          "cmd": "pip install photon"
        }
      ],
      "usage": "python photon.py -u https://example.com -l 3"
    },
    {
      "id": "paramspider",
      "name": "ParamSpider",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Mine parameters from web archives for a domain.",
      "url": "https://github.com/devanshbatham/ParamSpider",
      "github": "devanshbatham/ParamSpider",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install paramspider"
        }
      ],
      "usage": "paramspider -d example.com"
    },
    {
      "id": "arjun",
      "name": "Arjun",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "HTTP parameter discovery.",
      "url": "https://github.com/s0md3v/Arjun",
      "github": "s0md3v/Arjun",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install arjun"
        }
      ],
      "usage": "arjun -u https://example.com/index.php"
    },
    {
      "id": "ffuf",
      "name": "ffuf",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Fast web fuzzer. Used in recon for content discovery.",
      "url": "https://github.com/ffuf/ffuf",
      "github": "ffuf/ffuf",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/ffuf/ffuf/v2@latest"
        }
      ],
      "usage": "ffuf -u https://example.com/FUZZ -w wordlist.txt",
      "note": "Authorized targets only. Content discovery can be noisy."
    },
    {
      "id": "gobuster",
      "name": "Gobuster",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Dir/dns/vhost busting in Go.",
      "url": "https://github.com/OJ/gobuster",
      "github": "OJ/gobuster",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/OJ/gobuster/v3@latest"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install gobuster"
        }
      ],
      "usage": "gobuster dir -u https://example.com -w wordlist.txt"
    },
    {
      "id": "feroxbuster",
      "name": "feroxbuster",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Recursive content discovery.",
      "url": "https://github.com/epi052/feroxbuster",
      "github": "epi052/feroxbuster",
      "install": [
        {
          "label": "cargo",
          "cmd": "cargo install feroxbuster"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install feroxbuster"
        }
      ],
      "usage": "feroxbuster -u https://example.com -w wordlist.txt"
    },
    {
      "id": "dirsearch",
      "name": "dirsearch",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Python web path scanner.",
      "url": "https://github.com/maurosoria/dirsearch",
      "github": "maurosoria/dirsearch",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/maurosoria/dirsearch.git && cd dirsearch && pip install -r requirements.txt"
        },
        {
          "label": "pip",
          "cmd": "pip install dirsearch"
        }
      ],
      "usage": "python3 dirsearch.py -u https://example.com"
    },
    {
      "id": "cariddi",
      "name": "cariddi",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Crawl and hunt endpoints, secrets, juicy info.",
      "url": "https://github.com/edoardottt/cariddi",
      "github": "edoardottt/cariddi",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/edoardottt/cariddi/cmd/cariddi@latest"
        }
      ]
    },
    {
      "id": "urlfinder",
      "name": "urlfinder",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Passive URL discovery (ProjectDiscovery).",
      "url": "https://github.com/projectdiscovery/urlfinder",
      "github": "projectdiscovery/urlfinder",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/urlfinder/cmd/urlfinder@latest"
        }
      ]
    },
    {
      "id": "gauplus",
      "name": "GauPlus",
      "cat": "crawl",
      "type": "cli",
      "status": "unverified",
      "desc": "gau fork with extra sources. Confirm current maintainer.",
      "url": "https://github.com/bp0lr/gauplus",
      "github": "bp0lr/gauplus",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/bp0lr/gauplus@latest"
        }
      ]
    },
    {
      "id": "nuclei",
      "name": "Nuclei",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Template scanner often used after recon to detect exposed panels and known issues.",
      "url": "https://github.com/projectdiscovery/nuclei",
      "github": "projectdiscovery/nuclei",
      "install": [
        {
          "label": "go",
          "cmd": "go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest"
        },
        {
          "label": "pdtm",
          "cmd": "pdtm -i nuclei"
        }
      ],
      "usage": "nuclei -u https://example.com -tags exposure,tech,panel",
      "note": "Authorized testing only. Use exposure/tech/panel tags for recon-style checks."
    },
    {
      "id": "gowitness",
      "name": "gowitness",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Screenshot web servers from a host list (Chrome/Chromium).",
      "url": "https://github.com/sensepost/gowitness",
      "github": "sensepost/gowitness",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/sensepost/gowitness@latest"
        }
      ],
      "usage": "gowitness scan --cidr 192.0.2.0/24"
    },
    {
      "id": "eyewitness",
      "name": "EyeWitness",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Screenshot and report on web services found in recon.",
      "url": "https://github.com/RedSiege/EyeWitness",
      "github": "RedSiege/EyeWitness",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/RedSiege/EyeWitness.git && cd EyeWitness && cd Python && ./setup.sh"
        }
      ]
    },
    {
      "id": "aquatone",
      "name": "Aquatone",
      "cat": "crawl",
      "type": "cli",
      "status": "abandoned",
      "desc": "Old visual recon tool. Largely replaced by gowitness.",
      "url": "https://github.com/michenriksen/aquatone",
      "github": "michenriksen/aquatone",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/michenriksen/aquatone@latest"
        }
      ]
    },
    {
      "id": "httprobe",
      "name": "httprobe",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Take hosts, probe for working HTTP/HTTPS.",
      "url": "https://github.com/tomnomnom/httprobe",
      "github": "tomnomnom/httprobe",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/tomnomnom/httprobe@latest"
        }
      ],
      "usage": "cat hosts.txt | httprobe"
    },
    {
      "id": "unfurl",
      "name": "unfurl",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Parse URLs and extract pieces (domains, paths, keys) from recon piles.",
      "url": "https://github.com/tomnomnom/unfurl",
      "github": "tomnomnom/unfurl",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/tomnomnom/unfurl@latest"
        }
      ],
      "usage": "cat urls.txt | unfurl domains"
    },
    {
      "id": "anew",
      "name": "anew",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Append new lines to a file — recon dedupe staple.",
      "url": "https://github.com/tomnomnom/anew",
      "github": "tomnomnom/anew",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/tomnomnom/anew@latest"
        }
      ],
      "usage": "cat new.txt | anew old.txt"
    },
    {
      "id": "gf",
      "name": "gf",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Wrapper around grep for recon patterns (aws-keys, urls, etc.).",
      "url": "https://github.com/tomnomnom/gf",
      "github": "tomnomnom/gf",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/tomnomnom/gf@latest"
        }
      ]
    },
    {
      "id": "linkfinder",
      "name": "LinkFinder",
      "cat": "crawl",
      "type": "cli",
      "status": "verified",
      "desc": "Find endpoints in JavaScript.",
      "url": "https://github.com/GerbenJavado/LinkFinder",
      "github": "GerbenJavado/LinkFinder",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/GerbenJavado/LinkFinder.git && cd LinkFinder && pip install -r requirements.txt && python setup.py install"
        }
      ],
      "usage": "python linkfinder.py -i https://example.com -d"
    },
    {
      "id": "secretfinder",
      "name": "SecretFinder",
      "cat": "crawl",
      "type": "cli",
      "status": "unverified",
      "desc": "Find API keys in JS. Fork-ish of LinkFinder. Confirm you have the right copy.",
      "url": "https://github.com/m4ll0k/SecretFinder",
      "github": "m4ll0k/SecretFinder",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/m4ll0k/SecretFinder.git && cd SecretFinder && pip install -r requirements.txt"
        }
      ]
    },
    {
      "id": "alterx",
      "name": "alterx",
      "cat": "subdomain",
      "type": "cli",
      "status": "verified",
      "desc": "Customizable subdomain wordlist permutation generator.",
      "url": "https://github.com/projectdiscovery/alterx",
      "github": "projectdiscovery/alterx",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/projectdiscovery/alterx/cmd/alterx@latest"
        }
      ],
      "usage": "echo example.com | alterx"
    },
    {
      "id": "hakrevdns",
      "name": "hakrevdns",
      "cat": "ip",
      "type": "cli",
      "status": "verified",
      "desc": "Reverse DNS lookup of IP lists through a DNS server.",
      "url": "https://github.com/hakluke/hakrevdns",
      "github": "hakluke/hakrevdns",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/hakluke/hakrevdns@latest"
        }
      ],
      "usage": "prips 192.0.2.0/24 | hakrevdns"
    },
    {
      "id": "wayback",
      "name": "Wayback Machine",
      "cat": "archive",
      "type": "web",
      "status": "verified",
      "desc": "Internet Archive snapshots.",
      "url": "https://web.archive.org"
    },
    {
      "id": "archive-today",
      "name": "archive.today",
      "cat": "archive",
      "type": "web",
      "status": "verified",
      "desc": "On-demand snapshot and search.",
      "url": "https://archive.today"
    },
    {
      "id": "commoncrawl",
      "name": "Common Crawl",
      "cat": "archive",
      "type": "web",
      "status": "verified",
      "desc": "Open web crawl corpus. CDX and WARC.",
      "url": "https://commoncrawl.org"
    },
    {
      "id": "ghostarchive",
      "name": "GhostArchive",
      "cat": "archive",
      "type": "web",
      "status": "verified",
      "desc": "Video and page archiving.",
      "url": "https://ghostarchive.org"
    },
    {
      "id": "memento",
      "name": "Memento Time Travel",
      "cat": "archive",
      "type": "web",
      "status": "verified",
      "desc": "Aggregates web archives.",
      "url": "https://timetravel.mementoweb.org"
    },
    {
      "id": "waybackpack",
      "name": "waybackpack",
      "cat": "archive",
      "type": "cli",
      "status": "verified",
      "desc": "Download the Wayback archive for a URL.",
      "url": "https://github.com/jsvine/waybackpack",
      "github": "jsvine/waybackpack",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install waybackpack"
        }
      ],
      "usage": "waybackpack https://example.com --uniques-only -d output"
    },
    {
      "id": "changedetection",
      "name": "changedetection.io",
      "cat": "archive",
      "type": "cli",
      "status": "verified",
      "desc": "Self-hosted page-change monitor.",
      "url": "https://github.com/dgtlmoon/changedetection.io",
      "github": "dgtlmoon/changedetection.io",
      "install": [
        {
          "label": "docker",
          "cmd": "docker run -d -p 5000:5000 dgtlmoon/changedetection.io"
        }
      ]
    },
    {
      "id": "ghdb",
      "name": "Google Hacking Database",
      "cat": "dorks",
      "type": "web",
      "status": "verified",
      "desc": "Exploit-DB index of search-engine dorks for public info and misconfig.",
      "url": "https://www.exploit-db.com/google-hacking-database"
    },
    {
      "id": "pagodo",
      "name": "pagodo",
      "cat": "dorks",
      "type": "cli",
      "status": "verified",
      "desc": "Automate Google dorks from GHDB-like lists.",
      "url": "https://github.com/opsdisk/pagodo",
      "github": "opsdisk/pagodo",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/opsdisk/pagodo.git && cd pagodo && pip install -r requirements.txt"
        }
      ],
      "usage": "python3 pagodo.py -d example.com -g dorks.txt -l 50"
    },
    {
      "id": "dorkgpt",
      "name": "DorkGPT",
      "cat": "dorks",
      "type": "web",
      "status": "unverified",
      "desc": "AI Google-dork generator.",
      "url": "https://www.dorkgpt.com"
    },
    {
      "id": "dorkgenius",
      "name": "DorkGenius",
      "cat": "dorks",
      "type": "web",
      "status": "unverified",
      "desc": "AI dork builder for Google/Bing/DDG.",
      "url": "https://dorkgenius.com"
    },
    {
      "id": "dorkcraft",
      "name": "DorkCraft",
      "cat": "dorks",
      "type": "cli",
      "status": "unverified",
      "desc": "GitHub dork generator.",
      "url": "https://github.com/juandresrodca/DorkCraft",
      "github": "juandresrodca/DorkCraft",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/juandresrodca/DorkCraft.git && cd DorkCraft"
        }
      ]
    },
    {
      "id": "atdork",
      "name": "AtDork",
      "cat": "dorks",
      "type": "cli",
      "status": "unverified",
      "desc": "Dorking tool with delay/backoff. Claims ban avoidance.",
      "url": "https://github.com/amnottdevv/atdork",
      "github": "amnottdevv/atdork",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/amnottdevv/atdork.git && cd atdork"
        }
      ],
      "note": "Unverified. Aggressive automated dorking can violate search-engine ToS."
    },
    {
      "id": "dorkeye",
      "name": "DorkEye",
      "cat": "dorks",
      "type": "cli",
      "status": "unverified",
      "desc": "Automated dorking project. Marketing claims (CAPTCHA bypass) are unverified.",
      "url": "https://github.com/xPloits3c/DorkEye",
      "github": "xPloits3c/DorkEye",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/xPloits3c/DorkEye.git && cd DorkEye"
        }
      ],
      "note": "Treat as unverified. Do not use ToS-bypass features."
    },
    {
      "id": "fast-google-dorks",
      "name": "Fast-Google-Dorks-Scan",
      "cat": "dorks",
      "type": "cli",
      "status": "unverified",
      "desc": "Bash script that runs a pack of Google dorks against a domain.",
      "url": "https://github.com/IvanGlinkin/Fast-Google-Dorks-Scan",
      "github": "IvanGlinkin/Fast-Google-Dorks-Scan",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/IvanGlinkin/Fast-Google-Dorks-Scan.git && cd Fast-Google-Dorks-Scan"
        }
      ],
      "usage": "bash FGDS.sh example.com"
    },
    {
      "id": "faganfinder",
      "name": "Fagan Finder",
      "cat": "dorks",
      "type": "web",
      "status": "verified",
      "desc": "Huge form UI for search engines and operators.",
      "url": "https://www.faganfinder.com"
    },
    {
      "id": "inteltechniques-search",
      "name": "IntelTechniques search tools",
      "cat": "dorks",
      "type": "web",
      "status": "verified",
      "desc": "Michael Bazzell's search tool pages (selectors → many engines).",
      "url": "https://inteltechniques.com/tools/"
    },
    {
      "id": "google",
      "name": "Google",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Primary web search.",
      "url": "https://www.google.com"
    },
    {
      "id": "bing",
      "name": "Bing",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Microsoft search. Different index, useful dorks.",
      "url": "https://www.bing.com"
    },
    {
      "id": "duckduckgo",
      "name": "DuckDuckGo",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Privacy search; bangs (!g, !wayback, !gia).",
      "url": "https://duckduckgo.com"
    },
    {
      "id": "yandex",
      "name": "Yandex",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Strong on RU/CIS and reverse images.",
      "url": "https://yandex.com"
    },
    {
      "id": "baidu",
      "name": "Baidu",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Primary Chinese index.",
      "url": "https://www.baidu.com"
    },
    {
      "id": "brave-search",
      "name": "Brave Search",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Independent index, privacy default.",
      "url": "https://search.brave.com"
    },
    {
      "id": "startpage",
      "name": "Startpage",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Google results with privacy proxy.",
      "url": "https://www.startpage.com"
    },
    {
      "id": "kagi",
      "name": "Kagi",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Paid ad-free search.",
      "url": "https://kagi.com"
    },
    {
      "id": "searxng",
      "name": "SearXNG",
      "cat": "search",
      "type": "cli",
      "status": "verified",
      "desc": "Self-hosted metasearch. No tracking.",
      "url": "https://searxng.org",
      "github": "searxng/searxng",
      "install": [
        {
          "label": "docker",
          "cmd": "docker run --rm -d -p 8080:8080 searxng/searxng"
        },
        {
          "label": "git",
          "cmd": "git clone https://github.com/searxng/searxng.git && cd searxng"
        }
      ]
    },
    {
      "id": "qwant",
      "name": "Qwant",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "EU privacy search.",
      "url": "https://www.qwant.com"
    },
    {
      "id": "mojeek",
      "name": "Mojeek",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Independent crawler, no tracking.",
      "url": "https://www.mojeek.com"
    },
    {
      "id": "swisscows",
      "name": "Swisscows",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Swiss privacy search.",
      "url": "https://swisscows.com"
    },
    {
      "id": "perplexity",
      "name": "Perplexity",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Cited AI search.",
      "url": "https://www.perplexity.ai"
    },
    {
      "id": "phind",
      "name": "Phind",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Dev-focused AI search.",
      "url": "https://www.phind.com"
    },
    {
      "id": "wolfram",
      "name": "Wolfram Alpha",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Computational knowledge engine.",
      "url": "https://www.wolframalpha.com"
    },
    {
      "id": "naver",
      "name": "Naver",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Korea.",
      "url": "https://www.naver.com"
    },
    {
      "id": "daum",
      "name": "Daum",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Korea.",
      "url": "https://www.daum.net"
    },
    {
      "id": "seznam",
      "name": "Seznam",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Czech index.",
      "url": "https://www.seznam.cz"
    },
    {
      "id": "sogou",
      "name": "Sogou",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "China.",
      "url": "https://www.sogou.com"
    },
    {
      "id": "yahoo",
      "name": "Yahoo Search",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Still useful for some news/operator combos.",
      "url": "https://search.yahoo.com"
    },
    {
      "id": "etools",
      "name": "eTools.ch",
      "cat": "search",
      "type": "web",
      "status": "verified",
      "desc": "Metasearch.",
      "url": "https://www.etools.ch"
    },
    {
      "id": "all-io",
      "name": "All-in-One Search",
      "cat": "search",
      "type": "web",
      "status": "unverified",
      "desc": "Metasearch portal.",
      "url": "https://all-io.net"
    },
    {
      "id": "metagoofil",
      "name": "Metagoofil",
      "cat": "docs",
      "type": "cli",
      "status": "verified",
      "desc": "Harvest public documents from a domain and extract metadata.",
      "url": "https://github.com/laramies/metagoofil",
      "github": "laramies/metagoofil",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/laramies/metagoofil.git && cd metagoofil"
        },
        {
          "label": "kali",
          "cmd": "sudo apt install metagoofil"
        }
      ],
      "usage": "python metagoofil.py -d example.com -t pdf,docx -l 50 -o meta -f results.html"
    },
    {
      "id": "foca",
      "name": "FOCA",
      "cat": "docs",
      "type": "cli",
      "status": "verified",
      "desc": "Windows GUI to find and analyze metadata in public documents.",
      "url": "https://github.com/ElevenPaths/FOCA",
      "github": "ElevenPaths/FOCA",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/ElevenPaths/FOCA.git && cd FOCA"
        },
        {
          "label": "release",
          "cmd": "Download the Windows release from GitHub Releases"
        }
      ]
    },
    {
      "id": "google-scholar",
      "name": "Google Scholar",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Academic papers.",
      "url": "https://scholar.google.com"
    },
    {
      "id": "worldcat",
      "name": "WorldCat",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Library union catalog.",
      "url": "https://worldcat.org"
    },
    {
      "id": "archive-texts",
      "name": "Internet Archive Texts",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Books, manuals, magazines.",
      "url": "https://archive.org/details/texts"
    },
    {
      "id": "slideshare",
      "name": "SlideShare",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Presentations often leak internal hostnames.",
      "url": "https://www.slideshare.net"
    },
    {
      "id": "scribd",
      "name": "Scribd",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Document host.",
      "url": "https://www.scribd.com"
    },
    {
      "id": "documentcloud",
      "name": "DocumentCloud",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Journalism document archive.",
      "url": "https://www.documentcloud.org"
    },
    {
      "id": "aleph",
      "name": "OCCRP Aleph",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Investigative document search.",
      "url": "https://aleph.occrp.org"
    },
    {
      "id": "wikileaks",
      "name": "WikiLeaks search",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Public leak archive search.",
      "url": "https://wikileaks.org"
    },
    {
      "id": "ddosecrets",
      "name": "Distributed Denial of Secrets",
      "cat": "docs",
      "type": "web",
      "status": "verified",
      "desc": "Journalist leak library. Handle data carefully and legally.",
      "url": "https://ddosecrets.com"
    },
    {
      "id": "tineye",
      "name": "TinEye",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Classic reverse image search.",
      "url": "https://tineye.com"
    },
    {
      "id": "google-lens",
      "name": "Google Images / Lens",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Reverse image and visual search.",
      "url": "https://images.google.com"
    },
    {
      "id": "yandex-images",
      "name": "Yandex Images",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Often the best face/location reverse search.",
      "url": "https://yandex.com/images"
    },
    {
      "id": "bing-visual",
      "name": "Bing Visual Search",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Microsoft reverse image.",
      "url": "https://www.bing.com/visualsearch"
    },
    {
      "id": "pimeyes",
      "name": "PimEyes",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Face search engine (paid). Heavy privacy implications.",
      "url": "https://pimeyes.com"
    },
    {
      "id": "facecheck",
      "name": "FaceCheck.id",
      "cat": "image",
      "type": "web",
      "status": "unverified",
      "desc": "Face search. Accuracy and data sources are debated.",
      "url": "https://facecheck.id"
    },
    {
      "id": "social-mapper",
      "name": "Social Mapper",
      "cat": "image",
      "type": "cli",
      "status": "abandoned",
      "desc": "Automates finding social profiles from a photo/name list via face match.",
      "url": "https://github.com/Greenwolf/social_mapper",
      "github": "Greenwolf/social_mapper",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/Greenwolf/social_mapper.git && cd social_mapper && pip install -r requirements.txt"
        }
      ],
      "note": "Unmaintained, ethically sensitive, ToS-hostile. Listed because OSINT maps still cite it."
    },
    {
      "id": "saucenao",
      "name": "SauceNAO",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Anime/art reverse search.",
      "url": "https://saucenao.com"
    },
    {
      "id": "iqdb",
      "name": "IQDB",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Multi-service anime reverse search.",
      "url": "https://iqdb.org"
    },
    {
      "id": "tracemoe",
      "name": "trace.moe",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Find anime scene from a screenshot.",
      "url": "https://trace.moe"
    },
    {
      "id": "karmadecay",
      "name": "Karma Decay",
      "cat": "image",
      "type": "web",
      "status": "abandoned",
      "desc": "Reddit reverse image. Often down.",
      "url": "http://karmadecay.com"
    },
    {
      "id": "fotoforensics",
      "name": "FotoForensics",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Error level analysis and metadata.",
      "url": "https://fotoforensics.com"
    },
    {
      "id": "jeffreys",
      "name": "Jeffrey's Exif Viewer",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Web EXIF inspector.",
      "url": "https://exif.regex.info/exif.cgi"
    },
    {
      "id": "invid",
      "name": "InVID / WeVerify",
      "cat": "image",
      "type": "web",
      "status": "verified",
      "desc": "Verification plugin: reverse search, magnifier, metadata, video frames.",
      "url": "https://www.invid-project.eu/tools-and-services/invid-verification-plugin/"
    },
    {
      "id": "yt-dlp",
      "name": "yt-dlp",
      "cat": "video",
      "type": "cli",
      "status": "verified",
      "desc": "Download video/audio and metadata from 1000+ sites.",
      "url": "https://github.com/yt-dlp/yt-dlp",
      "github": "yt-dlp/yt-dlp",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install -U yt-dlp"
        },
        {
          "label": "winget",
          "cmd": "winget install yt-dlp"
        },
        {
          "label": "brew",
          "cmd": "brew install yt-dlp"
        }
      ],
      "usage": "yt-dlp --dump-json 'https://www.youtube.com/watch?v=ID'"
    },
    {
      "id": "amnesty-yt",
      "name": "YouTube DataViewer (Amnesty)",
      "cat": "video",
      "type": "web",
      "status": "verified",
      "desc": "Extract upload time and reverse-image frames from YouTube.",
      "url": "https://citizenevidence.amnestyusa.org"
    },
    {
      "id": "youtube-geofind",
      "name": "YouTube Geofind",
      "cat": "video",
      "type": "web",
      "status": "unverified",
      "desc": "Map YouTube videos by location metadata. Several community versions exist.",
      "url": "https://mattw.io/youtube-geofind/"
    },
    {
      "id": "watchframebyframe",
      "name": "Watch Frame by Frame",
      "cat": "video",
      "type": "web",
      "status": "verified",
      "desc": "Step through YouTube frames.",
      "url": "https://www.watchframebyframe.com"
    },
    {
      "id": "invid-video",
      "name": "InVID WeVerify",
      "cat": "video",
      "type": "ext",
      "status": "verified",
      "desc": "Browser plugin for video verification workflows.",
      "url": "https://weverify.eu/verification-plugin/"
    },
    {
      "id": "google-earth",
      "name": "Google Earth / Earth Pro",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Historical imagery, 3D, measurements.",
      "url": "https://earth.google.com"
    },
    {
      "id": "google-maps",
      "name": "Google Maps",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Geocoding, Street View, photos, reviews.",
      "url": "https://maps.google.com"
    },
    {
      "id": "osm",
      "name": "OpenStreetMap",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Editable world map. Great POI density in many regions.",
      "url": "https://www.openstreetmap.org"
    },
    {
      "id": "overpass",
      "name": "Overpass Turbo",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Query OSM data with Overpass QL.",
      "url": "https://overpass-turbo.eu"
    },
    {
      "id": "wikimapia",
      "name": "Wikimapia",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Crowdsourced place descriptions.",
      "url": "https://wikimapia.org"
    },
    {
      "id": "sentinel-hub",
      "name": "Sentinel Hub / EO Browser",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Sentinel/Landsat satellite imagery.",
      "url": "https://apps.sentinel-hub.com/eo-browser/"
    },
    {
      "id": "worldview",
      "name": "NASA Worldview",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Near real-time satellite layers.",
      "url": "https://worldview.earthdata.nasa.gov"
    },
    {
      "id": "suncalc",
      "name": "SunCalc",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Sun position for shadow geolocation.",
      "url": "https://www.suncalc.org"
    },
    {
      "id": "shadowmap",
      "name": "Shadowmap",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "3D shadow simulation on real terrain/buildings.",
      "url": "https://shadowmap.org"
    },
    {
      "id": "geoconfirmed",
      "name": "GeoConfirmed",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Community geolocation of conflict imagery.",
      "url": "https://geoconfirmed.org"
    },
    {
      "id": "mapillary",
      "name": "Mapillary",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Crowdsourced street-level imagery.",
      "url": "https://www.mapillary.com"
    },
    {
      "id": "kartaview",
      "name": "KartaView",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Open street-level imagery.",
      "url": "https://kartaview.org"
    },
    {
      "id": "peakfinder",
      "name": "PeakFinder",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Identify mountains from a photo/viewpoint.",
      "url": "https://www.peakfinder.org"
    },
    {
      "id": "what3words",
      "name": "what3words",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "3-word geocodes sometimes appear in ads/posts.",
      "url": "https://what3words.com"
    },
    {
      "id": "radio-garden",
      "name": "Radio Garden",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Spin a globe of live radio — useful for audio GEOINT.",
      "url": "https://radio.garden"
    },
    {
      "id": "liveuamap",
      "name": "Liveuamap",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Live conflict/event mapping.",
      "url": "https://liveuamap.com"
    },
    {
      "id": "qgis",
      "name": "QGIS",
      "cat": "geo",
      "type": "cli",
      "status": "verified",
      "desc": "Open-source GIS desktop.",
      "url": "https://qgis.org",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install qgis"
        },
        {
          "label": "winget",
          "cmd": "winget install OSGeo.QGIS"
        }
      ]
    },
    {
      "id": "umap",
      "name": "uMap",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Make OSM-based maps quickly.",
      "url": "https://umap.openstreetmap.fr"
    },
    {
      "id": "dualmaps",
      "name": "DualMaps",
      "cat": "geo",
      "type": "web",
      "status": "verified",
      "desc": "Side-by-side Google/Bing/OSM/Yandex.",
      "url": "https://www.mapchannels.com/dualmaps21/map.htm"
    },
    {
      "id": "flightradar24",
      "name": "Flightradar24",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "Live flights.",
      "url": "https://www.flightradar24.com"
    },
    {
      "id": "adsbexchange",
      "name": "ADS-B Exchange",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "Unfiltered ADS-B.",
      "url": "https://globe.adsbexchange.com"
    },
    {
      "id": "opensky",
      "name": "OpenSky Network",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "Open ADS-B research data.",
      "url": "https://opensky-network.org"
    },
    {
      "id": "flightaware",
      "name": "FlightAware",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "Flight tracking + history.",
      "url": "https://www.flightaware.com"
    },
    {
      "id": "marinetraffic",
      "name": "MarineTraffic",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "AIS ship tracking.",
      "url": "https://www.marinetraffic.com"
    },
    {
      "id": "vesselfinder",
      "name": "VesselFinder",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "AIS vessel search.",
      "url": "https://www.vesselfinder.com"
    },
    {
      "id": "nhtsa-vin",
      "name": "NHTSA VIN decoder",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "US VIN decode.",
      "url": "https://www.nhtsa.gov/vin-decoder"
    },
    {
      "id": "faxvin",
      "name": "FaxVin",
      "cat": "transport",
      "type": "web",
      "status": "verified",
      "desc": "Vehicle history / plate-adjacent public data.",
      "url": "https://www.faxvin.com"
    },
    {
      "id": "carnet-ai",
      "name": "CarNet.ai",
      "cat": "transport",
      "type": "web",
      "status": "unverified",
      "desc": "Plate/vehicle photo tools. Verify legality in your jurisdiction.",
      "url": "https://carnet.ai"
    },
    {
      "id": "opencorporates",
      "name": "OpenCorporates",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "Largest open company registry.",
      "url": "https://opencorporates.com"
    },
    {
      "id": "companies-house",
      "name": "Companies House",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "UK filings, PSC, accounts.",
      "url": "https://find-and-update.company-information.service.gov.uk"
    },
    {
      "id": "edgar",
      "name": "SEC EDGAR",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "US filings.",
      "url": "https://www.sec.gov/edgar/search/"
    },
    {
      "id": "opencorporates-api",
      "name": "OpenOwnership",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "Beneficial ownership register.",
      "url": "https://www.openownership.org"
    },
    {
      "id": "northdata",
      "name": "North Data",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "EU company graphs.",
      "url": "https://www.northdata.com"
    },
    {
      "id": "crunchbase",
      "name": "Crunchbase",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "Startups, funding, people.",
      "url": "https://www.crunchbase.com"
    },
    {
      "id": "similarweb",
      "name": "Similarweb",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "Traffic and competitor estimates.",
      "url": "https://www.similarweb.com"
    },
    {
      "id": "glassdoor",
      "name": "Glassdoor",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "Employee reviews, sometimes org clues.",
      "url": "https://www.glassdoor.com"
    },
    {
      "id": "usaspending",
      "name": "USAspending",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "US federal awards.",
      "url": "https://www.usaspending.gov"
    },
    {
      "id": "sam-gov",
      "name": "SAM.gov",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "US entity registration.",
      "url": "https://sam.gov"
    },
    {
      "id": "opencorporates-little",
      "name": "OpenSecrets",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "US money in politics.",
      "url": "https://www.opensecrets.org"
    },
    {
      "id": "propublica-np",
      "name": "ProPublica Nonprofit Explorer",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "US 990s.",
      "url": "https://projects.propublica.org/nonprofits/"
    },
    {
      "id": "wikidata",
      "name": "Wikidata",
      "cat": "company",
      "type": "web",
      "status": "verified",
      "desc": "Structured entities, identifiers, subsidiaries.",
      "url": "https://www.wikidata.org"
    },
    {
      "id": "theharvester-co",
      "name": "theHarvester (company pass)",
      "cat": "company",
      "type": "cli",
      "status": "verified",
      "desc": "Same harvester, pointed at a company domain.",
      "url": "https://github.com/laramies/theHarvester",
      "github": "laramies/theHarvester",
      "install": [
        {
          "label": "pipx",
          "cmd": "pipx install theHarvester"
        }
      ],
      "usage": "theHarvester -d company.com -b bing,duckduckgo,linkedin"
    },
    {
      "id": "blackbookonline",
      "name": "Black Book Online",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "Index of US public-record sites by county.",
      "url": "https://www.blackbookonline.info"
    },
    {
      "id": "searchsystems",
      "name": "SearchSystems.net",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "Public-record search portal.",
      "url": "https://publicrecords.searchsystems.net"
    },
    {
      "id": "courtlistener",
      "name": "CourtListener",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "RECAP federal court docs + opinions.",
      "url": "https://www.courtlistener.com"
    },
    {
      "id": "pacer",
      "name": "PACER",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "US federal court filings (paid).",
      "url": "https://pacer.uscourts.gov"
    },
    {
      "id": "unicourt",
      "name": "UniCourt",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "Court-data API/search.",
      "url": "https://unicourt.com"
    },
    {
      "id": "vinelink",
      "name": "VINELink",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "US custody/notification search.",
      "url": "https://www.vinelink.com"
    },
    {
      "id": "bop",
      "name": "BOP inmate locator",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "US federal inmates.",
      "url": "https://www.bop.gov/inmateloc/"
    },
    {
      "id": "openstates",
      "name": "OpenStates",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "US state legislation and officials.",
      "url": "https://openstates.org"
    },
    {
      "id": "congress",
      "name": "Congress.gov",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "US federal legislation.",
      "url": "https://www.congress.gov"
    },
    {
      "id": "zillow",
      "name": "Zillow / Redfin / realtor",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "US property listings, often owner/sale history.",
      "url": "https://www.zillow.com"
    },
    {
      "id": "land-registry-uk",
      "name": "UK Land Registry",
      "cat": "records",
      "type": "web",
      "status": "verified",
      "desc": "UK property ownership (paid titles).",
      "url": "https://www.gov.uk/search-property-information-land-registry"
    },
    {
      "id": "hibp",
      "name": "Have I Been Pwned",
      "cat": "breach",
      "type": "web",
      "status": "verified",
      "desc": "Check email/phone against known breaches. Responsible disclosure model.",
      "url": "https://haveibeenpwned.com"
    },
    {
      "id": "dehashed",
      "name": "DeHashed",
      "cat": "breach",
      "type": "web",
      "status": "verified",
      "desc": "Paid breach search (email, username, IP, hashed password).",
      "url": "https://dehashed.com"
    },
    {
      "id": "hudsonrock",
      "name": "Hudson Rock",
      "cat": "breach",
      "type": "web",
      "status": "verified",
      "desc": "Infostealer exposure search (free domain/email checks).",
      "url": "https://www.hudsonrock.com/free-tools"
    },
    {
      "id": "leakcheck",
      "name": "LeakCheck",
      "cat": "breach",
      "type": "web",
      "status": "verified",
      "desc": "Paid leak search API.",
      "url": "https://leakcheck.io"
    },
    {
      "id": "psbdmp",
      "name": "psbdmp",
      "cat": "breach",
      "type": "web",
      "status": "verified",
      "desc": "Pastebin dump search.",
      "url": "https://psbdmp.ws"
    },
    {
      "id": "checkleaked",
      "name": "CheckLeaked",
      "cat": "breach",
      "type": "web",
      "status": "unverified",
      "desc": "Breach search UI. Vet the operator.",
      "url": "https://checkleaked.cc"
    },
    {
      "id": "osintcat",
      "name": "OsintCat",
      "cat": "breach",
      "type": "web",
      "status": "unverified",
      "desc": "Email breach lookup service.",
      "url": "https://www.osintcat.net"
    },
    {
      "id": "leaker-cli",
      "name": "Leaker",
      "cat": "breach",
      "type": "cli",
      "status": "unverified",
      "desc": "CLI that queries multiple breach search APIs.",
      "url": "https://github.com/vflame6/leaker",
      "github": "vflame6/leaker",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/vflame6/leaker.git && cd leaker"
        }
      ]
    },
    {
      "id": "weleakinfo",
      "name": "WeLeakInfo",
      "cat": "breach",
      "type": "web",
      "status": "abandoned",
      "desc": "Defunct. Listed so you do not chase dead playbooks.",
      "url": "https://weleakinfo.to"
    },
    {
      "id": "scylla",
      "name": "Scylla",
      "cat": "breach",
      "type": "web",
      "status": "abandoned",
      "desc": "Public leak search that went offline repeatedly.",
      "url": "https://scylla.sh"
    },
    {
      "id": "snusbase",
      "name": "Snusbase",
      "cat": "breach",
      "type": "web",
      "status": "unverified",
      "desc": "Paid leak database. Operator trust is on you.",
      "url": "https://snusbase.com"
    },
    {
      "id": "pastebin",
      "name": "Pastebin search",
      "cat": "paste",
      "type": "web",
      "status": "verified",
      "desc": "Site search plus Google `site:pastebin.com`.",
      "url": "https://pastebin.com"
    },
    {
      "id": "gist-search",
      "name": "GitHub Gists",
      "cat": "paste",
      "type": "web",
      "status": "verified",
      "desc": "Public gists often hold keys and dumps.",
      "url": "https://gist.github.com/search"
    },
    {
      "id": "intelx-pastes",
      "name": "IntelX pastes",
      "cat": "paste",
      "type": "web",
      "status": "verified",
      "desc": "Historical paste index.",
      "url": "https://intelx.io"
    },
    {
      "id": "dpaste",
      "name": "dpaste / paste.ee",
      "cat": "paste",
      "type": "web",
      "status": "verified",
      "desc": "Other paste hosts to dork.",
      "url": "https://paste.ee"
    },
    {
      "id": "ahmia",
      "name": "Ahmia",
      "cat": "darkweb",
      "type": "web",
      "status": "verified",
      "desc": "Clearnet search engine for indexed onion sites.",
      "url": "https://ahmia.fi",
      "github": "ahmia/ahmia-site"
    },
    {
      "id": "tor-project",
      "name": "Tor Browser",
      "cat": "darkweb",
      "type": "cli",
      "status": "verified",
      "desc": "Official way to reach onion services. Needed before any onion search.",
      "url": "https://www.torproject.org/download/",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install torbrowser-launcher"
        },
        {
          "label": "windows",
          "cmd": "Download Tor Browser from torproject.org only"
        }
      ]
    },
    {
      "id": "onionland",
      "name": "OnionLand Search",
      "cat": "darkweb",
      "type": "web",
      "status": "unverified",
      "desc": "Onion search frontend. Availability varies.",
      "url": "https://onionlandsearchengine.com"
    },
    {
      "id": "torch",
      "name": "Torch",
      "cat": "darkweb",
      "type": "web",
      "status": "unverified",
      "desc": "Long-running onion search. Use via Tor.",
      "url": "http://torchsearch.onion",
      "note": "Onion address changes. Look up the current one via Ahmia — do not trust random 'hidden wiki' mirrors."
    },
    {
      "id": "onionscan",
      "name": "OnionScan",
      "cat": "darkweb",
      "type": "cli",
      "status": "abandoned",
      "desc": "Scan onion services for operational leaks (server misconfig, relationships).",
      "url": "https://github.com/s-rah/onionscan",
      "github": "s-rah/onionscan",
      "install": [
        {
          "label": "go",
          "cmd": "go install github.com/s-rah/onionscan@latest"
        }
      ]
    },
    {
      "id": "torbot",
      "name": "TorBot",
      "cat": "darkweb",
      "type": "cli",
      "status": "unverified",
      "desc": "Dark-web OSINT crawler.",
      "url": "https://github.com/DedSecInside/TorBot",
      "github": "DedSecInside/TorBot",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/DedSecInside/TorBot.git && cd TorBot && pip install -r requirements.txt"
        }
      ]
    },
    {
      "id": "darkfail",
      "name": "dark.fail",
      "cat": "darkweb",
      "type": "web",
      "status": "unverified",
      "desc": "Online-status list for some onion sites. Mirrors get hijacked — verify.",
      "url": "https://dark.fail"
    },
    {
      "id": "virustotal",
      "name": "VirusTotal",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "File/URL/domain/IP intelligence.",
      "url": "https://www.virustotal.com"
    },
    {
      "id": "otx",
      "name": "AlienVault OTX",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Open threat exchange pulses and IOCs.",
      "url": "https://otx.alienvault.com"
    },
    {
      "id": "urlhaus",
      "name": "URLhaus",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Malware URL exchange (abuse.ch).",
      "url": "https://urlhaus.abuse.ch"
    },
    {
      "id": "threatfox",
      "name": "ThreatFox",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "IOC sharing (abuse.ch).",
      "url": "https://threatfox.abuse.ch"
    },
    {
      "id": "malwarebazaar",
      "name": "MalwareBazaar",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Malware sample exchange.",
      "url": "https://bazaar.abuse.ch"
    },
    {
      "id": "talos",
      "name": "Cisco Talos",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Reputation center.",
      "url": "https://talosintelligence.com/reputation_center"
    },
    {
      "id": "hybrid-analysis",
      "name": "Hybrid Analysis",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Falcon Sandbox reports.",
      "url": "https://www.hybrid-analysis.com"
    },
    {
      "id": "anyrun",
      "name": "ANY.RUN",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Interactive malware sandbox.",
      "url": "https://any.run"
    },
    {
      "id": "triage",
      "name": "Triage (Hatching)",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Malware analysis.",
      "url": "https://tria.ge"
    },
    {
      "id": "malpedia",
      "name": "Malpedia",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Malware family encyclopedia.",
      "url": "https://malpedia.caad.fkie.fraunhofer.de"
    },
    {
      "id": "mitre",
      "name": "MITRE ATT&CK",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Adversary tactics knowledge base.",
      "url": "https://attack.mitre.org"
    },
    {
      "id": "opencti",
      "name": "OpenCTI",
      "cat": "threat",
      "type": "cli",
      "status": "verified",
      "desc": "Open threat intel platform.",
      "url": "https://github.com/OpenCTI-Platform/opencti",
      "github": "OpenCTI-Platform/opencti",
      "install": [
        {
          "label": "docker",
          "cmd": "git clone https://github.com/OpenCTI-Platform/docker.git && cd docker && docker compose up -d"
        }
      ]
    },
    {
      "id": "misp",
      "name": "MISP",
      "cat": "threat",
      "type": "cli",
      "status": "verified",
      "desc": "Open source threat intel sharing platform.",
      "url": "https://github.com/MISP/MISP",
      "github": "MISP/MISP",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/MISP/MISP.git && cd MISP"
        }
      ]
    },
    {
      "id": "pulsedive",
      "name": "Pulsedive",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "Free threat intel lookup.",
      "url": "https://pulsedive.com"
    },
    {
      "id": "threatminer",
      "name": "ThreatMiner",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "IOC pivot search.",
      "url": "https://www.threatminer.org"
    },
    {
      "id": "xforce",
      "name": "IBM X-Force Exchange",
      "cat": "threat",
      "type": "web",
      "status": "verified",
      "desc": "IP/URL/hash intel.",
      "url": "https://exchange.xforce.ibmcloud.com"
    },
    {
      "id": "exiftool",
      "name": "ExifTool",
      "cat": "metadata",
      "type": "cli",
      "status": "verified",
      "desc": "The metadata Swiss army knife (images, pdf, office, audio, video).",
      "url": "https://exiftool.org",
      "github": "exiftool/exiftool",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install libimage-exiftool-perl"
        },
        {
          "label": "choco",
          "cmd": "choco install exiftool"
        },
        {
          "label": "brew",
          "cmd": "brew install exiftool"
        }
      ],
      "usage": "exiftool photo.jpg"
    },
    {
      "id": "mat2",
      "name": "mat2",
      "cat": "metadata",
      "type": "cli",
      "status": "verified",
      "desc": "Metadata anonymisation toolkit (also useful to see what exists).",
      "url": "https://github.com/jvoisin/mat2",
      "github": "jvoisin/mat2",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install mat2"
        },
        {
          "label": "pip",
          "cmd": "pip install mat2"
        }
      ],
      "usage": "mat2 --show file.pdf"
    },
    {
      "id": "exiv2",
      "name": "Exiv2",
      "cat": "metadata",
      "type": "cli",
      "status": "verified",
      "desc": "C++ image metadata library/CLI.",
      "url": "https://github.com/Exiv2/exiv2",
      "github": "Exiv2/exiv2",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install exiv2"
        }
      ],
      "usage": "exiv2 pr photo.jpg"
    },
    {
      "id": "oletools",
      "name": "oletools",
      "cat": "metadata",
      "type": "cli",
      "status": "verified",
      "desc": "Parse OLE/Office documents for metadata and macros (analysis).",
      "url": "https://github.com/decalage2/oletools",
      "github": "decalage2/oletools",
      "install": [
        {
          "label": "pip",
          "cmd": "pip install oletools"
        }
      ],
      "usage": "olemeta document.doc"
    },
    {
      "id": "metadata2go",
      "name": "Metadata2go",
      "cat": "metadata",
      "type": "web",
      "status": "verified",
      "desc": "Web metadata viewer.",
      "url": "https://www.metadata2go.com"
    },
    {
      "id": "wigle",
      "name": "WiGLE",
      "cat": "wireless",
      "type": "web",
      "status": "verified",
      "desc": "Worldwide 802.11 and cell tower observations. Map + API.",
      "url": "https://wigle.net"
    },
    {
      "id": "opencellid",
      "name": "OpenCelliD",
      "cat": "wireless",
      "type": "web",
      "status": "verified",
      "desc": "Open cell-tower database.",
      "url": "https://opencellid.org"
    },
    {
      "id": "cellmapper",
      "name": "CellMapper",
      "cat": "wireless",
      "type": "web",
      "status": "verified",
      "desc": "Crowdsourced cellular coverage and tower map.",
      "url": "https://www.cellmapper.net"
    },
    {
      "id": "kiwisdr",
      "name": "KiwiSDR map",
      "cat": "wireless",
      "type": "web",
      "status": "verified",
      "desc": "Public web SDRs you can tune.",
      "url": "http://kiwisdr.com/public/"
    },
    {
      "id": "websdr",
      "name": "WebSDR",
      "cat": "wireless",
      "type": "web",
      "status": "verified",
      "desc": "Browser shortwave receivers.",
      "url": "http://websdr.org"
    },
    {
      "id": "dump1090",
      "name": "dump1090",
      "cat": "wireless",
      "type": "cli",
      "status": "verified",
      "desc": "ADS-B decoder for RTL-SDR.",
      "url": "https://github.com/flightaware/dump1090",
      "github": "flightaware/dump1090",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/flightaware/dump1090.git && cd dump1090 && make"
        }
      ],
      "note": "Requires SDR hardware. Receive-only."
    },
    {
      "id": "gqrx",
      "name": "Gqrx",
      "cat": "wireless",
      "type": "cli",
      "status": "verified",
      "desc": "SDR receiver GUI.",
      "url": "https://github.com/gqrx-sdr/gqrx",
      "github": "gqrx-sdr/gqrx",
      "install": [
        {
          "label": "apt",
          "cmd": "sudo apt install gqrx-sdr"
        }
      ]
    },
    {
      "id": "etherscan",
      "name": "Etherscan",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Ethereum explorer.",
      "url": "https://etherscan.io"
    },
    {
      "id": "mempool",
      "name": "mempool.space",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Bitcoin explorer / mempool.",
      "url": "https://mempool.space"
    },
    {
      "id": "blockchair",
      "name": "Blockchair",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Multi-chain explorer and search.",
      "url": "https://blockchair.com"
    },
    {
      "id": "arkham",
      "name": "Arkham",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Entity labeling and intel.",
      "url": "https://www.arkhamintelligence.com"
    },
    {
      "id": "breadcrumbs",
      "name": "Breadcrumbs",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Investigation graphs.",
      "url": "https://www.breadcrumbs.app"
    },
    {
      "id": "oxt",
      "name": "OXT",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Bitcoin exploration and clustering.",
      "url": "https://oxt.me"
    },
    {
      "id": "walletexplorer",
      "name": "WalletExplorer",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Bitcoin wallet clustering.",
      "url": "https://www.walletexplorer.com"
    },
    {
      "id": "chainabuse",
      "name": "Chainabuse",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Abuse reports for addresses.",
      "url": "https://www.chainabuse.com"
    },
    {
      "id": "bitcoinabuse",
      "name": "BitcoinAbuse",
      "cat": "crypto",
      "type": "web",
      "status": "verified",
      "desc": "Reported bitcoin addresses.",
      "url": "https://www.bitcoinabuse.com"
    },
    {
      "id": "graphsense",
      "name": "GraphSense",
      "cat": "crypto",
      "type": "cli",
      "status": "verified",
      "desc": "Open-source crypto analytics platform.",
      "url": "https://github.com/graphsense/graphsense-dashboard",
      "github": "graphsense/graphsense-dashboard",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/graphsense/graphsense-dashboard.git && cd graphsense-dashboard"
        }
      ]
    },
    {
      "id": "sputnik-ext",
      "name": "Sputnik OSINT",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Right-click OSINT queries from the browser.",
      "url": "https://github.com/mitchmoser/sputnik",
      "github": "mitchmoser/sputnik"
    },
    {
      "id": "reveye",
      "name": "RevEye",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Reverse image search across engines.",
      "url": "https://github.com/tland137/RevEye-Reverse-Image-Search"
    },
    {
      "id": "search-by-image",
      "name": "Search by Image",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Multi-engine reverse image.",
      "url": "https://github.com/dessant/search-by-image"
    },
    {
      "id": "exif-viewer-ext",
      "name": "Exif Viewer",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "View EXIF on images in-page.",
      "url": "https://github.com/hfiguiere/exif-info"
    },
    {
      "id": "wayback-ext",
      "name": "Wayback Machine extension",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Official IA helper.",
      "url": "https://chromewebstore.google.com/detail/wayback-machine/fpnmgdkabkmnadippehhbehalkjgbbpb"
    },
    {
      "id": "singlefile",
      "name": "SingleFile",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Save a faithful HTML snapshot.",
      "url": "https://github.com/gildas-lormeau/SingleFile"
    },
    {
      "id": "nimbus",
      "name": "Nimbus / Fireshot",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Full-page screenshots for evidence.",
      "url": "https://nimbusweb.me"
    },
    {
      "id": "ublock",
      "name": "uBlock Origin",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Clean pages, block trackers while collecting.",
      "url": "https://github.com/gorhill/uBlock"
    },
    {
      "id": "foxyproxy",
      "name": "FoxyProxy",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Proxy switching for Tor/SOCKS workflows.",
      "url": "https://getfoxyproxy.org"
    },
    {
      "id": "useragent-switcher",
      "name": "User-Agent Switcher",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Present as a different client when needed.",
      "url": "https://github.com/ray-lothian/UserAgent-Switcher"
    },
    {
      "id": "hunter-ext",
      "name": "Hunter email finder",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Find emails from a company site.",
      "url": "https://hunter.io/releases/chrome-extension"
    },
    {
      "id": "wappalyzer-ext",
      "name": "Wappalyzer extension",
      "cat": "ext",
      "type": "ext",
      "status": "verified",
      "desc": "Stack fingerprint in the toolbar.",
      "url": "https://www.wappalyzer.com"
    },
    {
      "id": "bellingcat-toolkit",
      "name": "Bellingcat Online Investigation Toolkit",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Living spreadsheet of OSINT tools used by Bellingcat.",
      "url": "https://docs.google.com/spreadsheets/d/18rtqh8EG2q1xBo2cLNyhIDuK9jrPGwYr9DI2UncoqJQ"
    },
    {
      "id": "bellingcat-guides",
      "name": "Bellingcat guides",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Geolocation, chronolocation, verification explainers.",
      "url": "https://www.bellingcat.com/category/resources/how-tos/"
    },
    {
      "id": "inteltechniques-book",
      "name": "Open Source Intelligence Techniques (Bazzell)",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "The standard practitioner book plus IntelTechniques.com tools.",
      "url": "https://inteltechniques.com"
    },
    {
      "id": "i-intelligence-handbook",
      "name": "i-intelligence OSINT handbook",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Free tools-and-resources handbook.",
      "url": "https://www.i-intelligence.eu/open-source-intelligence-tools-and-resources-handbook/"
    },
    {
      "id": "nato-osint",
      "name": "NATO OSINT handbook",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Classic military OSINT doctrine/handbook (public copies circulate).",
      "url": "https://archive.org/search?query=NATO%20OSINT%20handbook"
    },
    {
      "id": "sans-osint",
      "name": "SANS SEC487 / OSINT resources",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Professional OSINT course family and public posters.",
      "url": "https://www.sans.org/cyber-security-courses/open-source-intelligence-gathering/"
    },
    {
      "id": "gijn",
      "name": "GIJN resource center",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Global Investigative Journalism Network guides.",
      "url": "https://gijn.org/resource/"
    },
    {
      "id": "firstdraft",
      "name": "First Draft / Information Futures Lab",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Verification of user-generated content.",
      "url": "https://firstdraftnews.org"
    },
    {
      "id": "amnesty-cel",
      "name": "Amnesty Citizen Evidence Lab",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Remote sensing and verification methodology.",
      "url": "https://citizenevidence.org"
    },
    {
      "id": "berkeley-hrc",
      "name": "Berkeley Human Rights Center",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Digital verification for human-rights investigations.",
      "url": "https://humanrights.berkeley.edu"
    },
    {
      "id": "sector035",
      "name": "Sector035 weekly OSINT",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Long-running weekly OSINT roundup.",
      "url": "https://sector035.nl"
    },
    {
      "id": "osint-curious",
      "name": "OSINT Curious",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Community tutorials and show-and-tell.",
      "url": "https://osintcurio.us"
    },
    {
      "id": "trace-labs-ctf",
      "name": "Trace Labs OSINT CTF",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Missing-person style OSINT CTFs. Ethical training ground.",
      "url": "https://www.tracelabs.org"
    },
    {
      "id": "awesome-google-dorks",
      "name": "Google dorking cheat sheets",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Operator lists (site:, filetype:, inurl:, cache:, etc.).",
      "url": "https://www.exploit-db.com/google-hacking-database"
    },
    {
      "id": "projectdiscovery-guide",
      "name": "ProjectDiscovery recon guide",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "How the PD tool family fits a recon pipeline.",
      "url": "https://docs.projectdiscovery.io"
    },
    {
      "id": "owasp-asm",
      "name": "OWASP attack surface / Amass wiki",
      "cat": "guides",
      "type": "guide",
      "status": "verified",
      "desc": "Asset discovery methodology.",
      "url": "https://github.com/owasp-amass/amass/wiki"
    },
    {
      "id": "awesome-osint",
      "name": "awesome-osint (jivoi)",
      "cat": "lists",
      "type": "guide",
      "status": "verified",
      "desc": "The big curated OSINT list.",
      "url": "https://github.com/jivoi/awesome-osint",
      "github": "jivoi/awesome-osint",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/jivoi/awesome-osint.git && cd awesome-osint"
        }
      ]
    },
    {
      "id": "osint-framework-gh",
      "name": "OSINT-Framework repo",
      "cat": "lists",
      "type": "guide",
      "status": "verified",
      "desc": "JSON mind-map source for osintframework.com.",
      "url": "https://github.com/lockfale/OSINT-Framework",
      "github": "lockfale/OSINT-Framework",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/lockfale/OSINT-Framework.git && cd OSINT-Framework && python3 -m http.server 8000"
        }
      ]
    },
    {
      "id": "awesome-recon",
      "name": "awesome-recon-tools",
      "cat": "lists",
      "type": "guide",
      "status": "verified",
      "desc": "Recon and footprinting list.",
      "url": "https://github.com/nateahess/awesome-recon-tools",
      "github": "nateahess/awesome-recon-tools",
      "install": [
        {
          "label": "git",
          "cmd": "git clone https://github.com/nateahess/awesome-recon-tools.git && cd awesome-recon-tools"
        }
      ]
    },
    {
      "id": "tracelabs-awesome",
      "name": "TraceLabs awesome-osint",
      "cat": "lists",
      "type": "guide",
      "status": "verified",
      "desc": "Missing-person oriented OSINT tools.",
      "url": "https://github.com/tracelabs/awesome-osint",
      "github": "tracelabs/awesome-osint"
    },
    {
      "id": "edwardtay-osint",
      "name": "edwardtay/awesome-OSINT",
      "cat": "lists",
      "type": "guide",
      "status": "verified",
      "desc": "360+ tools with a graveyard for dead projects.",
      "url": "https://github.com/edwardtay/awesome-OSINT",
      "github": "edwardtay/awesome-OSINT"
    },
    {
      "id": "startme-osint",
      "name": "start.me OSINT",
      "cat": "lists",
      "type": "web",
      "status": "verified",
      "desc": "Community start pages packed with OSINT bookmarks.",
      "url": "https://start.me/search/osint"
    },
    {
      "id": "osint-bookmarks",
      "name": "OSINT Combine / bookmark dumps",
      "cat": "lists",
      "type": "web",
      "status": "unverified",
      "desc": "Commercial and community bookmark collections. Quality varies.",
      "url": "https://www.osintcombine.com/tools"
    },
    {
      "id": "kali",
      "name": "Kali Linux",
      "cat": "vms",
      "type": "cli",
      "status": "verified",
      "desc": "Pentest distro; ships many recon tools.",
      "url": "https://www.kali.org/get-kali/",
      "install": [
        {
          "label": "docs",
          "cmd": "Follow kali.org VM or WSL install"
        },
        {
          "label": "metapackage",
          "cmd": "sudo apt install kali-tools-information-gathering"
        }
      ]
    },
    {
      "id": "tracelabs-vm",
      "name": "Trace Labs OSINT VM",
      "cat": "vms",
      "type": "cli",
      "status": "verified",
      "desc": "Kali remix preloaded for OSINT CTFs.",
      "url": "https://www.tracelabs.org/initiatives/osint-vm",
      "install": [
        {
          "label": "download",
          "cmd": "Get the latest OVA from the Trace Labs VM page"
        }
      ]
    },
    {
      "id": "csi-linux",
      "name": "CSI Linux",
      "cat": "vms",
      "type": "cli",
      "status": "verified",
      "desc": "Investigation-focused distro (OSINT + DFIR).",
      "url": "https://csilinux.com"
    },
    {
      "id": "tails",
      "name": "Tails",
      "cat": "vms",
      "type": "cli",
      "status": "verified",
      "desc": "Amnesic Tor-first live OS. For sensitive collection, not a tool dump.",
      "url": "https://tails.net"
    },
    {
      "id": "buscador",
      "name": "Buscador",
      "cat": "vms",
      "type": "cli",
      "status": "abandoned",
      "desc": "Classic OSINT VM. No longer maintained.",
      "url": "https://inteltechniques.com",
      "note": "Retired. Use Trace Labs VM or CSI Linux."
    },
    {
      "id": "parrot",
      "name": "Parrot OS",
      "cat": "vms",
      "type": "cli",
      "status": "verified",
      "desc": "Security distro with an OSINT metapackage.",
      "url": "https://parrotsec.org",
      "install": [
        {
          "label": "docs",
          "cmd": "Install from parrotsec.org, then sudo apt install parrot-tools-osint"
        }
      ]
    }
  ]
};
