# Task 4 – JavaScript Analysis

## 1. Objective
To identify JavaScript resources associated with the target domain
github.com and demonstrate JavaScript analysis using jsluice and gf.

## 2. Target
- Domain: github.com
- Data source: Common Crawl
- Analysis type: Passive archive analysis and local tool validation

## 3. Tools Used
- Common Crawl Index: Archived URL metadata
- jsluice: JavaScript URL and endpoint extraction
- gf: Pattern-based searching
- Python: JSON Lines inspection and processing

## 4. Methodology
1. Reviewed the archived URL list generated in Task 3.
2. Checked the collected URLs for JavaScript file extensions.
3. Inspected the 43 Common Crawl records for URL, MIME type and timestamp.
4. Attempted a Common Crawl query for JavaScript URLs.
5. Validated jsluice using a locally created educational JavaScript sample.
6. Recorded the findings and limitations.

## 5. Results

### Common Crawl archive inspection
- Total archive records inspected: 43
- text/html records: 42
- application/json records: 1
- Direct JavaScript-file URLs identified: 0

The Common Crawl query specifically targeting JavaScript URLs returned
a 504 Gateway Timeout response.

### jsluice validation
jsluice was tested on a locally created educational JavaScript sample.
It extracted the following example strings:
- https://example.com/api
- /users/
- /api/login
- /dashboard

These are sample results and are not findings from github.com.

### gf validation
A custom gf pattern named `api-endpoints` was created with the
following search terms: api, endpoint, login and dashboard.

The pattern was executed against the jsluice output generated from
the local educational JavaScript sample.

Result: 3 matching lines were identified:
- https://example.com/api
- /api/login
- /dashboard

These are results from the local educational sample and are not
findings from github.com.

## 6. Limitations
- The collected Common Crawl index records contain metadata, not archived
  HTML or JavaScript response bodies.
- No JavaScript source files from github.com were obtained.
- The JavaScript-specific Common Crawl query timed out.
- The local sample does not represent the target website.
- No live crawling, exploitation or active testing was performed.

## 7. Conclusion
The available archived metadata did not provide JavaScript source files
for analysis. jsluice was validated using a local educational sample.
The task demonstrates the analysis workflow while clearly documenting
the limitations of the collected target data.
