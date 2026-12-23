flowchart TD
    A["Target: github.com"]

    A --> B["Task 1: Passive Subdomain Enumeration"]
    A --> C["Task 2: DNS Resolution"]
    A --> D["Task 3: Archived URL Discovery"]
    A --> E["Task 4: JavaScript Analysis"]

    B --> B1["150 unique hostnames"]
    C --> C1["92 A-record responses"]
    C --> C2["58 without A response"]
    D --> D1["43 archive records"]
    D1 --> D2["9 unique URLs"]
    E --> E1["No direct JS files obtained"]
    E --> E2["Local jsluice and gf validation"]

    B1 --> F["Consolidated Attack Surface Map"]
    C1 --> F
    C2 --> F
    D2 --> F
    E1 --> F
    E2 --> F

    F --> G["Evidence-based observations and limitations"]
