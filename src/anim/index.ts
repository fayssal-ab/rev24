import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Anim = LazyExoticComponent<ComponentType<any>>;

/** Interactive animations referenced by name from content files (`{ "type": "animation", "component": "..." }`). */
export const ANIMATIONS: Record<string, Anim> = {
  BootSequence: lazy(() => import('./linux/BootSequence')),
  RootPasswordReset: lazy(() => import('./linux/RootPasswordReset')),
  PermissionCalculator: lazy(() => import('./linux/PermissionCalculator')),
  PasswdLineExplorer: lazy(() => import('./linux/PasswdLineExplorer')),
  FHSTree: lazy(() => import('./linux/FHSTree')),
  GrubConfigFlow: lazy(() => import('./linux/GrubConfigFlow')),
  SystemdStates: lazy(() => import('./linux/SystemdStates')),
  RpmVsDnf: lazy(() => import('./linux/RpmVsDnf')),
  LinuxTimeline: lazy(() => import('./linux/LinuxTimeline')),
  HypothesisTestVisualizer: lazy(() => import('./data/HypothesisTestVisualizer')),
  ErrorTable: lazy(() => import('./data/ErrorTable')),
  ChiSquareBuilder: lazy(() => import('./data/ChiSquareBuilder')),
  AnalysisTypesCards: lazy(() => import('./data/AnalysisTypesCards')),
  DataPipeline: lazy(() => import('./data/DataPipeline')),
  ChartChooser: lazy(() => import('./data/ChartChooser')),
  PandasReadPlayground: lazy(() => import('./data/PandasReadPlayground')),
  MatplotlibStyles: lazy(() => import('./data/MatplotlibStyles')),
  MeanMedianShapes: lazy(() => import('./data/MeanMedianShapes')),
  CorrelationShapes: lazy(() => import('./data/CorrelationShapes')),
  OracleArchitecture: lazy(() => import('./oracle/OracleArchitecture')),
  OracleStartup: lazy(() => import('./oracle/OracleStartup')),
  RedoLogCycle: lazy(() => import('./oracle/RedoLogCycle')),
  InstanceDiagram: lazy(() => import('./oracle/InstanceDiagram')),
  CdbPdbExplorer: lazy(() => import('./oracle/CdbPdbExplorer')),
  GraphAlgo: lazy(() => import('./ro/GraphAlgo')),
  GraphArena: lazy(() => import('./ro/GraphArena')),
  ScreenFilesFlow: lazy(() => import('./mobile/ScreenFilesFlow')),
  ActivityLifecycle: lazy(() => import('./mobile/ActivityLifecycle')),
  AndroidUnits: lazy(() => import('./mobile/AndroidUnits')),
  NavigationFlow: lazy(() => import('./mobile/NavigationFlow')),
  ConstraintReader: lazy(() => import('./mobile/ConstraintReader')),
  RecyclerSim: lazy(() => import('./mobile/RecyclerSim')),
  LvmLayers: lazy(() => import('./linux/LvmLayers')),
  RaidLevels: lazy(() => import('./linux/RaidLevels')),
  KnnVote: lazy(() => import('./ml/KnnVote')),
  SvmMargin: lazy(() => import('./ml/SvmMargin')),
  PruneTree: lazy(() => import('./ml/PruneTree'))
};
