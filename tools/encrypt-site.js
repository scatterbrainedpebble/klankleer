/*
 * encrypt-site.js – maakt de versleutelde versie van de site, voor online.
 *
 * Gebruik (vanuit de hoofdmap van de repo):
 *
 *   SITE_PASSWORD='JOUW_WACHTWOORD' node tools/encrypt-site.js dist
 *
 * Wat het doet
 *   1. Het plakt de hele site (index.html, de css, alle scripts en alle plaatjes) aan elkaar
 *      tot één groot HTML-bestand.
 *   2. Dat bestand wordt versleuteld met het wachtwoord (AES-GCM, sleutel via PBKDF2).
 *   3. Het resultaat komt in tools/lock-page.html (het wachtwoordscherm) en wordt
 *      dist/index.html.
 *   4. De diapagina (dia.html) komt er onversleuteld bij: die bevat zelf geen dia's,
 *      alleen de PDF-lezer. Je eigen PDF blijft in je browser.
 *
 * Online komt dus alleen de map dist/ te staan. Normaal draait dit script vanzelf op GitHub
 * (zie .github/workflows/site.yml); daar staat het wachtwoord als 'secret' SITE_PASSWORD.
 *
 * Het script gebruikt alleen wat in Node zelf zit; er hoeft niets geïnstalleerd te worden.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..'); // de hoofdmap van de repo

// Vaste 'zout'-waarde voor het afleiden van de sleutel. Niet geheim. Omdat hij vast is, blijft
// 'Onthoud mij' werken na een update van de site (zolang het wachtwoord hetzelfde blijft).
const SALT = 'a2xhbmtsZWVyLXNpdGUtMjAyNg==';

// Aantal rekenrondes van PBKDF2: hoe meer, hoe trager het raden van het wachtwoord.
const ROUNDS = 600000;

// De bestanden die onversleuteld online mogen: alleen wat dia.html nodig heeft.
const PUBLIC_FILES = [
  'dia.html',
  'css/style.css',
  'js/slides.js',
  'js/slide-viewer.js',
  'js/vendor/pdfjs/pdf.min.js',
  'js/vendor/pdfjs/pdf.worker.min.js',
  'js/vendor/pdfjs/LICENSE',
];

/** Leest een bestand uit de repo als tekst. */
function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

/** Zorgt dat tekst veilig binnen een <script>-blok kan staan. */
function safeForScript(text) {
  return text.replace(/<\/script/gi, '<\\/script');
}

/**
 * Maakt een script dat alle plaatjes uit data.js in het geheugen van de browser zet.
 * KLANKLEER_IMAGES['KLC1D24.webp'] wordt daarna een adres (blob:...) dat een <img> kan tonen.
 */
function imagesScript(names) {
  const lines = names.map((name) => {
    const base64 = fs.readFileSync(path.join(ROOT, 'images', name)).toString('base64');
    return `  ${JSON.stringify(name)}: ${JSON.stringify(base64)},`;
  });
  return [
    'const KLANKLEER_IMAGES = {};',
    '(function () {',
    '  const files = {',
    ...lines,
    '  };',
    '  for (const [name, base64] of Object.entries(files)) {',
    '    const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));',
    "    const blob = new Blob([bytes], { type: 'image/webp' });",
    '    KLANKLEER_IMAGES[name] = URL.createObjectURL(blob);',
    '  }',
    '})();',
  ].join('\n');
}

/** Plakt de hele site aan elkaar tot één HTML-tekst. */
function bundle() {
  let html = read('index.html');

  // De css in de pagina zelf zetten.
  html = html.replace(
    '<link rel="stylesheet" href="css/style.css" />',
    () => `<style>\n${read('css/style.css')}\n</style>`,
  );

  // In data.js staan de plaatjes als "images/NAAM.webp". Die worden KLANKLEER_IMAGES["NAAM.webp"].
  const imageNames = new Set();
  const data = read('js/data.js').replace(/"images\/([A-Za-z0-9_.-]+)"/g, (match, name) => {
    imageNames.add(name);
    return `KLANKLEER_IMAGES[${JSON.stringify(name)}]`;
  });
  if (data.includes('images/')) {
    throw new Error('js/data.js noemt een plaatje op een onbekende manier.');
  }

  // Elk <script src="..."> vervangen door het script zelf.
  html = html.replace(/<script src="([^"]+)"><\/script>/g, (match, file) => {
    if (file === 'js/data.js') {
      const images = imagesScript([...imageNames].sort());
      return `<script>\n${safeForScript(images)}\n</script>\n<script>\n${safeForScript(data)}\n</script>`;
    }
    return `<script>\n${safeForScript(read(file))}\n</script>`;
  });

  if (/<script src=|<link rel="stylesheet"/.test(html)) {
    throw new Error('index.html laadt nog een bestand dat niet is ingevoegd.');
  }
  return html;
}

/** Versleutelt de tekst met het wachtwoord. Geeft base64: 12 bytes startgetal + versleutelde data. */
function encrypt(text, password) {
  const key = crypto.pbkdf2Sync(password, Buffer.from(SALT, 'base64'), ROUNDS, 32, 'sha256');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([
    cipher.update(text, 'utf8'),
    cipher.final(),
    cipher.getAuthTag(),
  ]);
  return Buffer.concat([iv, encrypted]).toString('base64');
}

/** Kopieert een bestand uit de repo naar de uitvoermap. */
function copy(file, outDir) {
  const target = path.join(outDir, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(ROOT, file), target);
}

function main() {
  const outDir = path.resolve(process.argv[2] || 'dist');
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    console.error('Geen wachtwoord gevonden. Zet het in SITE_PASSWORD (op GitHub: een secret).');
    process.exit(1);
  }

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const template = read('tools/lock-page.html');
  ['__SALT__', '__ROUNDS__', '__PAYLOAD__'].forEach((marker) => {
    if (template.split(marker).length !== 2) {
      throw new Error(`${marker} moet precies één keer in tools/lock-page.html staan.`);
    }
  });
  const page = template
    .replace('__SALT__', SALT)
    .replace('__ROUNDS__', String(ROUNDS))
    .replace('__PAYLOAD__', () => encrypt(bundle(), password));
  fs.writeFileSync(path.join(outDir, 'index.html'), page);

  PUBLIC_FILES.forEach((file) => copy(file, outDir));

  // .nojekyll: GitHub Pages moet de bestanden laten zoals ze zijn.
  // robots.txt: zoekmachines hoeven niets van deze site op te nemen.
  fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
  fs.writeFileSync(path.join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');

  const size = (fs.statSync(path.join(outDir, 'index.html')).size / 1e6).toFixed(1);
  console.log(`Klaar: ${outDir}/index.html (${size} MB, versleuteld) en de diapagina.`);
}

main();
