/**
 * Renders the still pictures under public/assets/renders (camera presets, states, journey stages)
 * from the running app. Start `npm run dev -- --port 5199` first, then: node scripts/render-stills.mjs [filter]
 */
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';

const BASE = process.env.BASE ?? 'http://localhost:5199/';
const OUT = 'public/assets/renders';
const filter = process.argv[2] ?? '';
const CONFIGS = ['ice-fwd', 'ice-rwd', 'ice-awd', 'ice-4wd', 'ev-fwd', 'ev-rwd', 'ev-dual-awd'];

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });

const open = async (route) => {
  await page.goto('about:blank');
  await page.goto(`${BASE}#${route}`);
  await page.waitForFunction(() => window.__kinera?.getState().sceneStats.triangles > 10000, null, { timeout: 60000 });
  await page.addStyleTag({
    content: `[data-testid="kinera-3d-viewport"]{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;z-index:99999;border:0!important;border-radius:0!important}
      .kin-panel,.kin-lab-workspace{contain:none!important;transform:none!important;backdrop-filter:none!important}
      [data-testid="kinera-3d-viewport"] ~ *{display:none!important}`,
  });
};

const shoot = async (file, state, wait = 2600) => {
  if (!file.includes(filter)) return;
  await page.evaluate((s) => window.__kinera.setState(s), state);
  await page.waitForTimeout(wait);
  const png = `${tmpdir()}/kinera-still.png`;
  await page.screenshot({ path: png });
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=84,method=6)', png, `${OUT}/${file}`]);
  rmSync(png);
  console.log(file);
};

const cfg = (c) => `vehicle.config.${c}`;
const preset = (id) => page.evaluate((p) => window.__kinera.getState().setCameraPreset(p), id);

await open('/anatomy');
const plain = { selectedComponentId: null, showPowerFlow: false, explodeFactor: 0, shellTransparency: 0.86, qualityTier: 'high' };
for (const file of readdirSync(`${OUT}/camera-presets`)) {
  const [, c, p] = file.match(new RegExp(`^cam-(${CONFIGS.join('|')})-(.+)\\.webp$`));
  await preset(p);
  await shoot(`camera-presets/${file}`, { ...plain, activeConfigId: cfg(c) });
}
await preset('isometric-front');
for (const file of readdirSync(`${OUT}/states`)) {
  const [, c, s] = file.match(new RegExp(`^state-(${CONFIGS.join('|')})-(.+)\\.webp$`));
  const state = {
    'chassis-reveal': { shellTransparency: 0.72 },
    'powertrain-reveal': { shellTransparency: 0.93, showPowerFlow: true },
    'exploded-100': { shellTransparency: 0.9, explodeFactor: 1 },
  }[s];
  await shoot(`states/${file}`, { ...plain, activeConfigId: cfg(c), ...state });
}

await open('/journey');
const stageConfig = (n) =>
  n.startsWith('ev') ? 'ev-dual-awd' : n.includes('awd') ? 'ice-awd' : n.includes('4wd') ? 'ice-4wd' : 'ice-rwd';
const STAGE_INDEX = {
  'ice-01': 0, 'ice-02': 1, 'ice-03': 2, 'ice-04': 3, 'ice-05': 4, 'ice-06': 5, 'ice-07': 5, 'ice-08': 5, 'ice-09': 6, 'ice-10': 7,
  'ev-01': 0, 'ev-02': 1, 'ev-03': 2, 'ev-04': 3, 'ev-05': 4, 'ev-06': 5,
};
for (const file of readdirSync(`${OUT}/journey-stages`)) {
  const name = file.replace(/^stage-|\.webp$/g, '');
  const regen = name.startsWith('ev-regen');
  const index = regen ? Number(name.slice(9, 11)) - 1 : STAGE_INDEX[name.slice(0, name.indexOf('-') + 3)];
  await shoot(`journey-stages/${file}`, {
    activeConfigId: cfg(stageConfig(name)),
    journeyEvRegen: regen,
    journeyPlaying: false,
    journeyStepIndex: index,
    fourWdMode: '4H',
    showPowerFlow: true,
    shellTransparency: 0.93,
  });
}
await browser.close();
