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
    actions: [{ label: 'Read the case study', href: '/projects/employee-attrition-analysis', internal: true }],
  },
];

export const projectById = (id: ProjectEntry['id']): ProjectEntry => {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
};
