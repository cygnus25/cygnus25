<p align="center">
  <a href="https://cygnus25.github.io/security-writeups/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg" />
      <img alt="yser — Networks & Cybersecurity · Auckland NZ" src="assets/banner-dark.svg" width="960" />
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://cygnus25.github.io/security-writeups/">
    <img src="https://img.shields.io/badge/LIVE_PORTFOLIO-cygnus25.github.io-0a0a0a?style=flat-square&labelColor=121210" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/cygnus25/security-writeups">
    <img src="https://img.shields.io/badge/WRITE--UPS-security--writeups-0a0a0a?style=flat-square&labelColor=121210" alt="security-writeups repository" />
  </a>
  <!-- Optional: add TryHackMe / LinkedIn badges here once public handles are set -->
</p>

---

### Focus

Based in **Auckland NZ**, building practical capability across **SOC alert triage, web exploitation, and IT operations** toward entry-level security analyst and junior security roles. Every offensive lab is documented as an attack-and-defence case study: reproducing the issue, mapping it to **OWASP / CWE / MITRE ATT&CK**, and writing concrete detection and hardening steps.

---

### Featured Work

| Project / Case Study | Problem | Action | Outcome |
| :--- | :--- | :--- | :--- |
| **[security-writeups](https://github.com/cygnus25/security-writeups)** | Walkthroughs rarely show defender impact alongside exploitation | Built an Obsidian-to-GitHub sync pipeline + monochrome [GitHub Pages site](https://cygnus25.github.io/security-writeups/) with automatic flag redaction | 8 published TryHackMe notes pairing attack paths with SOC detection rules |
| **[Wareville Watch (SOC & SIEM)](https://cygnus25.github.io/security-writeups/#soc-blue-team/thm-wareville-watch)** | Town blackout triggers noisy alerts across host and network log sources | Correlated SIEM timelines, closed benign scheduled checks, and isolated an unapproved outbound lead | Escalated `GRID-TRAIN-01` via an evidence-only L1 shift hand-off (NIST SP 800-61) |
| **[Wareville Incident Review Portal](https://cygnus25.github.io/security-writeups/#web/thm-wareville-incident-review-portal)** | Token-issuance workflow passes sequential checks but fails under concurrency | Fired parallel `POST` requests with Python `ThreadPoolExecutor` to expose a TOCTOU window | Documented atomic conditional updates, row locking, and `UNIQUE` constraints (`CWE-367`) |
| **[Hidden Deep Into My Heart](https://cygnus25.github.io/security-writeups/#web/thm-hidden-deep-into-my-heart)** | Root web scan stalls after finding `/robots.txt` and an empty route | Audited `robots.txt` comments for credentials and ran recursive `gobuster` enumeration | Uncovered `/administrator`, verified access (`CWE-522`), and mapped `404`-spike alerts |

---

### Domains & Tooling

| Domain | Practice & Tools |
| :--- | :--- |
| **Blue Team & SOC** | SIEM log analysis, L1 alert triage, timeline reconstruction, shift hand-offs, NIST SP 800-61 / 800-92, Active Directory basics |
| **Web Recon & AppSec** | `gobuster`, `ffuf`, Browser DevTools (`Fetch/XHR`), SQL injection (Union / Boolean / Time-based), TOCTOU concurrency testing, OWASP Top 10 & LLM Top 10 |
| **Scripting & OSINT** | Python (`requests`, `ThreadPoolExecutor`), PowerShell, Bash, `exiftool`, SOCMINT pivoting |

---

### Defensive Workbenches *(Local / Preparing for Release)*

- **`soc-alert-triage-workbench`** — Structured L1 alert investigation workflow, IOC enrichment checklist, and case prioritisation.
- **`phishing-analysis-workbench`** — Email header authentication checks (SPF, DKIM, DMARC), IOC extraction, and attachment triage.
- **`ad-attack-path-lab`** — Active Directory account lifecycle operations, permission auditing, and Windows AD security fundamentals.
- **`noc-fault-triage-lab`** — Baseline network traffic monitoring, log inspection, and disciplined escalation hand-offs.

---

*All labs documented across my repositories were completed in authorised training environments.*
