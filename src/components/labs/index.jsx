import {
  MenelausCevaLab,
  RadicalAxisLab,
  SymmedianPtolemyLab,
} from './GeometryInteractiveLabs';
import {
  ChessboardInvariantLab,
  MonovariantGameLab,
  ConvexHullLab,
} from './CombinatoricsInteractiveLabs';
import {
  OrdCycleWheelLab,
  ConjugateBalancerLab,
} from './AlgebraNumberLabs';
import {
  TrigElevationLab,
  ArcSectorRotationLab,
  Van2TierBuilderLab,
} from './SgdToanVanLabs';

export const INTERACTIVE_LAB_MAP = {
  'hh-6-menelaus-ceva': MenelausCevaLab,
  'hh-7-radical-axis': RadicalAxisLab,
  'hh-8-symmedian': SymmedianPtolemyLab,
  'comb-chessboard': ChessboardInvariantLab,
  'comb-monovariant-game': MonovariantGameLab,
  'comb-convex-hull': ConvexHullLab,
  'ord-cycle-wheel': OrdCycleWheelLab,
  'conjugate-balancer': ConjugateBalancerLab,
  'trig-elevation': TrigElevationLab,
  'arc-sector-rotation': ArcSectorRotationLab,
  'van-2tier-builder': Van2TierBuilderLab,
};

export function InteractiveLabRenderer({ labId }) {
  if (!labId) return null;
  const Comp = INTERACTIVE_LAB_MAP[labId];
  if (!Comp) return null;
  return <Comp />;
}
