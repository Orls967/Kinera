import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { driveLayers, engineLayers, partSound, STAGE_SOUNDS } from '../src/audio/mix';
import { COMPONENT_ASSETS, listAssetTree } from '../src/assets/assets';
import { buildJourneyStagesForConfig } from '../src/data/animations';
import { VEHICLE_CONFIGURATIONS } from '../src/data/configs';

const base = (p: string) => p.split('/').pop()!.replace(/\.\w+$/, '');
const files = listAssetTree('assets/audio');
const names = new Set(files.filter((f) => !f.includes('fallback-mp3')).map(base));

const total = (layers: { gain: number }[]) => layers.reduce((a, l) => a + l.gain, 0);

describe('sounds', () => {
  it('has an mp3 copy of every ogg file', () => {
    const ogg = files.filter((f) => f.endsWith('.ogg'));
    const mp3 = new Set(files.filter((f) => f.endsWith('.mp3')));
    expect(ogg.filter((f) => !mp3.has(f.replace('assets/audio', 'assets/audio/fallback-mp3').replace('.ogg', '.mp3')))).toEqual([]);
  });

  it('names only files that exist', () => {
    const code = (readdirSync('src', { recursive: true }) as string[]).filter((f) => /\.tsx?$/.test(f)).map((f) => readFileSync(`src/${f}`, 'utf8')).filter((t) => /from '\.+\/(audio\/)?(mix|sound|chartTune)'/.test(t) || t.includes('STAGE_SOUNDS:')).join('\n');
    const used = [...code.matchAll(/'((?:ice-i4|ice-four-stroke-slowmo|ev-pmsm|ev-bms|ev-regen|ev-dual-motor|foley|mech|a11y|loop|road-roll|aero-wind|brake-(?:pad|rotor)|diff-4wd|suspension-bump|ambience|ir)-[a-z0-9-]+)'/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThan(50);
    expect([...new Set(used)].filter((n) => !names.has(n))).toEqual([]);
  });

  it('gives every journey step a sound', () => {
    for (const config of VEHICLE_CONFIGURATIONS)
      for (const stage of buildJourneyStagesForConfig(config, { evRegenMode: false, fourWdMode: '4H' })) expect(STAGE_SOUNDS, stage.id).toHaveProperty(stage.id);
  });

  it('finds sounds for parts', () => {
    expect(partSound('ice.engine.valvetrain')).toBe('foley-valvetrain-cam-tick');
    expect(partSound('drivetrain.rwd.rear-differential')).toBe('foley-differential-spider-turn');
    expect(partSound('vehicle.structure.unibody')).toBeUndefined();
    for (const id of Object.keys(COMPONENT_ASSETS)) if (partSound(id)) expect(names).toContain(partSound(id));
  });

  it('mixes the two nearest engine loops at their own pitch', () => {
    expect(engineLayers(false, 0, 1)).toEqual([]);
    expect(engineLayers(false, 2500, 1)).toEqual([{ name: 'ice-i4-cruise-2500rpm', gain: 1, rate: 1 }]);
    const mid = engineLayers(false, 3500, 1);
    expect(mid.map((l) => l.name)).toEqual(['ice-i4-cruise-2500rpm', 'ice-i4-torque-4400rpm']);
    expect(mid[0].rate).toBeCloseTo(1.4);
    expect(engineLayers(false, 7000, 1)[0].name).toBe('ice-i4-rev-limiter-6800rpm');
    expect(engineLayers(true, 13000, 1)[0]).toMatchObject({ name: 'ev-pmsm-high-8000-14000rpm', gain: 0.85 });
  });

  it('follows speed, road and brakes in a run', () => {
    const at = (speedMps: number, extra = {}) =>
      driveLayers({
        configId: 'vehicle.config.ice-rwd',
        frame: { speedMps, accelLongMps2: 0, accelLatMps2: 0, frictionUtilization: [0, 0, 0, 0] },
        mu: 0.9,
        throttle: 0,
        brake: 0,
        gear: 3,
        absActive: false,
        ...extra,
      });
    expect(at(0)).toEqual([]);
    expect(total(at(50))).toBeGreaterThan(total(at(10)));
    expect(at(20, { mu: 0.55 }).map((l) => l.name)).toContain('road-roll-wet-spray');
    const stop = at(30, { brake: 1, absActive: true, frame: { speedMps: 30, accelLongMps2: -8, accelLatMps2: 0, frictionUtilization: [1, 1, 1, 1] } });
    expect(stop.map((l) => l.name)).toEqual(expect.arrayContaining(['loop-abs-12hz-hydraulic-pulse', 'loop-vented-brake-decel-bed']));
  });
});
