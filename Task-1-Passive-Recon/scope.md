# Task 1 – Scope Review and Passive Subdomain Enumeration

## 1. Objective
Review the authorized bug bounty scope and collect publicly available subdomain information using passive reconnaissance.

## 2. Target
- Root domain: github.com
- Wildcard scope: *.github.com
- Program: GitHub Security Bug Bounty

## 3. Exclusions
The following are excluded according to the program scope:
- blog.github.com
- community.github.com
- email.enterprise.github.com
- email.finance.github.com
- email.staging.finance.github.com
- email.support.github.com
- email.verify.github.com
- google7650dcf6146f04d8.github.com
- k1._domainkey.github.com
- k1._domainkey.mcmail.github.com
- mcmail.github.com
- resources.github.com and its subdomains
- sgmail.github.com and its subdomains
- shop.github.com
- smtp.github.com and its subdomains
- livesend.github.com

Third-party-operated services are also excluded from testing.

## 4. Permitted Methodology
- Certificate Transparency lookup using crt.sh.
- Passive subdomain enumeration using Subfinder.
- Deduplication and scope filtering.
- No exploitation, brute-force, or vulnerability testing.

## 5. Rules of Engagement
Automated tools must not generate excessive traffic. Only assets explicitly listed in the current program scope will be considered. Sensitive information will not be accessed or published.

## 6. Policy Reference
https://bounty.github.com/scope.html
https://bounty.github.com/rules

Policy reviewed: 22 December 2026.

## 7. Observation
The program permits reconnaissance within its listed scope, subject to exclusions and traffic restrictions. This project limits its collection to the github.com domain family.
