const path = require('path');
const fs = require('fs');
const { createCanvas } = require('@napi-rs/canvas');
const sharp = require('sharp');

async function main() {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const input = 'C:\\Users\\Microsoft\\Downloads\\1750927970_01_course_end_project_problem_statement.pdf';
  const outputDir = path.join(__dirname, 'assets');
  fs.mkdirSync(outputDir, { recursive: true });

  const document = await pdfjsLib.getDocument({ url: input, useSystemFonts: true }).promise;
  const pageNumbers = [9, 10, 11, 12];

  for (const pageNumber of pageNumbers) {
    const page = await document.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = createCanvas(viewport.width, viewport.height);
    const context = canvas.getContext('2d');
    await page.render({ canvasContext: context, viewport }).promise;

    const fullPath = path.join(outputDir, `page-${pageNumber}.png`);
    fs.writeFileSync(fullPath, await canvas.encode('png'));

    const metadata = await sharp(fullPath).metadata();
    const cropWidth = Math.round(metadata.width * 0.78);
    const cropHeight = Math.round(metadata.height * 0.50);
    const left = Math.round(metadata.width * 0.11);
    const top = Math.round(metadata.height * 0.30);
    const outputPath = path.join(outputDir, `screenshot-${pageNumber}.png`);
    await sharp(fullPath)
      .extract({
        left,
        top,
        width: Math.min(cropWidth, metadata.width - left),
        height: Math.min(cropHeight, metadata.height - top)
      })
      .png()
      .toFile(outputPath);

    console.log(`Rendered page ${pageNumber}: ${metadata.width}x${metadata.height}`);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
