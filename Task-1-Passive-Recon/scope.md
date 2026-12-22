# Task 1 – Scope Review and Passive Subdomain Enumeration

## 1. Objective
To perform academic passive reconnaissance and identify publicly available subdomain information using Certificate Transparency data and Subfinder.

## 2. Target Selection
- Target domain: github.com
- Domain selected for: UNLOX Minor Project
- Target selection basis: Publicly available domain
- Tool: Subfinder v2.17.0

Note: This is an academic reconnaissance exercise, not a claim of participation in GitHub's Bug Bounty Program.

## 3. Methodology
The following passive reconnaissance activities were performed:

- Certificate Transparency source lookup.
- Passive subdomain enumeration using Subfinder.
- Collection from crt.sh, Common Crawl, RapidDNS and Wayback Archive.
- Normalization of discovered hostnames.
- Deduplication of results.
- Domain-boundary validation.

## 4. Tools Used
- Kali Linux
- Subfinder v2.17.0
- crt.sh
- Linux command-line utilities

## 5. Testing Limitations
- No exploitation was performed.
- No vulnerability testing was performed.
- No brute-force enumeration was performed.
- No active scanning or crawling is assumed to be authorized.
- Third-party-operated services are not considered authorized targets.
- Publicly discovered hostnames are not automatically treated as approved testing targets.

## 6. Policy References
GitHub Bug Bounty Scope:
https://bounty.github.com/scope

GitHub Bug Bounty Rules:
https://bounty.github.com/rules

GitHub Acceptable Use Policies:
https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies

Policy references reviewed: 22 December 2026.

## 7. Initial Observation
Subfinder discovered 150 hostname entries associated with github.com using four passive sources.

After normalization, deduplication and domain-boundary validation, 150 unique entries remained.

These results represent passive discovery findings. They do not establish that the discovered hosts are live, owned by GitHub, or authorized for further testing.
