const fs = require('fs');
const path = require('path');

const screenshot = name => `assets/${name}`;

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Conducting Vulnerability Assessment and Penetration Testing</title>
  <style>
    :root {
      --navy: #10253f;
      --blue: #1d64c0;
      --pale: #eef5fb;
      --grey: #4e5968;
      --red: #c43d3d;
      --green: #238a5b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: #1e2631;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11pt;
      line-height: 1.48;
    }
    @page {
      size: A4;
      margin: 18mm 17mm 19mm 17mm;
      @bottom-center {
        content: "Course-End Project • Page " counter(page);
        color: #637080;
        font-size: 9pt;
      }
    }
    .page {
      break-after: page;
      min-height: 248mm;
      position: relative;
    }
    .page:last-child { break-after: auto; }
    .cover {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 258mm;
      padding: 25mm 15mm;
      background: linear-gradient(135deg, #10253f 0%, #1d64c0 68%, #69a5ed 100%);
      color: white;
    }
    .cover .eyebrow {
      font-size: 12pt;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      opacity: .85;
    }
    .cover h1 {
      margin: 18mm 0 8mm;
      max-width: 155mm;
      font-size: 27pt;
      line-height: 1.15;
    }
    .cover .subtitle {
      max-width: 145mm;
      font-size: 14pt;
      opacity: .95;
    }
    .cover .meta {
      margin-top: 32mm;
      padding-top: 8mm;
      border-top: 1px solid rgba(255,255,255,.55);
      width: 145mm;
      font-size: 11pt;
    }
    h1, h2, h3 { color: var(--navy); }
    h2 {
      margin: 0 0 6mm;
      padding-bottom: 3mm;
      border-bottom: 2px solid var(--blue);
      font-size: 20pt;
    }
    h3 {
      margin: 7mm 0 3mm;
      font-size: 13pt;
    }
    p { margin: 0 0 4mm; }
    ul, ol { margin: 2mm 0 5mm; padding-left: 7mm; }
    li { margin-bottom: 2mm; }
    .lead {
      font-size: 12.5pt;
      color: #334b64;
    }
    .callout {
      margin: 5mm 0;
      padding: 4mm 5mm;
      border-left: 4px solid var(--blue);
      background: var(--pale);
    }
    .warning {
      border-left-color: var(--red);
      background: #fff1f1;
    }
    .success {
      border-left-color: var(--green);
      background: #effaf4;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 4mm 0 6mm;
      font-size: 9.5pt;
    }
    th {
      color: white;
      background: var(--navy);
      text-align: left;
    }
    th, td {
      padding: 2.6mm 2.5mm;
      border: 1px solid #ccd5df;
      vertical-align: top;
    }
    tr:nth-child(even) td { background: #f6f8fb; }
    code {
      font-family: Consolas, "Courier New", monospace;
      font-size: 9pt;
      background: #edf1f5;
      padding: .2mm .8mm;
      border-radius: 2px;
    }
    pre {
      margin: 3mm 0 5mm;
      padding: 4mm;
      overflow: hidden;
      color: #f5f7fa;
      background: #172331;
      border-radius: 4px;
      font-family: Consolas, "Courier New", monospace;
      font-size: 8.5pt;
      line-height: 1.42;
      white-space: pre-wrap;
    }
    .tag {
      display: inline-block;
      margin-right: 2mm;
      padding: 1mm 2.4mm;
      color: white;
      background: var(--blue);
      border-radius: 9px;
      font-size: 8.5pt;
      font-weight: bold;
    }
    .tag.high { background: #b43636; }
    .tag.medium { background: #b06e12; }
    .evidence {
      margin: 5mm 0 7mm;
      padding: 4mm;
      border: 1px solid #c9d4df;
      background: #fff;
      page-break-inside: avoid;
    }
    .evidence img {
      display: block;
      width: 100%;
      max-height: 122mm;
      object-fit: contain;
      border: 1px solid #c8d2dc;
      background: #eef1f4;
    }
    .evidence .caption {
      margin-top: 3mm;
      color: #4b5866;
      font-size: 9.5pt;
    }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6mm;
    }
    .mini {
      padding: 4mm;
      background: #f5f8fb;
      border: 1px solid #d6dee7;
    }
    .toc {
      display: grid;
      grid-template-columns: 10mm 1fr 12mm;
      gap: 2mm 3mm;
      align-items: baseline;
      margin-top: 5mm;
    }
    .toc .num { color: var(--blue); font-weight: bold; }
    .toc .title { font-weight: bold; }
    .toc .page-no { text-align: right; color: #637080; }
    .small { font-size: 9pt; color: #596575; }
    .signature {
      margin-top: 18mm;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15mm;
    }
    .signature div {
      padding-top: 3mm;
      border-top: 1px solid #596575;
      color: #596575;
    }
  </style>
</head>
<body>
  <section class="cover page">
    <div class="eyebrow">Application Security • Vulnerability Management • Cyber Resilience</div>
    <h1>Conducting Vulnerability Assessment and Penetration Testing on a Simulated Web Application Environment</h1>
    <div class="subtitle">Course-End Project Report</div>
    <div class="meta">
      <b>Project objective:</b> Deploy a vulnerable CTF box, perform reconnaissance, assess web application weaknesses, recover the planted flags, document the evidence, and recommend remediation.<br><br>
      <b>Prepared on:</b> 21 December 2026<br>
      <b>Submission details:</b> Student / team name and roll number can be added before submission.
    </div>
  </section>

  <section class="page">
    <h2>Table of Contents</h2>
    <div class="toc">
      <div class="num">01</div><div class="title">Project Overview and Objective</div><div class="page-no">3</div>
      <div class="num">02</div><div class="title">Scope, Ethics, and Methodology</div><div class="page-no">4</div>
      <div class="num">03</div><div class="title">Environment and Toolchain</div><div class="page-no">5</div>
      <div class="num">04</div><div class="title">Task 1 — Deploy the Vulnerable VM</div><div class="page-no">6</div>
      <div class="num">05</div><div class="title">Task 2 — Configure Network and Record IP</div><div class="page-no">7</div>
      <div class="num">06</div><div class="title">Task 3 — Reconnaissance</div><div class="page-no">8</div>
      <div class="num">07</div><div class="title">Task 4 — Vulnerability Assessment</div><div class="page-no">9</div>
      <div class="num">08</div><div class="title">Evidence Screenshots and Explanations</div><div class="page-no">10</div>
      <div class="num">09</div><div class="title">Findings, Risk, and Remediation</div><div class="page-no">14</div>
      <div class="num">10</div><div class="title">Conclusion and References</div><div class="page-no">17</div>
    </div>
    <div class="callout">
      <b>Evidence note:</b> The supplied problem statement contains four output screenshots. This report reproduces those screenshots exactly and explains each observed finding. Commands for deployment and reconnaissance are included as an execution guide; they are not represented as screenshots because the source PDF does not contain them.
    </div>
  </section>

  <section class="page">
    <h2>1. Project Overview and Objective</h2>
    <p class="lead">The project simulates a pre-launch security assessment of a FinTech web application. The goal is to identify weaknesses in a controlled CTF environment, recover hidden flags, document evidence, and recommend fixes without using real customer data.</p>

    <h3>Business scenario</h3>
    <p>A FinTech company plans to launch a web application for personal-finance management. Before launch, authorized ethical hackers test a simulated version to identify weaknesses that could expose sensitive information. Hidden flags represent critical information, so the exercise remains safe and controlled.</p>

    <h3>Learning objectives</h3>
    <ul>
      <li>Import and deploy a vulnerable virtual machine in VirtualBox.</li>
      <li>Configure an isolated network and identify the target IP address.</li>
      <li>Use Nmap, directory enumeration, Burp Suite, and manual browser techniques for reconnaissance.</li>
      <li>Recognize information disclosure and configuration weaknesses.</li>
      <li>Capture evidence, explain impact, and propose remediation and retesting.</li>
    </ul>

    <h3>Success criteria</h3>
    <table>
      <tr><th>Criterion</th><th>Expected result</th></tr>
      <tr><td>Deployment</td><td>VulnVMa.ova is imported and boots successfully.</td></tr>
      <tr><td>Network</td><td>Target IP is recorded; tester can reach the web service.</td></tr>
      <tr><td>Reconnaissance</td><td>Open ports, services, directories, and configuration endpoints are identified.</td></tr>
      <tr><td>Assessment</td><td>Evidence is collected and the planted flags are documented.</td></tr>
      <tr><td>Reporting</td><td>Findings include risk, impact, remediation, and verification steps.</td></tr>
    </table>
  </section>

  <section class="page">
    <h2>2. Scope, Ethics, and Methodology</h2>
    <h3>Authorization and safety</h3>
    <div class="callout warning">
      <b>Authorization boundary:</b> Test only the supplied CTF VM and the IP address assigned to it. Do not scan or attack systems outside the exercise environment.
    </div>
    <p>The test is non-destructive and uses synthetic flags. A tester should avoid denial-of-service, destructive payloads, real credentials, and data exfiltration. Evidence is stored only for the project report.</p>

    <h3>Assessment methodology</h3>
    <ol>
      <li><b>Prepare:</b> Import the VM, configure networking, and confirm connectivity.</li>
      <li><b>Discover:</b> Use Nmap to identify open ports and service versions.</li>
      <li><b>Enumerate:</b> Use directory brute-forcing and browser requests to locate exposed files and endpoints.</li>
      <li><b>Analyze:</b> Inspect responses, headers, source code, configuration files, and application behavior.</li>
      <li><b>Validate:</b> Repeat a finding with a simple, safe request and capture evidence.</li>
      <li><b>Report:</b> Record the exact path, evidence, impact, severity, remediation, and re-test plan.</li>
    </ol>

    <h3>What the supplied evidence proves</h3>
    <table>
      <tr><th>Evidence</th><th>Verified finding</th><th>Not proved by the screenshot</th></tr>
      <tr><td>robots.txt</td><td>Flag 2 is exposed in a public robots.txt response.</td><td>Server-side compromise or database access.</td></tr>
      <tr><td>PHP configuration</td><td>Flag 5 is exposed through a public configuration page.</td><td>Remote code execution.</td></tr>
      <tr><td>View source</td><td>Flag 1 is embedded in the admin login page source.</td><td>Valid administrator credentials.</td></tr>
      <tr><td>Burp response</td><td>Flag 6 appears in an intercepted HTTP response body.</td><td>A specific SQL injection payload or database exploitation.</td></tr>
    </table>
  </section>

  <section class="page">
    <h2>3. Environment and Toolchain</h2>
    <div class="two-col">
      <div class="mini">
        <h3>Target environment</h3>
        <ul>
          <li><b>Virtualization:</b> Oracle VirtualBox</li>
          <li><b>Target image:</b> VulnVMa.ova</li>
          <li><b>Observed target IP:</b> 10.0.2.5</li>
          <li><b>Observed web service:</b> Apache / PHP</li>
          <li><b>Observed PHP version:</b> 7.4.30</li>
        </ul>
      </div>
      <div class="mini">
        <h3>Tester environment</h3>
        <ul>
          <li><b>Operating system:</b> Kali Linux</li>
          <li><b>Proxy:</b> Burp Suite Community Edition</li>
          <li><b>Reconnaissance:</b> Nmap</li>
          <li><b>Enumeration:</b> dirb / dirbuster</li>
          <li><b>Automation:</b> OWASP ZAP</li>
        </ul>
      </div>
    </div>

    <h3>Industry relevance</h3>
    <table>
      <tr><th>Tool</th><th>Purpose in this project</th></tr>
      <tr><td>Kali Linux</td><td>Provides a preconfigured penetration-testing toolset.</td></tr>
      <tr><td>VirtualBox</td><td>Creates an isolated VM boundary for safe testing.</td></tr>
      <tr><td>Nmap</td><td>Discovers live hosts, open ports, service names, and versions.</td></tr>
      <tr><td>dirb / dirbuster</td><td>Enumerates hidden directories and files using wordlists.</td></tr>
      <tr><td>Burp Suite</td><td>Intercepts, inspects, and repeats HTTP requests and responses.</td></tr>
      <tr><td>OWASP ZAP</td><td>Automates discovery and vulnerability checks.</td></tr>
    </table>
  </section>

  <section class="page">
    <h2>4. Task 1 — Deploy the Vulnerable VM</h2>
    <p><b>Objective:</b> Import the supplied VulnVMa.ova image and boot it inside VirtualBox.</p>
    <h3>Procedure</h3>
    <ol>
      <li>Open VirtualBox and select <b>File → Import Appliance</b>.</li>
      <li>Choose the downloaded <code>VulnVMa.ova</code> file.</li>
      <li>Review CPU, RAM, disk, and network settings. Keep the VM isolated from production networks.</li>
      <li>Complete the import and start the VM.</li>
      <li>Confirm that the VM boots and that a web service is available.</li>
    </ol>

    <h3>Command-line alternative</h3>
    <pre>VBoxManage import "C:\\path\\to\\VulnVMa.ova"
VBoxManage startvm "VulnVMa" --type=headless
VBoxManage showvminfo "VulnVMa"</pre>

    <h3>Validation checklist</h3>
    <ul>
      <li>VM status is <b>Running</b>.</li>
      <li>No production interfaces are attached.</li>
      <li>VM guest is reachable from the Kali tester through the selected private network.</li>
      <li>Web requests return a page or a recognizable HTTP status.</li>
    </ul>
    <div class="callout">
      <b>Reference:</b> The problem statement maps this task to <b>Lesson_01</b>. The source PDF supplies the OVA link as <code>https://shorturl.at/3uJlM</code>.
    </div>
  </section>

  <section class="page">
    <h2>5. Task 2 — Configure Network and Record IP</h2>
    <p><b>Objective:</b> Place the tester and target in an isolated network, confirm connectivity, and record the target IP.</p>
    <h3>Recommended network configuration</h3>
    <p>For a controlled lab, use VirtualBox <b>Host-only Adapter</b> or an isolated internal network. Use <b>NAT</b> only if the VM needs a temporary route to download required packages. Do not bridge directly to a production network.</p>

    <h3>Identify the IP</h3>
    <pre>ip addr show
ip route
ping -c 3 &lt;target-ip&gt;
curl -I http://&lt;target-ip&gt;/</pre>

    <div class="callout success">
      <b>Observed target:</b> The supplied screenshots use <code>10.0.2.5</code>. This address should be recorded as the CTF box IP for all subsequent testing.
    </div>

    <h3>Network validation</h3>
    <table>
      <tr><th>Check</th><th>Expected result</th></tr>
      <tr><td>Ping</td><td>Replies arrive from 10.0.2.5.</td></tr>
      <tr><td>HTTP</td><td><code>curl -I http://10.0.2.5/</code> returns an HTTP status.</td></tr>
      <tr><td>Port scan</td><td>Nmap identifies the web service and other exposed ports.</td></tr>
      <tr><td>Isolation</td><td>The target cannot reach unrelated production systems.</td></tr>
    </table>
  </section>

  <section class="page">
    <h2>6. Task 3 — Reconnaissance</h2>
    <p><b>Objective:</b> Identify live services, versions, and potentially interesting application paths.</p>
    <h3>Safe reconnaissance sequence</h3>
    <pre># Host discovery and service detection
nmap -sV -sC -Pn 10.0.2.5

# Full TCP scan (use only within the lab)
nmap -p- -sV -Pn 10.0.2.5

# Directory enumeration
dirb http://10.0.2.5/ /usr/share/dirb/wordlists/common.txt

# Web server checks
nikto -h http://10.0.2.5/

# OWASP ZAP automated baseline
zap.sh -cmd -quickurl http://10.0.2.5/ -quickprogress</pre>

    <h3>What to record</h3>
    <ul>
      <li>Open ports and service banners.</li>
      <li>Web server and application framework versions.</li>
      <li>Interesting directories, configuration files, login pages, and robots.txt entries.</li>
      <li>HTTP status codes, redirects, cookies, security headers, and server headers.</li>
      <li>Any endpoint that reveals debug, backup, source, or configuration data.</li>
    </ul>

    <div class="callout">
      <b>Interpretation:</b> The screenshots show an Apache/PHP web application on 10.0.2.5. The PHP configuration page identifies PHP 7.4.30 and an Apache 2.0 Handler. This supports the finding that an exposed diagnostic page was available.
    </div>
  </section>

  <section class="page">
    <h2>7. Task 4 — Vulnerability Assessment</h2>
    <p><b>Objective:</b> Analyze the application manually and with open-source tools, validate weaknesses, and recover hidden flags.</p>

    <h3>Assessment workflow</h3>
    <ol>
      <li>Request <code>/robots.txt</code> and inspect its directives.</li>
      <li>Request likely configuration/debug paths such as <code>/config/</code> and review response content.</li>
      <li>Open the login page and use <b>View Page Source</b> to inspect client-visible HTML.</li>
      <li>Configure Burp Suite as the browser proxy and intercept the login request.</li>
      <li>Inspect request and response headers and bodies for secrets or debug data.</li>
      <li>Repeat each finding with a direct safe request and capture a screenshot.</li>
    </ol>

    <h3>Validation commands</h3>
    <pre>curl -s http://10.0.2.5/robots.txt
curl -s http://10.0.2.5/config/
curl -s http://10.0.2.5/admin/
curl -i -s http://10.0.2.5/</pre>

    <h3>Evidence map</h3>
    <table>
      <tr><th>Flag</th><th>Evidence location</th><th>Technique</th></tr>
      <tr><td>Flag 1</td><td>Admin login page source</td><td>View page source</td></tr>
      <tr><td>Flag 2</td><td><code>/robots.txt</code></td><td>Direct HTTP request</td></tr>
      <tr><td>Flag 5</td><td><code>/config/</code></td><td>PHP diagnostic page inspection</td></tr>
      <tr><td>Flag 6</td><td>Intercepted HTTP response</td><td>Burp Suite proxy</td></tr>
    </table>
  </section>

  <section class="page">
    <h2>8. Evidence Screenshot 1 — robots.txt</h2>
    <div class="evidence">
      <img src="${screenshot('screenshot-9.png')}" alt="robots.txt screenshot showing flag 2">
      <div class="caption"><b>Figure 1:</b> Browser request to <code>http://10.0.2.5/robots.txt</code>.</div>
    </div>
    <h3>Observed evidence</h3>
    <p>The browser response contains:</p>
    <pre>User-agent: *
Disallow: /
flag 2 -> 930f04eb6ff0eb864b2157dd2aa048c6</pre>
    <h3>Explanation</h3>
    <p><code>robots.txt</code> is intended to provide crawler instructions, not to protect secrets. The file is publicly readable and directly exposes a planted flag. This demonstrates that security-sensitive values must never be stored in a crawler-control file or any other public asset.</p>
    <span class="tag medium">Information disclosure</span><span class="tag">Publicly accessible</span>
  </section>

  <section class="page">
    <h2>8. Evidence Screenshot 2 — PHP Configuration</h2>
    <div class="evidence">
      <img src="${screenshot('screenshot-10.png')}" alt="PHP configuration page showing flag 5">
      <div class="caption"><b>Figure 2:</b> Browser request to <code>http://10.0.2.5/config/</code>.</div>
    </div>
    <h3>Observed evidence</h3>
    <p>The public page contains:</p>
    <pre>flag 5 -> 88615e277ae89ad96a4a365a9a854740
PHP Version 7.4.30
System: Linux vulnvma 5.15.0-47-generic
Server API: Apache 2.0 Handler</pre>
    <h3>Explanation</h3>
    <p>The configuration endpoint exposes both a flag and detailed runtime information. A PHP diagnostic page can reveal paths, modules, environment variables, and server configuration. Attackers can use this information to select known vulnerabilities and craft targeted exploits.</p>
    <span class="tag high">High-risk information disclosure</span><span class="tag">Debug / configuration exposure</span>
  </section>

  <section class="page">
    <h2>8. Evidence Screenshot 3 — Admin Page Source</h2>
    <div class="evidence">
      <img src="${screenshot('screenshot-11.png')}" alt="Admin login source showing flag 1">
      <div class="caption"><b>Figure 3:</b> Browser View Source for <code>http://10.0.2.5/admin/</code>.</div>
    </div>
    <h3>Observed evidence</h3>
    <p>The source view includes an HTML element containing:</p>
    <pre>&lt;span class="flag"&gt;337631bfdec053e0833f8848aad8c3c3&lt;/span&gt;</pre>
    <h3>Explanation</h3>
    <p>The secret is embedded directly in the client-side source. Browser source is accessible to every visitor, even if the page visually hides the element. Sensitive values must not be placed in HTML, JavaScript, comments, or hidden form fields. The server should supply secrets only to authorized users after access-control checks.</p>
    <span class="tag medium">Sensitive data exposure</span><span class="tag">Client-side secret</span>
  </section>

  <section class="page">
    <h2>8. Evidence Screenshot 4 — Burp Suite Response</h2>
    <div class="evidence">
      <img src="${screenshot('screenshot-12.png')}" alt="Burp Suite response showing flag 6">
      <div class="caption"><b>Figure 4:</b> Burp Suite intercept showing an HTTP response body containing flag 6.</div>
    </div>
    <h3>Observed evidence</h3>
    <p>The intercepted response body contains:</p>
    <pre>flag 6 -> 0b318db8f0d5b38c6d38ede5e2af71c3</pre>
    <h3>Explanation</h3>
    <p>Burp Suite captured the application response and exposed the flag in the response body. This demonstrates the value of inspecting both request and response traffic. The screenshot does not prove SQL injection; it only proves that the response contains a secret. SQL injection should be tested separately using safe, authorized payloads and a test database.</p>
    <span class="tag medium">Response data disclosure</span><span class="tag">Manual proxy inspection</span>
  </section>

  <section class="page">
    <h2>9. Findings and Risk Analysis</h2>
    <table>
      <tr><th>ID</th><th>Finding</th><th>Evidence</th><th>Severity</th><th>Impact</th></tr>
      <tr><td>V-01</td><td>Public robots.txt exposes a flag</td><td>Flag 2</td><td><span class="tag medium">Medium</span></td><td>Public secret disclosure and weak data-handling control.</td></tr>
      <tr><td>V-02</td><td>Public PHP configuration page</td><td>Flag 5</td><td><span class="tag high">High</span></td><td>Server, runtime, path, module, and environment information leakage.</td></tr>
      <tr><td>V-03</td><td>Secret embedded in admin page source</td><td>Flag 1</td><td><span class="tag medium">Medium</span></td><td>Client-visible sensitive data and weak server-side access control.</td></tr>
      <tr><td>V-04</td><td>Secret returned in HTTP response body</td><td>Flag 6</td><td><span class="tag medium">Medium</span></td><td>Unauthorized disclosure through application response handling.</td></tr>
    </table>

    <h3>Risk assessment rationale</h3>
    <p>Severity is based on the controlled CTF evidence, not a production compromise. The PHP configuration exposure is rated High because it provides a detailed attack surface. The remaining findings are rated Medium because they expose synthetic secrets and demonstrate insecure data handling, but the screenshots do not prove full system compromise.</p>

    <h3>Possible SQL injection testing</h3>
    <p>The problem statement mentions SQL injection as a possible weakness. To avoid unsupported claims, this report treats SQL injection as a <b>follow-up test</b>. In a safe lab, test a single parameter with benign syntax checks, compare responses, and stop when the result is conclusive. Never use destructive payloads or a production database.</p>
  </section>

  <section class="page">
    <h2>9. Remediation and Secure Design</h2>
    <h3>Immediate fixes</h3>
    <table>
      <tr><th>Weakness</th><th>Recommended remediation</th><th>Verification</th></tr>
      <tr><td>Public robots.txt secret</td><td>Remove all secrets from robots.txt. Use server-side authorization and a deny-by-default policy.</td><td>Request the file and confirm no sensitive values are present.</td></tr>
      <tr><td>PHP configuration exposure</td><td>Remove or restrict the diagnostic endpoint. Disable <code>display_errors</code>, expose_php, and debug pages in production. Require authenticated administrative access if diagnostics are necessary.</td><td>Confirm the endpoint returns 404/403 and no PHP version or path details appear.</td></tr>
      <tr><td>Secret in page source</td><td>Remove the flag from HTML. Never place credentials or secrets in client-side source. Apply server-side access control.</td><td>View source and confirm the secret is absent. Test without authentication and with unauthorized roles.</td></tr>
      <tr><td>Secret in response body</td><td>Apply least-privilege response handling. Return only fields needed by the caller and redact sensitive values.</td><td>Repeat the request and confirm the response contains no secret.</td></tr>
    </table>

    <h3>Application hardening</h3>
    <ul>
      <li>Use prepared statements and parameterized queries for every database operation.</li>
      <li>Validate input by type, length, format, and allow-list; encode output according to context.</li>
      <li>Use secure session cookies with <code>HttpOnly</code>, <code>Secure</code>, and <code>SameSite</code> attributes.</li>
      <li>Apply authentication and authorization checks on every server-side route.</li>
      <li>Remove verbose server headers and disable debug/error detail in production.</li>
      <li>Maintain centralized logging and alert on repeated access to configuration or admin paths.</li>
    </ul>
  </section>

  <section class="page">
    <h2>9. Retesting and Cyber Resilience</h2>
    <h3>Retest plan</h3>
    <ol>
      <li>Confirm that each fixed endpoint is unavailable or properly protected.</li>
      <li>Repeat the original direct requests and verify that no flag is returned.</li>
      <li>Run the same Nmap, dirb, OWASP ZAP, and Burp checks after remediation.</li>
      <li>Confirm that normal application functionality remains intact.</li>
      <li>Record a pass/fail result and retain evidence for the final security review.</li>
    </ol>

    <h3>Retest checklist</h3>
    <table>
      <tr><th>Test</th><th>Expected after fix</th><th>Status</th></tr>
      <tr><td><code>/robots.txt</code></td><td>No secret or sensitive path is disclosed.</td><td>☐</td></tr>
      <tr><td><code>/config/</code></td><td>404/403; no PHP version or environment details.</td><td>☐</td></tr>
      <tr><td><code>/admin/</code> source</td><td>No secret embedded in client-visible source.</td><td>☐</td></tr>
      <tr><td>Intercepted response</td><td>No secret in response body.</td><td>☐</td></tr>
      <tr><td>Regression</td><td>Login and normal application flows still work.</td><td>☐</td></tr>
    </table>

    <h3>Cyber-resilience controls</h3>
    <div class="two-col">
      <div class="mini"><b>Prevent</b><br>Secure configuration, input validation, least privilege, and dependency updates.</div>
      <div class="mini"><b>Detect</b><br>Centralized logs, anomaly alerts, and monitoring of admin/config paths.</div>
      <div class="mini"><b>Respond</b><br>Documented incident procedure, credential rotation, and evidence preservation.</div>
      <div class="mini"><b>Recover</b><br>Known-good backups, tested restoration, and post-incident lessons learned.</div>
    </div>
  </section>

  <section class="page">
    <h2>10. Conclusion</h2>
    <p class="lead">The exercise demonstrates a complete vulnerability-assessment workflow: deploy an isolated CTF VM, configure networking, perform reconnaissance, inspect application traffic and source, validate findings, and document remediation.</p>
    <p>The supplied evidence confirms four information-disclosure findings and recovers four planted flags: 1, 2, 5, and 6. The most significant finding is the exposed PHP configuration page, because it reveals runtime and server details that support targeted attacks.</p>
    <p>The project also shows why evidence must be precise. The Burp Suite screenshot proves response-data disclosure, but it does not by itself prove SQL injection. A complete professional assessment should clearly distinguish verified findings from follow-up hypotheses.</p>

    <h3>Recovered flags</h3>
    <table>
      <tr><th>Flag</th><th>Value</th><th>Source</th></tr>
      <tr><td>Flag 1</td><td><code>337631bfdec053e0833f8848aad8c3c3</code></td><td>Admin page source</td></tr>
      <tr><td>Flag 2</td><td><code>930f04eb6ff0eb864b2157dd2aa048c6</code></td><td>robots.txt</td></tr>
      <tr><td>Flag 5</td><td><code>88615e277ae89ad96a4a365a9a854740</code></td><td>PHP configuration page</td></tr>
      <tr><td>Flag 6</td><td><code>0b318db8f0d5b38c6d38ede5e2af71c3</code></td><td>Burp Suite response</td></tr>
    </table>

    <h3>Project references</h3>
    <ul>
      <li><b>Task 1:</b> Deploy VulnVMa.ova — Lesson_01</li>
      <li><b>Task 2:</b> Configure the machine's network — Lesson_03</li>
      <li><b>Task 3:</b> Perform reconnaissance on the CTF box IP — Lesson_05</li>
      <li><b>Task 4:</b> Perform vulnerability assessment — Lesson_05</li>
    </ul>

    <div class="signature">
      <div>Student / Team Name</div>
      <div>Faculty / Examiner Signature</div>
    </div>
  </section>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'report.html'), html);
console.log('Created report.html');
