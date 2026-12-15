<p align="center">
  <a href="https://cygnus25.github.io/security-writeups/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/neofetch-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="assets/neofetch-light.svg" />
      <img alt="yser / 4ltair — monochrome Animus neofetch profile card" src="assets/neofetch-dark.svg" width="960" />
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://cygnus25.github.io/security-writeups/">
    <img src="https://img.shields.io/badge/LIVE_PORTFOLIO-cygnus25.github.io-0a0a0a?style=flat-square&labelColor=121210" alt="Live Portfolio" />
  </a>
  <a href="https://tryhackme.com/p/4ltair">
    <img src="https://img.shields.io/badge/TRYHACKME-@4ltair-0a0a0a?style=flat-square&labelColor=121210&logo=tryhackme&logoColor=eeede8" alt="TryHackMe @4ltair" />
  </a>
  <a href="https://profile.hackthebox.com/profile/01a22138-7c17-73b8-9ba2-b6d94cf8f535">
    <img src="https://img.shields.io/badge/HACK_THE_BOX-Profile-0a0a0a?style=flat-square&labelColor=121210&logo=hackthebox&logoColor=eeede8" alt="Hack The Box Profile" />
  </a>
  <a href="https://github.com/cygnus25/security-writeups">
    <img src="https://img.shields.io/badge/WRITE--UPS-security--writeups-0a0a0a?style=flat-square&labelColor=121210" alt="security-writeups repository" />
  </a>
</p>

<p align="center">
  <sub><i>Work in the dark, document for the light — offensive labs paired with blue-team detection.</i></sub>
</p>

<p align="center">
  <a href="https://tryhackme.com/p/4ltair">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cygnus25/cygnus25/thm-badge/thm-badge-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/cygnus25/cygnus25/thm-badge/thm-badge-light.png" />
      <img alt="TryHackMe live profile badge for 4ltair" src="https://raw.githubusercontent.com/cygnus25/cygnus25/thm-badge/thm-badge-dark.png" width="360" />
    </picture>
  </a>
</p>

---

### Featured Case Studies

| Project / Write-Up | Problem | Action | Outcome |
| :--- | :--- | :--- | :--- |
| **[security-writeups](https://github.com/cygnus25/security-writeups)** *(Seq 01)* | Walkthroughs rarely show defender impact alongside exploitation | Built an Obsidian-to-GitHub sync pipeline + monochrome [GitHub Pages site](https://cygnus25.github.io/security-writeups/) with automatic flag redaction | 8 published TryHackMe notes pairing attack paths with SOC detection rules |
| **[Wareville Watch (SOC & SIEM)](https://cygnus25.github.io/security-writeups/#soc-blue-team/thm-wareville-watch)** | Town blackout triggers noisy alerts across host and network log sources | Correlated SIEM timelines, closed benign scheduled checks, and isolated an unapproved outbound lead | Escalated `GRID-TRAIN-01` via an evidence-only L1 shift hand-off (NIST SP 800-61) |
| **[Wareville Incident Review Portal](https://cygnus25.github.io/security-writeups/#web/thm-wareville-incident-review-portal)** | Token-issuance workflow passes sequential checks but fails under concurrency | Fired parallel `POST` requests with Python `ThreadPoolExecutor` to expose a TOCTOU window | Documented atomic conditional updates, row locking, and `UNIQUE` constraints (`CWE-367`) |
| **[Hidden Deep Into My Heart](https://cygnus25.github.io/security-writeups/#web/thm-hidden-deep-into-my-heart)** | Root web scan stalls after finding `/robots.txt` and an empty route | Audited `robots.txt` comments for credentials and ran recursive `gobuster` enumeration | Uncovered `/administrator`, verified access (`CWE-522`), and mapped `404`-spike alerts |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cygnus25/cygnus25/output/animus-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/cygnus25/cygnus25/output/animus-snake-light.svg" />
    <img alt="Monochrome contribution grid animation" src="https://raw.githubusercontent.com/cygnus25/cygnus25/output/animus-snake-dark.svg" />
  </picture>
</p>

---

### Defensive Workbenches *(Local / Preparing for Release)*

- **Sequence 02 — `soc-alert-triage-workbench`** — Structured L1 alert investigation workflow, IOC enrichment checklist, and case prioritisation.
- **Sequence 03 — `phishing-analysis-workbench`** — Email header authentication checks (SPF, DKIM, DMARC), IOC extraction, and attachment triage.
- **Sequence 04 — `ad-attack-path-lab`** — Active Directory account lifecycle operations, permission auditing, and Windows AD security fundamentals.
- **Sequence 05 — `noc-fault-triage-lab`** — Baseline network traffic monitoring, log inspection, and disciplined escalation hand-offs.

---

*All labs documented across my repositories were completed in authorised training environments.*
