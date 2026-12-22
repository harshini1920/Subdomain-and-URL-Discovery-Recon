# Task 2 – DNS Resolution and Host Discovery

## 1. Objective

To examine the DNS resolution status of hostnames discovered during passive reconnaissance and identify entries returning IPv4 A records.

## 2. Target Information

- Target domain: github.com
- Operating System: Kali Linux
- DNS tool: dnsx v1.3.1
- DNS record type: A (IPv4)
- Input dataset: 150 unique Subfinder hostname entries

## 3. Methodology

1. Prepared the 150 unique hostname entries collected in Task 1.
2. Installed and verified dnsx v1.3.1.
3. Queried A records using dnsx.
4. Saved successful A-record responses in `dns-resolved.txt`.
5. Compared the input list with the resolved results.
6. Saved the remaining entries in `dns-unresolved.txt`.
7. Verified that the two lists had no overlapping entries.

## 4. DNS Resolution Results

| Metric | Result |
|---|---:|
| Input hostnames | 150 |
| A-record responses | 92 |
| No A-record response | 58 |
| Resolution rate | 61.33% |
| No-response rate | 38.67% |

Resolution rate:

(92 / 150) × 100 = 61.33%

## 5. Passive Certificate Data Analysis

The existing CRT.sh Certificate Transparency dataset was also analyzed.

| Metric | Result |
|---|---:|
| Certificate records | 1,238 |
| Records containing wildcard names | 246 |
| Distinct name_value strings | 118 |
| Extracted hostname candidates | 117 |

The extracted candidates were saved separately in `crtsh-hostname-candidates.txt`.

## 6. Observations

- 92 input hostnames returned A-record responses during the DNS query.
- 58 hostnames did not return A-record responses.
- The resolved and unresolved lists had no overlapping entries.
- Certificate-derived hostname candidates were kept separate from DNS-resolution results.

## 7. Limitations

- An A-record response does not confirm that a web service is accessible.
- No A-record response does not prove that a hostname is nonexistent.
- Other DNS record types were not tested.
- Results reflect the DNS responses observed during the query.
- No vulnerability scanning or exploitation was performed.

## 8. Conclusion

DNS A-record resolution was performed on 150 discovered hostnames using dnsx v1.3.1.

A total of 92 hostnames returned A-record responses, giving an observed resolution rate of 61.33%. The remaining 58 did not return A-record responses during the query.

The results provide a DNS-level view of the discovered hostname dataset and do not establish HTTP/HTTPS accessibility or vulnerability status.
