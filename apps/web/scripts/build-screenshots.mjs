/**
 * Photographs the running app for the install screenshots (public/og), the device
 * pictures (assets/ui/mockups) and the presentation stories (assets/marketing/promo-kit).
 * Start `npm run dev -- --port 5199` first, then: node scripts/build-screenshots.mjs [filter]
 */
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:5199/';
const filter = process.argv[2] ?? '';
const SANS = "Inter,system-ui,-apple-system,'Segoe UI',sans-serif";

const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal'] });

/** `setup` runs in the page with the app's store as `s`. */
async function shoot({ route, setup = '', w, h, scale = 1, scrollTo }, options) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.addInitScript(() => localStorage.setItem('kinera.preferences', JSON.stringify({ tourSeen: true })));
  await page.goto(`${BASE}#${route}`);
  await page.waitForLoadState('networkidle').catch(() => undefined);
  await page.waitForTimeout(1500);
  await page.evaluate(`(() => { const s = window.__kinera.getState(); ${setup} })()`);
  await page.waitForTimeout(4500);
  if (scrollTo) {
    await page.locator(scrollTo).first().evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 70));
    await page.waitForTimeout(800);
  }
  const data = await page.screenshot(options);
  await page.close();
  return data;
}

const jpeg = async (scene) => `data:image/jpeg;base64,${(await shoot(scene, { type: 'jpeg', quality: 78 })).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (w, h, label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">\n${body}\n</svg>\n`;

const EXPLODED = "s.setActiveConfigId('vehicle.config.ice-rwd'); s.setLayerPreset('full'); s.setExplodeFactor(0.55);";
const SPLIT = "s.setActiveConfigId('vehicle.config.ice-4wd'); s.setSimActiveTab('powertrain');";
const COMPARE = "s.setSimActiveTab('comparison');";

const install = [
  { name: 'desktop-overview', route: '/', w: 1280, h: 720 },
  { name: 'desktop-anatomy', route: '/anatomy', w: 1280, h: 720, setup: "s.setActiveConfigId('vehicle.config.ice-4wd');" },
  { name: 'desktop-journey', route: '/journey', w: 1280, h: 720, setup: "s.setActiveConfigId('vehicle.config.ev-dual-awd');" },
  { name: 'desktop-simulator', route: '/simulator', w: 1280, h: 720 },
  { name: 'mobile-overview', route: '/', w: 360, h: 640, scale: 2 },
  { name: 'mobile-anatomy', route: '/anatomy', w: 360, h: 640, scale: 2, setup: "s.setActiveConfigId('vehicle.config.ice-fwd');" },
];
for (const scene of install.filter((x) => x.name.includes(filter))) {
  await shoot(scene, { path: `public/og/pwa-screenshot-${scene.name}.png` });
  console.log('install', scene.name);
}

const devices = [
  { file: 'desktop-1440-anatomy', label: 'Vehicle Anatomy on a desktop screen, 1440 × 900', route: '/anatomy', w: 1440, h: 900, setup: EXPLODED },
  { file: 'desktop-1440-simulator', label: 'Simulator on a desktop screen, 1440 × 900', route: '/simulator', w: 1440, h: 900 },
  { file: 'laptop-1280-journey', label: 'Powertrain Journey on a laptop, 1280 × 800', route: '/journey', w: 1280, h: 800, setup: "s.setActiveConfigId('vehicle.config.ev-dual-awd');" },
  { file: 'mobile-390-library', label: 'Technical Library on a phone, 390 × 844', route: '/library', w: 390, h: 844, scale: 1.5 },
  { file: 'projector-1080-classroom', label: 'Insights on a projector, 1920 × 1080', route: '/insights', w: 1920, h: 1080 },
  { file: 'tablet-1024-comparison', label: 'Comparison on a tablet, 1024 × 768', route: '/simulator', w: 1024, h: 768, setup: COMPARE },
];
for (const d of devices.filter((x) => x.file.includes(filter))) {
  const h = 440;
  const w = Math.round((h * d.w) / d.h);
  const x = (960 - w) / 2;
  writeFileSync(
    `public/assets/ui/mockups/mockup-${d.file}.svg`,
    svg(
      960,
      540,
      d.label,
      `  <rect width="960" height="540" fill="#070B12"/>
  <rect x="${x - 10}" y="22" width="${w + 20}" height="${h + 20}" rx="16" fill="#0B111C" stroke="#475569" stroke-width="2"/>
  <clipPath id="screen"><rect x="${x}" y="32" width="${w}" height="${h}" rx="7"/></clipPath>
  <image href="${await jpeg(d)}" x="${x}" y="32" width="${w}" height="${h}" clip-path="url(#screen)"/>
  <text x="480" y="518" text-anchor="middle" fill="#CBD5E1" font-family="${SANS}" font-size="15">${esc(d.label)}</text>`,
    ),
  );
  console.log('device', d.file);
}

const stories = [
  { file: '01-hero-cutaway-reveal', title: 'Look inside the car', text: ['The body turns to glass and', 'shows the engine, battery and', 'drive axles underneath.'], time: '0:00 to 0:08', route: '/', setup: "s.setActiveConfigId('vehicle.config.ice-awd'); s.setOverviewRevealMode('powertrain');" },
  { file: '02-7config-architecture-switch', title: 'Seven vehicle layouts', text: ['Four combustion and three', 'electric cars. The header menu', 'changes the car on every page.'], time: '0:08 to 0:16', route: '/anatomy', setup: "s.setActiveConfigId('vehicle.config.ev-dual-awd');" },
  { file: '03-76part-deep-explode', title: 'Pull 76 parts apart', text: ['The explode slider separates the', 'assemblies. Every part opens its', 'own technical card.'], time: '0:16 to 0:26', route: '/anatomy', setup: `${EXPLODED} s.selectComponent('ice.engine.crankshaft');` },
  { file: '04-live-powertrain-journey', title: 'Follow the energy', text: ['From battery or fuel to the road,', 'one stage at a time. EVs also run', 'backward while braking.'], time: '0:26 to 0:36', route: '/journey', setup: "s.setActiveConfigId('vehicle.config.ev-rwd'); s.setJourneyEvRegen(true);" },
  { file: '05-split-mu-4wd-simulator', title: 'Lock the axles', text: ['Set grip for each wheel, then', 'compare open, limited-slip and', 'locked differentials in 2H, 4H, 4L.'], time: '0:36 to 0:46', route: '/simulator', setup: SPLIT },
  { file: '06-2dof-friction-circle-abs', title: 'Find the limit of grip', text: ['Steering and drive force share', 'one friction circle on each tire.'], time: '0:46 to 0:56', route: '/simulator', setup: "s.setActiveConfigId('vehicle.config.ice-rwd'); s.setSimActiveTab('dynamics'); s.setDynamicsSubTab('traction');" },
  { file: '07-offline-campus-projector', title: 'Ready for the classroom', text: ['Slides, posters and 12 lab sheets', 'to print or project. Stored files', 'work without internet.'], time: '0:56 to 1:04', route: '/resources?part=teaching' },
  { file: '08-open-engineering-cta', title: 'Read how it works', text: ['10 modules and 37 topics explain', 'the equations behind every', 'result.'], time: '1:04 to 1:12', route: '/library' },
];
for (const [i, st] of stories.entries()) {
  if (!st.file.includes(filter)) continue;
  writeFileSync(
    `public/assets/marketing/promo-kit/story-${st.file}.svg`,
    svg(
      1920,
      1080,
      `Scene ${i + 1}: ${st.title}`,
      `  <rect width="1920" height="1080" fill="#0B111C"/>
  <clipPath id="shot"><rect x="580" y="135" width="1296" height="810" rx="14"/></clipPath>
  <image href="${await jpeg({ ...st, w: 1440, h: 900 })}" x="580" y="135" width="1296" height="810" clip-path="url(#shot)"/>
  <rect x="580" y="135" width="1296" height="810" rx="14" fill="none" stroke="#334155" stroke-width="2"/>
  <text x="60" y="330" fill="#22D3EE" font-family="${SANS}" font-size="24" font-weight="600">Scene ${i + 1} of 8</text>
  <text x="60" y="400" fill="#F8FAFC" font-family="${SANS}" font-size="44" font-weight="700">${esc(st.title)}</text>
${st.text.map((l, k) => `  <text x="60" y="${470 + k * 40}" fill="#CBD5E1" font-family="${SANS}" font-size="28">${esc(l)}</text>`).join('\n')}
  <text x="60" y="${510 + st.text.length * 40}" fill="#94A3B8" font-family="${SANS}" font-size="24">${st.time}</text>
  <text x="60" y="1030" fill="#94A3B8" font-family="${SANS}" font-size="22">KINERA. Explore the Mechanics. Understand the Motion.</text>`,
    ),
  );
  console.log('story', st.file);
}
await browser.close();
