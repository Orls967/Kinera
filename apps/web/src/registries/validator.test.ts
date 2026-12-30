import { describe, expect, it } from 'vitest';
import { ANIMATION_SEQUENCES } from '../data/animations';
import { COMPONENT_KNOWLEDGE, DYNAMICS_MODEL_INFO } from '../data/componentKnowledge';
import { COMPONENT_BY_ID, COMPONENTS } from '../data/components';
import { VEHICLE_CONFIGURATIONS } from '../data/configs';
import { EQUATIONS } from '../data/equations';
import { ENGINEERING_INSIGHTS } from '../data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../data/library';
import { REFERENCES } from '../data/references';
import { SIMULATOR_GUIDES } from '../data/simulatorGuides';
import {
  validateAnimationSequenceSchema,
  validateComponentSchema,
  validateVehicleConfigurationSchema,
} from './validator';

const CANONICAL_ID_REGEX = /^[a-z][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*){2,4}$/;
const INSIGHT_IDS = new Set(ENGINEERING_INSIGHTS.map((t) => t.id));
const LIBRARY_IDS = new Set(TECHNICAL_LIBRARY_MODULES.map((m) => m.id));

describe('Schema & Canonical Registry Integrity', () => {
  it('validates all 7 vehicle configurations against vehicle-configuration.schema.json', () => {
    expect(VEHICLE_CONFIGURATIONS).toHaveLength(7);
    const ids = new Set<string>();
    for (const cfg of VEHICLE_CONFIGURATIONS) {
      expect(CANONICAL_ID_REGEX.test(cfg.id)).toBe(true);
      expect(ids.has(cfg.id)).toBe(false);
      ids.add(cfg.id);
      const res = validateVehicleConfigurationSchema(cfg);
      expect(res.errors).toEqual([]);
      expect(res.valid).toBe(true);
    }
  });

  it('validates all component metadata records against component.schema.json', () => {
    expect(COMPONENTS.length).toBeGreaterThanOrEqual(45);
    for (const comp of COMPONENTS) {
      expect(CANONICAL_ID_REGEX.test(comp.id)).toBe(true);
      const res = validateComponentSchema(comp);
      expect(res.errors).toEqual([]);
      expect(res.valid).toBe(true);
      for (const refId of comp.engineeringReferences) {
        expect(REFERENCES[refId]).toBeDefined();
      }
    }
  });

  it('validates all animation sequences against animation-sequence.schema.json', () => {
    for (const seq of ANIMATION_SEQUENCES) {
      expect(CANONICAL_ID_REGEX.test(seq.id)).toBe(true);
      const res = validateAnimationSequenceSchema(seq);
      expect(res.errors).toEqual([]);
      expect(res.valid).toBe(true);
    }
  });

  it('verifies all 29 canonical equations and verified references', () => {
    expect(Object.keys(EQUATIONS)).toHaveLength(29);
    for (const eq of Object.values(EQUATIONS)) {
      expect(CANONICAL_ID_REGEX.test(eq.id)).toBe(true);
      expect(REFERENCES[eq.referenceId]).toBeDefined();
      expect(REFERENCES[eq.referenceId].verificationStatus).toBe('VERIFIED');
    }
  });

  it('verifies all 37 Engineering Insights topics and cross-links', () => {
    expect(ENGINEERING_INSIGHTS).toHaveLength(37);
    for (const topic of ENGINEERING_INSIGHTS) {
      expect(CANONICAL_ID_REGEX.test(topic.id)).toBe(true);
      for (const eqId of topic.equationIds) {
        expect(EQUATIONS[eqId]).toBeDefined();
      }
      for (const compId of topic.componentIds) {
        if (compId.startsWith('vehicle.dynamics.')) {
          expect(DYNAMICS_MODEL_INFO[compId]).toBeDefined();
        } else {
          expect(COMPONENT_BY_ID[compId]).toBeDefined();
        }
      }
      for (const refId of topic.referenceIds) {
        expect(REFERENCES[refId]).toBeDefined();
      }
      expect(topic.background?.length).toBeGreaterThan(20);
      expect(topic.corePrinciple?.length).toBeGreaterThan(20);
      expect(topic.explanation.length).toBeGreaterThanOrEqual(3);
      expect(topic.workedExample.steps?.length).toBeGreaterThanOrEqual(2);
      expect(topic.workedExample.interpretation?.length).toBeGreaterThan(10);
      expect(topic.practicalApplication?.length).toBeGreaterThan(15);
      expect(topic.systemRelationships?.length).toBeGreaterThan(15);
      expect(topic.assumptionsAndLimitations?.length).toBeGreaterThanOrEqual(1);
      expect(topic.relatedLibraryIds?.length).toBeGreaterThanOrEqual(1);
      for (const libId of topic.relatedLibraryIds ?? []) {
        expect(LIBRARY_IDS.has(libId)).toBe(true);
      }
    }
  });

  it('verifies all 10 Technical Library modules follow the enriched 9-part academic template', () => {
    expect(TECHNICAL_LIBRARY_MODULES).toHaveLength(10);
    for (const mod of TECHNICAL_LIBRARY_MODULES) {
      expect(CANONICAL_ID_REGEX.test(mod.id)).toBe(true);
      expect(mod.overview.learningObjectives.length).toBeGreaterThan(0);
      expect(mod.fundamentals.length).toBeGreaterThanOrEqual(3);
      expect(mod.operatingPrinciples.length).toBeGreaterThanOrEqual(2);
      expect(mod.mechanismsAndAnatomy?.length).toBeGreaterThanOrEqual(2);
      expect(mod.equationIds.length).toBeGreaterThan(0);
      expect(mod.workedExamples?.length).toBeGreaterThanOrEqual(1);
      expect(mod.engineeringApplications.length).toBeGreaterThanOrEqual(2);
      expect(mod.assumptionsAndLimitations?.length).toBeGreaterThanOrEqual(1);
      expect(mod.diagramId).toBeTruthy();
      expect(mod.relatedSimulations.length).toBeGreaterThan(0);
      expect(mod.glossaryTerms.length).toBeGreaterThanOrEqual(3);
      expect(mod.referenceIds.length).toBeGreaterThan(0);
      for (const eqId of mod.equationIds) {
        expect(EQUATIONS[eqId]).toBeDefined();
      }
      for (const cid of mod.componentIds) {
        if (cid.startsWith('vehicle.dynamics.')) {
          expect(DYNAMICS_MODEL_INFO[cid]).toBeDefined();
        } else {
          expect(COMPONENT_BY_ID[cid]).toBeDefined();
        }
      }
      for (const insId of mod.linkedInsightIds) {
        expect(INSIGHT_IDS.has(insId)).toBe(true);
      }
      for (const refId of mod.referenceIds) {
        expect(REFERENCES[refId]).toBeDefined();
      }
    }
  });

  it('verifies complete component engineering knowledge coverage across all 76 components', () => {
    expect(COMPONENTS.length).toBe(76);
    for (const comp of COMPONENTS) {
      const know = COMPONENT_KNOWLEDGE[comp.id];
      expect(know, `Missing COMPONENT_KNOWLEDGE for ${comp.id}`).toBeDefined();
      expect(know.overview.length).toBeGreaterThan(40);
      expect(know.internalAnatomy.parts.length).toBeGreaterThanOrEqual(1);
      expect(know.workingPrincipleSteps.length).toBeGreaterThanOrEqual(2);
      expect(know.parameters.length).toBeGreaterThanOrEqual(1);
      expect(know.limitations.length).toBeGreaterThanOrEqual(1);
      expect(know.relatedInsightIds.length).toBeGreaterThanOrEqual(1);
      expect(know.relatedLibraryIds.length).toBeGreaterThanOrEqual(1);
      for (const eqId of know.equationIds) {
        expect(EQUATIONS[eqId]).toBeDefined();
      }
      for (const sf of know.supplementalFormulas ?? []) {
        expect(REFERENCES[sf.referenceId]).toBeDefined();
      }
      for (const insId of know.relatedInsightIds) {
        expect(INSIGHT_IDS.has(insId)).toBe(true);
      }
      for (const libId of know.relatedLibraryIds) {
        expect(LIBRARY_IDS.has(libId)).toBe(true);
      }
    }
  });

  it('verifies all 6 simulator tab guides have inputs, outputs, equations, and limitations', () => {
    const keys = Object.keys(SIMULATOR_GUIDES);
    expect(keys).toHaveLength(6);
    for (const guide of Object.values(SIMULATOR_GUIDES)) {
      expect(guide.inputs.length).toBeGreaterThanOrEqual(2);
      expect(guide.outputs.length).toBeGreaterThanOrEqual(2);
      expect(guide.assumptions.length).toBeGreaterThanOrEqual(2);
      expect(guide.limitations.length).toBeGreaterThanOrEqual(1);
      expect(guide.governingEquationIds.length).toBeGreaterThanOrEqual(3);
      for (const eqId of guide.governingEquationIds) {
        expect(EQUATIONS[eqId]).toBeDefined();
      }
    }
  });
});
