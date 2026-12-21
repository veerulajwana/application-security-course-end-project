# Application Security Course-End Project

This repository contains a complete vulnerability-assessment course-end project for a simulated web application environment.

## Deliverables

- [Course_End_Project_Report.pdf](Course_End_Project_Report.pdf) — 17-page project report
- [Course_End_Project_Screenshots.pptx](Course_End_Project_Screenshots.pptx) — presentation with all evidence screenshots and explanations
- [report.html](report.html) — editable HTML version of the report
- [assets/](assets/) — extracted evidence screenshots

## Project Summary

The project demonstrates an authorized, controlled vulnerability assessment workflow:

1. Import and deploy the VulnVMa.ova virtual machine.
2. Configure an isolated VirtualBox network.
3. Record the target IP (`10.0.2.5`).
4. Perform reconnaissance with Nmap, directory enumeration, browser inspection, and OWASP ZAP.
5. Inspect application source, configuration pages, and HTTP traffic with Burp Suite.
6. Recover and document the planted flags.
7. Explain security impact and recommend remediation and retesting.

## Recovered Flags

| Flag | Source |
|---|---|
| `337631bfdec053e0833f8848aad8c3c3` | Admin page source |
| `930f04eb6ff0eb864b2157dd2aa048c6` | `robots.txt` |
| `88615e277ae89ad96a4a365a9a854740` | PHP configuration page |
| `0b318db8f0d5b38c6d38ede5e2af71c3` | Burp Suite response |

## Tools Used

- Kali Linux
- VirtualBox
- Nmap
- dirb / dirbuster
- Burp Suite
- OWASP ZAP
- Browser developer/source tools

## Rebuild the Deliverables

Install dependencies:

```powershell
npm.cmd install
```

Build the report:

```powershell
node build-report.js
```

Build the presentation:

```powershell
node build-presentation.js
```

## Safety and Scope

The assessment is limited to the supplied CTF environment. The report distinguishes verified screenshot evidence from follow-up hypotheses such as SQL injection. No real user data or production systems are involved.
