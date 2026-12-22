<p align="center">
  <a href="https://yserculaste.pages.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/neofetch-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="assets/neofetch-light.svg" />
      <img alt="yser / 4ltair — monochrome Animus neofetch profile card" src="assets/neofetch-dark.svg" width="960" />
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://yserculaste.pages.dev">
    <img src="https://img.shields.io/badge/LIVE_PORTFOLIO-yserculaste.pages.dev-0a0a0a?style=flat-square&labelColor=121210" alt="Live Portfolio" />
  </a>
  <a href="https://tryhackme.com/p/4ltair">
    <img src="https://img.shields.io/badge/TRYHACKME-@4ltair-0a0a0a?style=flat-square&labelColor=121210&logo=tryhackme&logoColor=eeede8" alt="TryHackMe @4ltair" />
  </a>
  <a href="https://profile.hackthebox.com/profile/01a22138-7c17-73b8-9ba2-b6d94cf8f535">
    <img src="https://img.shields.io/badge/HACK_THE_BOX-Profile-0a0a0a?style=flat-square&labelColor=121210&logo=hackthebox&logoColor=eeede8" alt="Hack The Box Profile" />
  </a>
  <a href="https://github.com/cygnus25/the-codex">
    <img src="https://img.shields.io/badge/THE_CODEX-the--codex-0a0a0a?style=flat-square&labelColor=121210" alt="The Codex repository" />
  </a>
</p>

<p align="center">
  <sub><i>Work in the dark, document for the light — purple-team field notes pairing offensive labs with blue-team detection.</i></sub>
</p>

---

### Featured Case Studies

| Project / Write-Up | Problem | Action | Outcome |
| :--- | :--- | :--- | :--- |
| **[The Codex](https://github.com/cygnus25/the-codex)** *(Seq 01)* | Walkthroughs rarely show defender impact alongside exploitation | Built an Obsidian-to-GitHub sync pipeline + monochrome [GitHub Pages site](https://cygnus25.github.io/the-codex/) with automatic flag redaction | Auto-synced purple-team archive pairing offensive chains, SOC detections, and AMD MI300X benchmarks |
| **[LoRA Shortcut Leak Postmortem](https://cygnus25.github.io/the-codex/#soc-blue-team/amd-lora-shortcut-leak-postmortem)** | `bfloat16` LoRA on `Qwen2.5-7B` hit a suspiciously clean `100.0%` F1 / `100.0%` MITRE exact | Audited prompts in `build_dataset.py`, stripped leaking `Source:` headers, and re-split `OTRF` by unseen `.zip` capture | Exposed a `60.6`-pt MITRE drop (`100.0%` → `39.4%`) and isolated a remaining Windows-vs-Linux format confounder |
| **[Real-Data SOC Benchmarks (MI300X)](https://cygnus25.github.io/the-codex/#soc-blue-team/amd-soc-realdata-rocm)** | Synthetic-log LLM benchmarks hide real-world alert noise and schema drift | Benchmarked unquantized `Qwen2.5` (7B–72B) via vLLM on 5 public datasets (OTRF, EVTX, Loghub, SigmaHQ, SpamAssassin) | Showed synthetic `99.3%` F1 fell to `49.6%` on real single-line logs while `72B` hit `97.4%` F1 / `0/80` ham FPs |
| **[Top of the Stairs (`CVE-2025-32463`)](https://cygnus25.github.io/the-codex/#web/thm-advent-of-cyber-day-21)** | Low-privileged `bandit-hunter` shell has zero sudoers permissions (`sudo -l` denied) | Enumerated `sudo 1.9.15p5`, staged a fake chroot `nsswitch.conf` + constructor `.so`, and triggered `sudo -R` | Escalated vertically to `uid=0` and documented patching to `sudo 1.9.17p1` |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cygnus25/cygnus25/output/animus-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/cygnus25/cygnus25/output/animus-snake-light.svg" />
    <img alt="Monochrome contribution grid animation" src="https://raw.githubusercontent.com/cygnus25/cygnus25/output/animus-snake-dark.svg" />
  </picture>
</p>

---

### Certifications & Credentials

#### Cybersecurity & Networking

| Date | Credential | Issuer | Verification |
| :--- | :--- | :--- | :--- |
| Sep 2026 | Networking Foundations: Networking Basics | LinkedIn | [Verify](https://www.linkedin.com/learning/certificates/36e21b1c0e358afd23f214262bb01d12aea6d72f16c557e8d25da1ee327d8620/) |
| Jul 2026 | Complete Guide to Cybersecurity: A Practical Approach | LinkedIn | [Verify](https://www.linkedin.com/learning/certificates/131e8e1d49940a1f6e898cc181348c2b0f1ddeb201fe91e5de0904659e1108bc/) |
| Jun 2026 | IT Security Foundations: Network Security | LinkedIn | [Verify](https://www.linkedin.com/learning/certificates/063f63b5ce601df800e0429a80cfd6fa5a91a25bcf3d1e1af28e1d5fefff67a7/) |
| Jan 2026 | Network Addressing and Basic Troubleshooting | Cisco | [Verify](https://www.credly.com/badges/67ca40a3-18a2-4de9-8a17-ec8dd25a8786/linked_in_profile) |
| Jan 2026 | Networking Devices and Initial Configuration | Cisco | [Verify](https://www.credly.com/badges/4b6f83c2-da86-4ef6-9f9f-5d14bf3db5c5/linked_in_profile) |
| Dec 2025 | Network Defense | Cisco | [Verify](https://www.credly.com/badges/d533ed27-7795-4063-8c0e-510bd0770ba9/linked_in_profile) |
| Dec 2025 | Cyber Threat Management | Cisco | [Verify](https://www.credly.com/badges/156057ed-d080-4d89-a3d3-e8a8da4500d5/linked_in_profile) |
| Dec 2025 | Endpoint Security | Cisco | [Verify](https://www.credly.com/badges/b3345bc2-b259-40a9-be09-54f9cd775447/linked_in_profile) |
| Dec 2025 | Network Support and Security | Cisco | [Verify](https://www.credly.com/badges/7384996a-95a9-418e-ac10-17e0b5492cde/linked_in_profile) |
| Dec 2025 | Introduction to Cybersecurity | Cisco | [Verify](https://www.credly.com/badges/66b660a4-7528-4bb9-833e-406c471ed383/linked_in_profile) |
| Nov 2025 | Security and Connectivity Support | Cisco Networking Academy | [Verify](https://www.credly.com/badges/bb66e3a7-67f9-45e8-8e81-d6049ead8aee/public_url) |
| Nov 2025 | Networking Basics | Cisco Networking Academy | [Verify](https://www.credly.com/badges/03b5f03a-8b5a-4936-86ef-372cc3c75d5e/public_url) |

<details>
<summary><strong>Systems, Servers, Dev &amp; AI Credentials (16)</strong></summary>

| Date | Credential | Issuer | Verification |
| :--- | :--- | :--- | :--- |
| Jun 2026 | Automate Your Work with n8n (No Code Required) | LinkedIn | [Verify](https://www.linkedin.com/learning/certificates/d80ad9eaee55f68108945b154b6dc7bcfc43e3cb59da2639711f3cf4d8f04266/) |
| May 2026 | Complete Guide to C Programming Foundations | LinkedIn | [Verify](https://www.linkedin.com/learning/certificates/bb544ae7b2d98ccd734ae0a31ccf5d50dffc222c45c4ddd4fc6a4491a4e7152b/) |
| May 2026 | Git Essential Training | LinkedIn | [Verify](https://www.linkedin.com/learning/certificates/5ac91a2ceaf50116f044de238024ee45239d33b8c94cb66bb772565ec87649b8/) |
| Apr 2026 | Google Cloud Career Launchpad: Generative AI Leader Track | Google Cloud | `ID: Ao1lNmIt` |
| Apr 2026 | Prompt Design in Vertex AI Skill Badge | Google | [Verify](https://www.credly.com/badges/8cae4dfc-7a0d-4013-83ce-625c3a3f4752/linked_in_profile) |
| Jan 2026 | Information Technology Fundamentals | IBM | [Verify](https://www.credly.com/badges/0599b068-45b8-410b-bb1d-eb555bb6e2a6/linked_in_profile) |
| Dec 2025 | Introduction to IoT | Cisco | [Verify](https://www.credly.com/badges/9e606091-3957-4a9c-b36e-918d87c3dcce/linked_in_profile) |
| Nov 2025 | Operating Systems Support | Cisco Networking Academy | [Verify](https://www.credly.com/badges/354fe7b7-764e-4898-a996-c461e176cc85/public_url) |
| Nov 2025 | Hardware and Upgrade Support | Cisco Networking Academy | — |
| Oct 2025 | Operating Systems Basics | Cisco Networking Academy | [Verify](https://www.credly.com/badges/92b9a023-70f5-41d9-9c2e-ebc5314409d0/public_url) |
| 2025 | Computer Hardware Basics | Cisco Networking Academy | — |
| Apr 2025 | Setting Up Computer Servers | TESDA | `ID: RPZf34ewWh` |
| Apr 2025 | Setting Up Computer Networks | TESDA | `ID: qhRjRUmL2S` |
| Apr 2025 | Maintaining Computer Systems and Networks | TESDA | `ID: qz7e5iRRGu` |
| Apr 2025 | Installing and Configuring Computer Systems | TESDA | `ID: OBRSt250H1` |
| Apr 2025 | Introduction to CSS (Computer Systems Servicing) | TESDA | `ID: 9nqFhTjQVg` |

</details>

---

### Defensive Workbenches & AI-Security Labs

- **Sequence 02 — [`soc-detection-casework-lab`](https://github.com/cygnus25/soc-detection-casework-lab)** *(Public)* — Real Windows EVTX detection lab: 5 Sigma v2 rules compiled via `pySigma` to Sentinel KQL, Splunk SPL, and Lucene, a `98.2%` false-positive tuning benchmark across 213 real EVTX records, and 5 NIST SP 800-61 case reports.
- **Sequence 03 — [`phishing-analysis-workbench`](https://github.com/cygnus25/phishing-analysis-workbench)** *(Public)* — Offline Python stdlib `.eml` triage workbench for header auth checks (SPF, DKIM, DMARC), defanged URLs, attachment SHA-256 digests, and cautious verdicts across 170 automated checks.
- **Sequence 04 — `soc-alert-triage-workbench`** *(Private)* — Structured L1 alert investigation workflow, IOC enrichment checklist, and case prioritisation.
- **Sequence 05 — `ad-attack-path-lab`** *(Local)* — Active Directory group-membership and delegated-control path planning lab.
- **Sequence 06 — `noc-fault-triage-lab`** *(Private)* — Baseline network traffic monitoring, log inspection, and disciplined escalation hand-offs.
- **Sequence 07 — [`private-log-triage`](https://github.com/cygnus25/private-log-triage)** *(Public)* — Offline SOC log-triage benchmark across 6 open-weight LLMs (`3,840` calls on AMD Instinct MI300X, ROCm/Ollama): exposed `75%–85%` baseline log-embedded prompt-injection bypasses, lifted `qwen2.5:32b` to `99.3%` F1 / `0/20` bypass / `91.4%` MITRE match via delimiter hardening, and caught `is_maligious` schema typos (`triage.py` CLI included).
- **Sequence 08 — [`soc-realdata-rocm`](https://github.com/cygnus25/soc-realdata-rocm)** *(Public)* — Zero-synthetic SOC benchmarks (OTRF, EVTX-ATTACK-SAMPLES, Loghub, SigmaHQ, SpamAssassin) on AMD Instinct MI300X (`ROCm 10.2` + `vLLM`).
- **Sequence 09 — [`log-triage-lora-rocm`](https://github.com/cygnus25/log-triage-lora-rocm)** *(Public)* — Native `bfloat16` LoRA fine-tuning pipeline for `Qwen2.5-7B-Instruct` on real Loghub + OTRF security telemetry with leakage audit (`100.0%` → `39.4%` MITRE exact after stripping `Source:` and splitting by `.zip`).
- **Sequence 10 — [`sigma-rlvr-rocm`](https://github.com/cygnus25/sigma-rlvr-rocm)** *(Public)* — Verifiable-reward GRPO/RLVR post-training for Sigma detection rules on real Windows telemetry (`MI300X` / `ROCm 10.2`).
- **Sequence 11 — [`sigma-rocm-bench`](https://github.com/cygnus25/sigma-rocm-bench) · [`phish-triage-rocm`](https://github.com/cygnus25/phish-triage-rocm) · [`sigma-copilot-local`](https://github.com/cygnus25/sigma-copilot-local)** *(Public)* — Execution-verified Sigma YAML rule tuning, offline `.eml` hybrid phishing triage, and local Ollama + `pySigma` CLI detection copilot.
- **Sequence 12 — [`helpdesk-diagnostics-toolkit`](https://github.com/cygnus25/helpdesk-diagnostics-toolkit)** *(Public)* — Read-only Windows PowerShell endpoint diagnostics script and 5 Tier-1 ITIL/Service Desk SOP runbooks.

---

*All labs documented across my repositories were completed in authorised training environments.*
