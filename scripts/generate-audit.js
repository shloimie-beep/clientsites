#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i !== -1 ? process.argv[i + 1] : null;
}

const inputPath = arg('--input');
if (!inputPath) {
  console.error('Usage: npm run generate -- --input <file.json>');
  process.exit(1);
}

const absoluteInput = path.resolve(process.cwd(), inputPath);
if (!fs.existsSync(absoluteInput)) {
  console.error(`Input not found: ${absoluteInput}`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(absoluteInput, 'utf8'));
const required = ['business', 'offer', 'links'];
for (const key of required) {
  if (!data[key]) {
    console.error(`Missing required section: ${key}`);
    process.exit(1);
  }
}

const slug = data.business.slug || data.business.name.replace(/\s+/g, '-').toLowerCase();
const outDir = path.join(process.cwd(), 'clients', slug);
fs.mkdirSync(outDir, { recursive: true });

const templatePath = path.join(process.cwd(), 'templates', 'micro-audit.template.html');
let html = fs.readFileSync(templatePath, 'utf8');

const snapshot = [
  ['תחום', data.business.category],
  ['עיר', data.business.city],
  ['פרסום פעיל', data.business.activeAds],
  ['דירוג גוגל', data.business.googleRating],
  ['מספר ביקורות', data.business.googleReviews],
  ['אתר / דף נחיתה', data.business.websiteStatus],
  ['פייסבוק', data.business.facebookPresence],
  ['סטטוס משפך', data.business.funnelStatus]
]
  .filter(([, value]) => value)
  .map(([k, v]) => `<div class="item"><strong>${k}</strong><span>${v}</span></div>`)
  .join('');

const math = (data.offer.math || [])
  .map((line) => `<div>• ${line}</div>`)
  .join('');

const growth = (data.offer.growthItems || [])
  .map((item) => `<li><strong>${item.title}</strong> — ${item.value}</li>`)
  .join('');

const replacements = {
  pageTitle: data.pageTitle || `מיקרו-אודיט דיגיטלי – ${data.business.name}`,
  businessName: data.business.name,
  subtitle: data.subtitle || 'בחינה מהירה של הפער בין הביקוש הקיים לבין מערכת ההמרה הדיגיטלית',
  snapshotCards: snapshot,
  mathBlock: math,
  growthItems: growth,
  nextStepText: data.offer.nextStepText || 'מערכת מסודרת שתופסת ביקוש קיים, משפרת מענה, ומגדילה פניות איכותיות.',
  websiteUrl: data.links.website,
  whatsappUrl: data.links.whatsapp,
  calendarUrl: data.links.calendar,
  contactPhone: data.links.contactPhone || '+972539333214',
  footerNote: data.footerNote || 'הוכן כמיקרו-אודיט ראשוני לצורכי המחשה'
};

for (const [key, val] of Object.entries(replacements)) {
  html = html.replaceAll(`{{${key}}}`, String(val || ''));
}

const outFile = path.join(outDir, 'index.html');
fs.writeFileSync(outFile, html, 'utf8');

console.log(`Generated: ${path.relative(process.cwd(), outFile)}`);
