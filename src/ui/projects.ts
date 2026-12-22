import type { FactRow } from './components/FactPanel';
import { IMAGES } from './images';

// One source for the project rows shown on the hub (a subset) and on /projects (all of them)
export interface ProjectEntry {
  id: 'datavista' | 'neuroinsight-ai' | 'attrition';
  image: { src: string; width: number; height: number };
  alt: string;
  title: string;
  summary: string;
  facts: string;
  // one plain sentence on the project's limitations; omitted when nothing certain can be said
  limitations?: string;
  // Home page only (HomeProjectRow)
  points?: string[];
  panelRows?: FactRow[];
  // First link is the main one. internal: client-side route; otherwise a plain external link
  actions: { label: string; href: string; internal?: boolean }[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'datavista',
    image: IMAGES.datavistaOverview,
    alt: 'DataVista overview of a Play Store dataset: row and column counts, an insights panel and the numeric-columns table',
    title: 'DataVista',
    summary: 'Browser-only analytics. Import a CSV or Excel file, clean it, explore it and pivot it, with no backend.',
    facts: '1,746 unit tests and 80 end-to-end tests · 11 AI providers · MIT licence',
    points: [
      'Imports CSV, TSV and XLSX files up to 100 MB in a Web Worker, with data kept in IndexedDB.',
      'Cleans, pivots and charts the data, and exports to CSV, PNG, SVG and a PDF report.',
      'Recursive-descent formula parser for calculated fields and window functions (ROW_NUMBER, RANK, DENSE_RANK, rolling averages).',
      'AI copilot with tool calling over 11 AI providers, with four privacy levels and PII masking.',
    ],
    panelRows: [
      { label: 'Built with', value: 'React 18, TypeScript, Vite, Zustand, Dexie (IndexedDB), D3' },
      { label: 'Tests', value: '1,746 unit and 80 end-to-end' },
      { label: 'Licence', value: 'MIT' },
    ],
    actions: [
      { label: 'Read the case study', href: '/projects/datavista', internal: true },
      { label: 'Open the live demo', href: 'https://vardaanbazaz.github.io/datavista/' },
    ],
  },
  {
    id: 'neuroinsight-ai',
    image: IMAGES.neuroThumb,
    alt: 'Bar chart comparing five classifiers on accuracy, precision, recall and F1, with a majority-class baseline',
    title: 'NeuroInsight AI',
    summary:
      'Telling Parkinson’s voice recordings from healthy ones, with cross-validation grouped by subject so no person appears in both training and test.',
    facts: 'One engineered index, VIC, scores 0.833 mean AUC against 0.734 for the raw 22 features',
    limitations: 'No classifier clearly beats always predicting the majority class (accuracy 0.756), and VIC only matches its three parent features. Research only, not diagnostic.',
    actions: [{ label: 'Read the case study', href: '/projects/neuroinsight-ai', internal: true }],
  },
  {
    id: 'attrition',
    image: IMAGES.attritionThumb,
    alt: 'SHAP summary plot for the attrition model, dots coloured from teal for low feature values to clay for high',
    title: 'Employee Attrition Analysis',
    summary: 'Four models on IBM’s fictional HR data, chosen on cross-validated PR-AUC and explained with SHAP.',
    facts: '1,470 rows · stratified 5-fold CV, with SMOTENC applied inside each training fold',
    limitations: 'XGBoost ties Logistic Regression on PR-AUC (0.578 vs 0.577) but recalls only 0.268 of the 71 test leavers (0.535 for Logistic Regression). SHAP shows associations, not causes.',
    panelRows: [
      { label: 'Built with', value: 'Python, Pandas, scikit-learn, XGBoost, SHAP' },
      { label: 'Data', value: '1,470 rows' },
      { label: 'XGBoost', value: '0.766 test ROC-AUC' },
      { label: 'PR-AUC', value: '0.578 (XGBoost) vs 0.577 (Logistic Regression)' },
      { label: 'Recall', value: '0.268 vs 0.535 on the 71 test leavers' },
      { label: 'Top SHAP features', value: 'overtime, stock option level, years with current manager (associations, not causes)' },
    ],
    actions: [{ label: 'Read the case study', href: '/projects/employee-attrition-analysis', internal: true }],
  },
];

export const projectById = (id: ProjectEntry['id']): ProjectEntry => {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
};
