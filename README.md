# Subdomain and URL Discovery – Cybersecurity Reconnaissance

## Project Overview

This project explores the reconnaissance phase of cybersecurity through authorized and ethical security research.

The project focuses on passive subdomain enumeration, DNS resolution, historical URL discovery, JavaScript analysis methodology and attack surface mapping.

**Target Domain:** github.com

## Objectives

- Understand reconnaissance scope and authorization.
- Perform passive subdomain enumeration.
- Examine DNS A-record responses.
- Discover historical URLs using Common Crawl.
- Demonstrate JavaScript analysis tools.
- Prepare an evidence-based attack surface map.

## Tools and Technologies

- Kali Linux
- Subfinder v2.17.0
- dnsx v1.3.1
- Common Crawl Index
- Python 3
- jsluice
- gf
- curl
- Git and GitHub

## Project Tasks

### Task 1 – Passive Subdomain Enumeration
- Identified 150 unique hostname entries.
- Used Subfinder with multiple passive sources.
- Documented methodology and observations.

Status: Completed.

### Task 2 – DNS Resolution
- Examined 150 hostnames using dnsx.
- Obtained 92 A-record responses.
- Recorded 58 entries without A-record responses.
- Documented DNS results and limitations.

Status: Completed.

### Task 3 – Archived URL Discovery
- Used Common Crawl index CC-MAIN-2026-51.
- Collected 43 archive records.
- Extracted 9 unique URLs.
- Documented historical archive findings.

Status: Completed.

### Task 4 – JavaScript Analysis
- Inspected archived URL metadata.
- No direct JavaScript files were obtained from the target dataset.
- Tested jsluice and gf using a local educational JavaScript sample.
- Documented limitations.

Status: Completed with documented data limitations.

### Task 5 – Attack Surface Mapping
- Consolidated findings from Tasks 1–4.
- Created a written attack surface map.
- Created a Mermaid attack surface diagram.
- Documented observations and limitations.

Status: Completed.

## Ethical Considerations

This project was conducted for educational purposes.
DNS resolution was performed with instructor approval.
No exploitation, vulnerability scanning or unauthorized active testing was performed.

## Conclusion

The project demonstrates a reconnaissance workflow using passive data collection, DNS resolution, historical archive analysis and attack surface mapping.

All findings are limited to the datasets and methods documented in the individual tasks.
