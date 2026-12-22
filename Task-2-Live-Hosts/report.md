# Task 2 – DNS Resolution and Host Discovery

1. Objective

The objective of this task was to examine hostname information collected during passive reconnaissance and prepare for DNS resolution analysis.

2. Target Information

- Target domain: github.com
- Operating System: Kali Linux
- DNS Tool Installed: dnsx v1.3.1
- Primary Input: 150 unique Subfinder hostname entries
- Supplementary Data Source: crt.sh

3. Input Dataset

The 150 unique hostname entries obtained during Task 1 were copied into:

`results/github/subdomains.txt`

This dataset was retained as the primary input for the DNS-resolution stage.

4. Passive Certificate Data Analysis

The existing Certificate Transparency JSON dataset from crt.sh was analyzed using Python.

# Analysis Results

| Metric | Result |
|---|---:|
| Total certificate records | 1,238 |
| Records containing wildcard names | 246 |
| Distinct name_value strings | 118 |
| Extracted hostname candidates | 117 |

Processing Method

1. Loaded certificate records from the JSON file.
2. Extracted the name_value fields.
3. Split multiple names into individual entries.
4. Converted hostnames to lowercase.
5. Removed trailing dots.
6. Removed wildcard prefixes.
7. Retained entries ending in github.com.
8. Removed duplicate hostname candidates.

The resulting 117 hostname candidates were saved in:

`results/github/crtsh-hostname-candidates.txt`
5. Tools Used

- dnsx v1.3.1 – Installed and verified; DNS resolution was not performed.
- Python 3 – Used to process Certificate Transparency records.
- crt.sh – Source of previously collected Certificate Transparency data.
- Linux command-line utilities – Used for file preparation and verification.

6. Findings

- The Subfinder dataset contained 150 unique hostname entries.
- The CRT.sh dataset contained 1,238 certificate records.
- Processing the CRT.sh records produced 117 hostname candidates.
- Certificate-derived hostname candidates are not proof of current DNS resolution.
- The presence of a hostname in a certificate record does not establish that its associated web service is accessible.

7. Limitations

- DNS resolution was not performed.
- Live web-host probing was not performed.
- No vulnerability scanning or exploitation was performed.
- Certificate Transparency records may contain historical or expired certificate information.
- Publicly discovered hostnames are not automatically authorized testing targets.

8. Conclusion

Task 2 established a prepared DNS-analysis workflow and examined supplementary passive hostname information from Certificate Transparency records.

The 150 Subfinder entries and 117 CRT.sh-derived hostname candidates were preserved as separate datasets.

Actual DNS resolution and live-host verification remain pending appropriate authorization.

