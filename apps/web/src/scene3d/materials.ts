export interface HighlightState {
  selectedId: string | null;
  hoveredId: string | null;
  upstreamIds: Set<string>;
  downstreamIds: Set<string>;
  isolatedId: string | null;
  soloIsolation: boolean;
  activeJourneyIds: Set<string>;
}

export function getHighlightEmissive(
  canonicalId: string,
  state: HighlightState,
): { color: string; intensity: number; opacityMul: number; hidden: boolean } {
  const isSelected = state.selectedId === canonicalId;
  const isHovered = state.hoveredId === canonicalId;
  const isUpstream = state.upstreamIds.has(canonicalId);
  const isDownstream = state.downstreamIds.has(canonicalId);
  const isJourney = state.activeJourneyIds.has(canonicalId);

  let opacityMul = 1.0;
  let hidden = false;
  if (state.isolatedId && state.isolatedId !== canonicalId) {
    if (state.soloIsolation) {
      hidden = true;
    } else {
      opacityMul = 0.08;
    }
  }

  // A journey stage fades the rest of the car so parts inside housings can be seen.
  if (state.activeJourneyIds.size > 0 && !isJourney) opacityMul = Math.min(opacityMul, 0.3);

  if (isSelected) {
    return { color: '#00E5FF', intensity: 0.75, opacityMul: 1.0, hidden: false };
  }
  if (isJourney) {
    return { color: '#00E5FF', intensity: 0.6, opacityMul, hidden };
  }
  if (isHovered) {
    return { color: '#38BDF8', intensity: 0.45, opacityMul, hidden };
  }
  if (isUpstream) {
    return { color: '#3B82F6', intensity: 0.45, opacityMul: 1.0, hidden: false };
  }
  if (isDownstream) {
    return { color: '#F59E0B', intensity: 0.45, opacityMul: 1.0, hidden: false };
  }
  return { color: '#000000', intensity: 0, opacityMul, hidden };
}
