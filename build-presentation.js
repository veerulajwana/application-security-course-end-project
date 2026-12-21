const pptxgen = require('pptxgenjs');
const path = require('path');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Course-End Project';
pptx.subject = 'Vulnerability Assessment and Penetration Testing';
pptx.title = 'Conducting Vulnerability Assessment and Penetration Testing';
pptx.company = 'Course-End Project';
pptx.lang = 'en-US';
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'en-US'
};
pptx.defineSlideMaster({
  title: 'MASTER',
  background: { color: 'F4F7FB' },
  objects: [
    { rect: { x: 0, y: 0, w: 13.333, h: 0.16, fill: { color: '1D64C0' }, line: { color: '1D64C0' } } },
    { text: { text: 'APPLICATION SECURITY • COURSE-END PROJECT', options: { x: 0.55, y: 7.11, w: 8.5, h: 0.18, fontFace: 'Aptos', fontSize: 8, color: '64748B', margin: 0 } } },
    { text: { text: 'CONFIDENTIAL LAB EVIDENCE', options: { x: 10.15, y: 7.11, w: 2.62, h: 0.18, fontFace: 'Aptos', fontSize: 8, color: '64748B', align: 'right', margin: 0 } } }
  ],
  slideNumber: { x: 12.80, y: 7.08, w: 0.25, h: 0.20, color: '64748B', fontFace: 'Aptos', fontSize: 8, align: 'right' }
});

const C = {
  navy: '10253F',
  blue: '1D64C0',
  pale: 'EAF2FB',
  text: '25313D',
  muted: '64748B',
  red: 'C43D3D',
  amber: 'B26A12',
  green: '238A5B',
  white: 'FFFFFF'
};

function addTitle(slide, title, kicker) {
  slide.addText(kicker, {
    x: 0.58, y: 0.40, w: 12.15, h: 0.24,
    fontFace: 'Aptos', fontSize: 10, bold: true,
    color: C.blue, charSpacing: 1.3, margin: 0
  });
  slide.addText(title, {
    x: 0.58, y: 0.72, w: 12.15, h: 0.58,
    fontFace: 'Aptos Display', fontSize: 26, bold: true,
    color: C.navy, margin: 0
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.58, y: 1.38, w: 12.15, h: 0,
    line: { color: C.blue, width: 1.6 }
  });
}

function addBadge(slide, text, x, y, w, color) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h: 0.34,
    rectRadius: 0.08,
    fill: { color },
    line: { color }
  });
  slide.addText(text, {
    x, y: y + 0.035, w, h: 0.25,
    fontFace: 'Aptos', fontSize: 9, bold: true,
    color: C.white, align: 'center', margin: 0
  });
}

function addEvidenceSlide({ number, title, image, endpoint, flag, technique, observation, explanation, risk, tag }) {
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, title, `EVIDENCE ${number} • VERIFIED SCREENSHOT`);

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.58, y: 1.58, w: 12.15, h: 3.50,
    fill: { color: C.white },
    line: { color: 'CBD5E1', width: 1 }
  });
  slide.addImage({
    path: path.join(__dirname, 'assets', image),
    x: 0.74, y: 1.73, w: 11.83, h: 3.18,
    sizing: { type: 'contain', w: 11.83, h: 3.18 }
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.58, y: 5.25, w: 12.15, h: 1.45,
    rectRadius: 0.05,
    fill: { color: C.pale },
    line: { color: 'C8D7E8', width: 1 }
  });

  slide.addText('OBSERVED', {
    x: 0.84, y: 5.48, w: 1.05, h: 0.22,
    fontFace: 'Aptos', fontSize: 9, bold: true,
    color: C.blue, margin: 0
  });
  slide.addText(observation, {
    x: 0.84, y: 5.75, w: 5.70, h: 0.64,
    fontFace: 'Aptos', fontSize: 12, color: C.text,
    breakLine: false, margin: 0
  });

  slide.addText('WHY IT MATTERS', {
    x: 6.85, y: 5.48, w: 1.45, h: 0.22,
    fontFace: 'Aptos', fontSize: 9, bold: true,
    color: C.blue, margin: 0
  });
  slide.addText(explanation, {
    x: 6.85, y: 5.75, w: 5.55, h: 0.64,
    fontFace: 'Aptos', fontSize: 11, color: C.text,
    margin: 0
  });

  slide.addText(`Endpoint / source: ${endpoint}`, {
    x: 0.84, y: 6.43, w: 4.7, h: 0.18,
    fontFace: 'Aptos', fontSize: 8.5, color: C.muted, margin: 0
  });
  slide.addText(`Technique: ${technique}`, {
    x: 5.20, y: 6.43, w: 3.1, h: 0.18,
    fontFace: 'Aptos', fontSize: 8.5, color: C.muted, margin: 0
  });
  addBadge(slide, tag, 8.35, 6.36, 1.55, risk === 'High' ? C.red : C.amber);
  slide.addText(`Recovered flag: ${flag}`, {
    x: 9.98, y: 6.40, w: 2.50, h: 0.20,
    fontFace: 'Aptos', fontSize: 9, bold: true,
    color: C.navy, align: 'right', margin: 0
  });

  slide.addNotes(`Evidence ${number}\nEndpoint/source: ${endpoint}\nTechnique: ${technique}\nRecovered flag: ${flag}\nObservation: ${observation}\nExplanation: ${explanation}`);
}

// Title slide
{
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.333, h: 7.5,
    fill: { color: C.navy, transparency: 0 },
    line: { color: C.navy }
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 8.55, y: 0, w: 4.78, h: 7.5,
    fill: { color: C.blue },
    line: { color: C.blue }
  });
  slide.addShape(pptx.ShapeType.arc, {
    x: 9.15, y: 1.10, w: 3.40, h: 3.40,
    adjustPoint: 0.25,
    rotate: 45,
    fill: { color: C.white, transparency: 80 },
    line: { color: C.white, transparency: 100 }
  });
  slide.addText('APPLICATION SECURITY', {
    x: 0.78, y: 0.78, w: 6.7, h: 0.30,
    fontFace: 'Aptos', fontSize: 12, bold: true,
    color: '93C5FD', charSpacing: 2.2, margin: 0
  });
  slide.addText('Conducting Vulnerability Assessment and Penetration Testing', {
    x: 0.78, y: 1.52, w: 7.15, h: 2.10,
    fontFace: 'Aptos Display', fontSize: 29, bold: true,
    color: C.white, margin: 0
  });
  slide.addText('on a Simulated Web Application Environment', {
    x: 0.78, y: 3.77, w: 6.80, h: 0.58,
    fontFace: 'Aptos', fontSize: 18, color: 'D8E8F8', margin: 0
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.78, y: 4.58, w: 6.65, h: 0,
    line: { color: '93C5FD', width: 1.5 }
  });
  slide.addText('Evidence Screenshots • Findings • Explanations • Remediation', {
    x: 0.78, y: 4.83, w: 7.10, h: 0.36,
    fontFace: 'Aptos', fontSize: 12, color: C.white, margin: 0
  });
  slide.addText('Course-End Project Presentation', {
    x: 0.78, y: 6.52, w: 5.0, h: 0.28,
    fontFace: 'Aptos', fontSize: 11, bold: true, color: '93C5FD', margin: 0
  });
  slide.addText('Target IP: 10.0.2.5', {
    x: 9.10, y: 5.85, w: 3.35, h: 0.36,
    fontFace: 'Aptos', fontSize: 16, bold: true,
    color: C.white, align: 'center', margin: 0
  });
}

// Project overview
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Project Scope and Evidence Approach', 'EXECUTIVE OVERVIEW');
  slide.addText('Objective', {
    x: 0.58, y: 1.78, w: 2.2, h: 0.30,
    fontFace: 'Aptos', fontSize: 13, bold: true, color: C.navy, margin: 0
  });
  slide.addText('Perform an authorized vulnerability assessment in a controlled CTF environment, identify exposed information, recover planted flags, and explain the security impact.', {
    x: 0.58, y: 2.18, w: 5.50, h: 1.15,
    fontFace: 'Aptos', fontSize: 16, color: C.text, margin: 0
  });

  const steps = [
    ['1', 'DEPLOY', 'Import VulnVMa.ova into VirtualBox'],
    ['2', 'CONNECT', 'Configure an isolated network and record 10.0.2.5'],
    ['3', 'DISCOVER', 'Use Nmap, dirb, browser, and OWASP ZAP'],
    ['4', 'ASSESS', 'Inspect source, configuration, and HTTP traffic']
  ];
  steps.forEach((s, i) => {
    const x = 6.45 + (i % 2) * 3.15;
    const y = 1.78 + Math.floor(i / 2) * 2.08;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 2.82, h: 1.72,
      rectRadius: 0.05,
      fill: { color: C.white },
      line: { color: 'CBD5E1', width: 1 }
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.18, y: y + 0.18, w: 0.48, h: 0.48,
      fill: { color: C.blue },
      line: { color: C.blue }
    });
    slide.addText(s[0], {
      x: x + 0.18, y: y + 0.25, w: 0.48, h: 0.20,
      fontFace: 'Aptos', fontSize: 10, bold: true,
      color: C.white, align: 'center', margin: 0
    });
    slide.addText(s[1], {
      x: x + 0.78, y: y + 0.22, w: 1.70, h: 0.25,
      fontFace: 'Aptos', fontSize: 11, bold: true,
      color: C.navy, margin: 0
    });
    slide.addText(s[2], {
      x: x + 0.18, y: y + 0.75, w: 2.34, h: 0.64,
      fontFace: 'Aptos', fontSize: 10.5, color: C.text, margin: 0
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.58, y: 5.05, w: 12.15, h: 1.32,
    rectRadius: 0.05,
    fill: { color: 'FFF1F1' },
    line: { color: 'F0C4C4', width: 1 }
  });
  slide.addText('EVIDENCE BOUNDARY', {
    x: 0.84, y: 5.34, w: 1.70, h: 0.24,
    fontFace: 'Aptos', fontSize: 10, bold: true, color: C.red, margin: 0
  });
  slide.addText('The screenshots prove information disclosure and flag recovery. They do not independently prove remote code execution or SQL injection. Those require separate, authorized validation.', {
    x: 2.70, y: 5.30, w: 9.65, h: 0.62,
    fontFace: 'Aptos', fontSize: 13, color: C.text, margin: 0
  });
}

addEvidenceSlide({
  number: '01',
  title: 'robots.txt Exposes a Hidden Flag',
  image: 'screenshot-9.png',
  endpoint: 'http://10.0.2.5/robots.txt',
  flag: '930f04eb6ff0eb864b2157dd2aa048c6',
  technique: 'Direct browser request',
  observation: 'The public response contains “User-agent: *”, “Disallow: /”, and flag 2.',
  explanation: 'robots.txt provides crawler instructions; it is not an access-control mechanism. A public file must never contain security-sensitive values. This finding demonstrates insecure secret handling.',
  risk: 'Medium',
  tag: 'INFORMATION DISCLOSURE'
});

addEvidenceSlide({
  number: '02',
  title: 'PHP Configuration Page Reveals Runtime Details',
  image: 'screenshot-10.png',
  endpoint: 'http://10.0.2.5/config/',
  flag: '88615e277ae89ad96a4a365a9a854740',
  technique: 'Configuration endpoint inspection',
  observation: 'The page exposes flag 5, PHP 7.4.30, Linux kernel details, and Apache 2.0 Handler.',
  explanation: 'Diagnostic pages can reveal paths, modules, environment values, and server configuration. Attackers use this information to target known weaknesses and tailor exploits.',
  risk: 'High',
  tag: 'HIGH-RISK DISCLOSURE'
});

addEvidenceSlide({
  number: '03',
  title: 'Admin Login Source Contains a Secret',
  image: 'screenshot-11.png',
  endpoint: 'http://10.0.2.5/admin/ → View Source',
  flag: '337631bfdec053e0833f8848aad8c3c3',
  technique: 'Browser source inspection',
  observation: 'The HTML source contains a span element with the flag value.',
  explanation: 'Anything sent to a browser is visible to the user. Secrets must not be embedded in HTML, JavaScript, comments, or hidden fields. Server-side authorization is required.',
  risk: 'Medium',
  tag: 'CLIENT-SIDE SECRET'
});

addEvidenceSlide({
  number: '04',
  title: 'Burp Suite Captures a Secret in the Response',
  image: 'screenshot-12.png',
  endpoint: 'Intercepted HTTP response',
  flag: '0b318db8f0d5b38c6d38ede5e2af71c3',
  technique: 'Burp Suite proxy inspection',
  observation: 'The intercepted response body contains “flag 6” and its value.',
  explanation: 'Proxy inspection shows that the application response itself discloses sensitive data. The screenshot proves response-data disclosure, but it does not prove SQL injection.',
  risk: 'Medium',
  tag: 'RESPONSE DISCLOSURE'
});

// Findings and remediation
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Findings, Remediation, and Retesting', 'SUMMARY AND ACTION PLAN');

  const rows = [
    ['V-01', 'robots.txt secret', 'Remove the flag; never place secrets in public crawler files.', 'Request again; confirm no secret.'],
    ['V-02', 'PHP config exposure', 'Remove or restrict diagnostic pages; disable debug details.', 'Expect 404/403; no version details.'],
    ['V-03', 'Source-code secret', 'Remove the flag; apply server-side authorization.', 'View source; confirm secret is absent.'],
    ['V-04', 'Response disclosure', 'Return only required fields; redact sensitive values.', 'Repeat request; confirm no secret.']
  ];

  slide.addText('FINDING', {
    x: 0.58, y: 1.64, w: 1.18, h: 0.22,
    fontFace: 'Aptos', fontSize: 9, bold: true, color: C.blue, margin: 0
  });
  slide.addText('REMEDIATION', {
    x: 3.30, y: 1.64, w: 1.45, h: 0.22,
    fontFace: 'Aptos', fontSize: 9, bold: true, color: C.blue, margin: 0
  });
  slide.addText('RETEST', {
    x: 9.33, y: 1.64, w: 1.15, h: 0.22,
    fontFace: 'Aptos', fontSize: 9, bold: true, color: C.blue, margin: 0
  });

  rows.forEach((r, i) => {
    const y = 1.98 + i * 1.08;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.58, y, w: 12.15, h: 0.88,
      rectRadius: 0.04,
      fill: { color: i % 2 === 0 ? C.white : 'F7F9FC' },
      line: { color: 'D5DEE8', width: 1 }
    });
    slide.addText(r[0], {
      x: 0.82, y: y + 0.18, w: 0.60, h: 0.22,
      fontFace: 'Aptos', fontSize: 11, bold: true, color: C.red, margin: 0
    });
    slide.addText(r[1], {
      x: 1.50, y: y + 0.17, w: 1.62, h: 0.42,
      fontFace: 'Aptos', fontSize: 11, bold: true, color: C.navy, margin: 0
    });
    slide.addText(r[2], {
      x: 3.30, y: y + 0.16, w: 5.58, h: 0.48,
      fontFace: 'Aptos', fontSize: 10.5, color: C.text, margin: 0
    });
    slide.addText(r[3], {
      x: 9.33, y: y + 0.16, w: 3.00, h: 0.48,
      fontFace: 'Aptos', fontSize: 10.5, color: C.text, margin: 0
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.58, y: 6.40, w: 12.15, h: 0.48,
    rectRadius: 0.04,
    fill: { color: C.navy },
    line: { color: C.navy }
  });
  slide.addText('Retest after every fix: repeat the original request, run Nmap / dirb / ZAP / Burp checks, and confirm normal functionality remains intact.', {
    x: 0.82, y: 6.51, w: 11.65, h: 0.22,
    fontFace: 'Aptos', fontSize: 11, bold: true, color: C.white, margin: 0
  });
}

// Final summary
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Conclusion', 'PROJECT OUTCOME');
  slide.addText('The controlled assessment confirms four information-disclosure findings and recovers four planted flags.', {
    x: 0.58, y: 1.78, w: 12.15, h: 0.50,
    fontFace: 'Aptos', fontSize: 18, bold: true, color: C.navy, margin: 0
  });

  const flags = [
    ['FLAG 1', '337631bfdec053e0833f8848aad8c3c3', 'Admin source'],
    ['FLAG 2', '930f04eb6ff0eb864b2157dd2aa048c6', 'robots.txt'],
    ['FLAG 5', '88615e277ae89ad96a4a365a9a854740', 'PHP config'],
    ['FLAG 6', '0b318db8f0d5b38c6d38ede5e2af71c3', 'Burp response']
  ];
  flags.forEach((f, i) => {
    const x = 0.58 + (i % 2) * 6.12;
    const y = 2.60 + Math.floor(i / 2) * 1.28;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 5.82, h: 1.02,
      rectRadius: 0.05,
      fill: { color: C.white },
      line: { color: 'CBD5E1', width: 1 }
    });
    slide.addText(f[0], {
      x: x + 0.22, y: y + 0.18, w: 0.90, h: 0.25,
      fontFace: 'Aptos', fontSize: 10, bold: true, color: C.blue, margin: 0
    });
    slide.addText(f[1], {
      x: x + 1.18, y: y + 0.17, w: 3.80, h: 0.28,
      fontFace: 'Aptos', fontSize: 11, bold: true, color: C.navy, margin: 0
    });
    slide.addText(f[2], {
      x: x + 1.18, y: y + 0.55, w: 3.80, h: 0.22,
      fontFace: 'Aptos', fontSize: 9.5, color: C.muted, margin: 0
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.58, y: 5.48, w: 12.15, h: 1.12,
    rectRadius: 0.05,
    fill: { color: C.pale },
    line: { color: 'C8D7E8', width: 1 }
  });
  slide.addText('Key takeaway', {
    x: 0.84, y: 5.75, w: 1.40, h: 0.22,
    fontFace: 'Aptos', fontSize: 10, bold: true, color: C.blue, margin: 0
  });
  slide.addText('Security-sensitive data must remain server-side, diagnostic endpoints must be removed or restricted, and every fix requires a documented retest.', {
    x: 2.28, y: 5.70, w: 9.90, h: 0.52,
    fontFace: 'Aptos', fontSize: 14, bold: true, color: C.navy, margin: 0
  });
}

pptx.writeFile({ fileName: path.join(__dirname, 'Course_End_Project_Screenshots.pptx') })
  .then(() => console.log('Created Course_End_Project_Screenshots.pptx'))
  .catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
