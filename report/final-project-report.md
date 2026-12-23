# Subdomain and URL Discovery – Cybersecurity Reconnaissance

## 1. Abstract

This project explores cybersecurity reconnaissance through the identification and analysis of publicly observable assets associated with the target domain `github.com`.

The project covers passive subdomain enumeration, DNS A-record resolution, historical URL discovery, JavaScript analysis methodology and attack surface mapping.

The investigation used tools such as Subfinder, dnsx, Common Crawl, Python, jsluice and gf. The collected findings were organized into a consolidated attack surface map.

The work was conducted for educational purposes, with no exploitation or unauthorized active security testing.

## 2. Introduction

Reconnaissance is an important initial phase of cybersecurity assessment. It involves gathering information about a target to understand its publicly observable infrastructure and potential exposure.

This project demonstrates a structured reconnaissance workflow using publicly available information and instructor-approved DNS resolution.

The target selected for this project was `github.com`.

## 3. Objectives

- Understand reconnaissance scope and authorization.
- Perform passive subdomain enumeration.
- Examine DNS resolution results.
- Discover historical URLs through web archives.
- Demonstrate JavaScript analysis tools.
- Consolidate findings into an attack surface map.
- Document ethical considerations and technical limitations.

## 4. Tools and Technologies

| Tool | Purpose |
|---|---|
| Kali Linux | Testing environment |
| Subfinder v2.17.0 | Passive subdomain enumeration |
| dnsx v1.3.1 | DNS A-record resolution |
| Common Crawl | Historical URL discovery |
| Python 3 | Data processing and analysis |
| curl | Retrieving archive index data |
| jsluice | JavaScript URL extraction demonstration |
| gf | Pattern-based searching |
| Git and GitHub | Version control and project submission |

## 5. Methodology and Implementation

### Task 1 – Scope Review and Passive Subdomain Enumeration

Subfinder v2.17.0 was used to collect hostname entries associated with `github.com`.

The configured passive sources were:
- crt.sh
- Common Crawl
- RapidDNS
- Wayback Archive

The collected entries were normalized, filtered and deduplicated.

**Results:**
- Initial entries: 150
- Unique hostname entries: 150

The results were saved in the Task 1 results directory.

### Task 2 – DNS Resolution and Host Discovery

dnsx v1.3.1 was used to query DNS A records for the 150 unique hostname entries.

**Results:**

| Metric | Result |
|---|---:|
| Input hostnames | 150 |
| A-record responses | 92 |
| No A-record response | 58 |
| Observed resolution rate | 61.33% |

Additional Certificate Transparency data was examined:
- Certificate records: 1,238
- Wildcard records: 246
- Distinct name_value strings: 118
- Extracted hostname candidates: 117

An A-record response does not confirm that a web service is accessible.

### Task 3 – Archived URL Discovery

Common Crawl index `CC-MAIN-2026-51` was used to retrieve historical URL metadata.

The collected records were processed using Python to extract and deduplicate URL strings.

**Results:**

| Metric | Result |
|---|---:|
| Valid archive records | 43 |
| Unique archived URLs | 9 |
| Duplicate records | 34 |

The results included homepage, profile, repository and pull-request URLs.

The archived records represent historical data and do not confirm current URL availability.

### Task 4 – JavaScript Analysis

The archived URL data was inspected for direct JavaScript-file URLs.

The JavaScript-specific Common Crawl query returned a 504 Gateway Timeout response. No direct JavaScript source files were obtained from the target dataset.

To demonstrate the analysis workflow, a local educational JavaScript sample was created and tested using jsluice.

jsluice extracted four example strings:
- https://example.com/api
- /users/
- /api/login
- /dashboard

A custom gf pattern named `api-endpoints` was configured to search for API-related terms.

**gf results:** Three matching lines were identified.

These results came exclusively from the local educational sample and are not findings from GitHub.

### Task 5 – Attack Surface Mapping

The results from the previous tasks were consolidated into an attack surface map.

The map organizes the collected information into:
- Subdomain entries
- DNS A-record responses
- Entries without A-record responses
- Historical archived URLs
- JavaScript analysis status

A written attack surface map and a Mermaid flowchart were created to represent the findings.

## 6. Consolidated Results

| Task | Main Result |
|---|---|
| Task 1 | 150 unique hostname entries |
| Task 2 | 92 A-record responses and 58 without A-record responses |
| Task 3 | 43 archive records and 9 unique URLs |
| Task 4 | No direct target JavaScript files obtained; local tool validation completed |
| Task 5 | Consolidated attack surface map created |

## 7. Ethical Considerations

This project was conducted for educational purposes.

DNS resolution was performed with instructor approval. Passive sources were used for reconnaissance and historical data collection.

No exploitation, brute forcing, vulnerability scanning or unauthorized active testing was performed.

Discovery of an asset or URL does not imply permission to test it.

## 8. Limitations

- Passive enumeration results depend on the availability and coverage of the selected sources.
- DNS A-record responses do not establish HTTP or HTTPS accessibility.
- No A-record response does not prove that a hostname does not exist.
- Historical archive records do not confirm current availability.
- Actual GitHub JavaScript source files were not obtained for analysis.
- The attack surface map represents the collected evidence and is not a complete inventory of GitHub infrastructure.
- No vulnerabilities or security weaknesses are claimed based on the collected results.

## 9. Conclusion

This project demonstrates a structured cybersecurity reconnaissance workflow involving passive subdomain enumeration, DNS resolution, historical URL discovery, JavaScript analysis tool validation and attack surface mapping.

A total of 150 unique hostname entries, 92 DNS A-record responses and 9 unique archived URLs were documented.

The JavaScript analysis tools were validated using a local educational sample because actual target JavaScript source files were not obtained.

The final attack surface map consolidates the collected evidence and highlights the limitations of the investigation.

The project provided practical experience with reconnaissance tools, Linux command-line operations, data processing, documentation and GitHub-based project management.

## 10. Project Repository

GitHub: https://github.com/harshini1920/Subdomain-and-URL-Discovery-Recon
