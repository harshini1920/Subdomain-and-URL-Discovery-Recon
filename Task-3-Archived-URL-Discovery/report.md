# Task 3 – Archived URL Discovery

## 1. Objective
To identify previously archived URLs associated with the target domain github.com using publicly available web archive data.

## 2. Target Information
- Target Domain: github.com
- Data Source: Common Crawl
- Index Used: CC-MAIN-2026-51
- Operating System: Kali Linux
- Collection Method: Common Crawl CDX Index API

## 3. Tools Used
- curl
- Python 3.13.9
- Common Crawl CDX Index API

## 4. Methodology
1. Retrieved the available Common Crawl index information.
2. Selected CC-MAIN-2026-51.
3. Queried the index for github.com using domain matching.
4. Filtered records with archived HTTP status 200.
5. Saved the returned JSON Lines data.
6. Used Python to extract URL fields.
7. Removed duplicate URL strings.
8. Saved the unique archived URLs for further analysis.

## 5. Results

| Measurement | Result |
|---|---:|
| Valid archive records | 43 |
| Unique archived URLs | 9 |
| Duplicate records | 34 |

The results included GitHub homepage, profile and repository-related URLs.

## 6. Observations
- Multiple archive records referred to the same URL.
- Deduplication reduced 43 records to 9 unique URL strings.
- The selected Common Crawl index provided historical capture information.
- The archived HTTP status does not establish current URL availability.

## 7. Limitations
- Results are limited to the selected Common Crawl index and query.
- The query was limited to 1000 records.
- Historical archive records do not confirm current accessibility.
- No live crawling, vulnerability scanning or exploitation was performed.
- Discovery of a URL does not imply authorization to test it.

## 8. Conclusion
Archived URL discovery was performed using the Common Crawl CDX Index API. A total of 43 valid archive records were collected, resulting in 9 unique URL strings after deduplication. The results provide historical URL information for further passive reconnaissance.
