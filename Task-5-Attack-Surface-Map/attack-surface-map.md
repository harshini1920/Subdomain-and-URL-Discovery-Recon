# Task 5 – Attack Surface Map

## 1. Target Information

- Target: github.com
- Reconnaissance type: Passive and DNS-level
- Environment: Kali Linux
- Purpose: Educational cybersecurity reconnaissance

## 2. Discovered Attack Surface

### A. Subdomain Enumeration
- Tool: Subfinder v2.17.0
- Unique hostname entries: 150
- Data sources: crt.sh, Common Crawl, RapidDNS and Wayback Archive
- Result file: Task-1-Passive-Recon/results/github/subdomains-unique.txt

### B. DNS Resolution
- Tool: dnsx v1.3.1
- Input hostnames: 150
- A-record responses: 92
- No A-record response: 58
- Observed resolution rate: 61.33%
- Result files: dns-resolved.txt and dns-unresolved.txt

### C. Archived URL Discovery
- Source: Common Crawl
- Index: CC-MAIN-2026-51
- Archive records: 43
- Unique URLs: 9
- Duplicate records: 34
- Result file: archived-urls.txt

### D. JavaScript Analysis
- Direct JavaScript URLs obtained: 0
- JavaScript-specific archive query: 504 Gateway Timeout
- jsluice and gf tested using a local educational sample.
- No actual GitHub JavaScript source was analyzed.

## 3. Attack Surface Categories

| Category | Evidence | Status |
|---|---|---|
| Subdomains | 150 unique entries | Collected |
| DNS A records | 92 responses | Resolved |
| DNS without A response | 58 entries | No A response |
| Archived URLs | 9 unique URLs | Collected |
| JavaScript files | None obtained | Not analyzed |

## 4. Observations

- Passive enumeration identified 150 unique hostname entries.
- DNS queries returned A-record responses for 92 entries.
- Historical archive data provided 9 unique URL strings.
- No direct JavaScript source files were obtained.
- The collected data provides a preliminary view of the target's publicly observable assets.

## 5. Limitations

- DNS A-record responses do not confirm web-service availability.
- Archived URLs do not establish current accessibility.
- JavaScript source analysis could not be performed on actual target files.
- No vulnerability scanning, exploitation or unauthorized active testing was performed.
- The map represents collected evidence, not a complete inventory of GitHub infrastructure.

## 6. Conclusion

The reconnaissance activities produced hostname, DNS and historical URL
information associated with github.com.

The consolidated map organizes the collected information into asset
categories and documents the limitations of the investigation.

No vulnerability or security weakness is claimed based on these results.
