import type { Difficulty } from "./modules";

export interface Exercise {
  id: string;
  title: string;
  problem: string;
  skills: string[];
  difficulty: Difficulty;
  output: string;
  module: number;
}

export interface MlProject {
  id: string;
  name: string;
  problem: string;
  difficulty: Difficulty;
  algorithms: string[];
  skills: string[];
  outcome: string;
  dataset: { label: string; url: string } | null;
}

type ExerciseRow = [string, string, string, Difficulty, string, number];

const exerciseRows: ExerciseRow[] = [
  ["NumPy array manipulation", "Reshape, slice and normalise arrays without loops.", "Indexing; Broadcasting", "Beginner", "A notebook with each result verified by an assertion.", 2],
  ["Pandas data cleaning", "Fix types, gaps and duplicates in a messy table.", "Pandas; Data types", "Beginner", "A clean CSV and a list of changes.", 4],
  ["Exploratory Data Analysis", "Find patterns and problems in a new dataset.", "Pandas; Seaborn", "Beginner", "Five findings, each backed by a plot.", 4],
  ["Linear Regression implementation", "Fit a line with NumPy, then with scikit-learn.", "Gradient descent; scikit-learn", "Beginner", "Matching coefficients and an RMSE.", 5],
  ["Classification with scikit-learn", "Train three classifiers on one dataset.", "scikit-learn; Pipelines", "Intermediate", "A metric table for the three models.", 6],
  ["Model evaluation", "Choose a metric and threshold for imbalanced data.", "Precision; Recall; ROC", "Intermediate", "A confusion matrix and a justified threshold.", 8],
  ["Clustering implementation", "Cluster unlabeled data and describe each group.", "K-Means; PCA", "Intermediate", "A labelled cluster plot.", 7],
  ["Model comparison", "Compare models with cross-validation and tuning.", "Cross-validation; Grid Search", "Advanced", "A ranked table with mean and spread per model.", 9],
];

export const exercises: Exercise[] = exerciseRows.map(([title, problem, skills, difficulty, output, module], i) => ({ id: `ex-${i + 1}`, title, problem, skills: skills.split("; "), difficulty, output, module }));

type ProjectRow = [string, string, Difficulty, string, string, string, MlProject["dataset"]?];

const projectRows: ProjectRow[] = [
  ["House Price Prediction", "Estimate the sale price of a house from its features.", "Beginner", "Linear Regression; Random Forest", "Pandas; Regression metrics", "A model with a reported RMSE."],
  ["Student Performance Prediction", "Predict a final grade from study and background data.", "Beginner", "Linear Regression; Decision Tree", "EDA; Encoding", "Predictions plus the factors that matter most."],
  ["Iris Flower Classification", "Identify the species of an iris from four measurements.", "Beginner", "Logistic Regression; KNN", "Splitting; Accuracy", "A classifier and a confusion matrix.", { label: "Iris in scikit-learn", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html" }],
  ["Email Spam Detection", "Separate spam from normal messages.", "Intermediate", "Naive Bayes; Logistic Regression", "Text features; Precision and recall", "A filter with a low false alarm rate."],
  ["Customer Segmentation", "Group customers with similar behaviour.", "Intermediate", "K-Means; PCA", "Scaling; Cluster evaluation", "Named segments with a short profile each."],
  ["Phishing URL Detection", "Flag malicious web addresses from URL features.", "Intermediate", "Random Forest; XGBoost", "Feature engineering; F1", "A detector with feature importance analysis.", { label: "PhiUSIIL Phishing URL (UCI)", url: "https://archive.ics.uci.edu/dataset/967" }],
  ["Medical Image Classification", "Classify medical images and study the errors.", "Advanced", "Transfer learning with a CNN", "PyTorch; Patient-level splits", "A model with per-class results and stated limits."],
  ["Ensemble-based Classification", "Improve on single models by combining them.", "Advanced", "Stacking; Boosting", "Cross-validation; Leakage control", "An ablation showing what each model adds."],
  ["Explainable Machine Learning", "Show why a model made each prediction.", "Advanced", "SHAP; Permutation importance", "Interpretation; Communication", "Explanations checked against domain sense."],
];

export const mlProjects: MlProject[] = projectRows.map(([name, problem, difficulty, algorithms, skills, outcome, dataset], i) => ({ id: `mlp-${i + 1}`, name, problem, difficulty, algorithms: algorithms.split("; "), skills: skills.split("; "), outcome, dataset: dataset ?? null }));

export const mlResources: { category: string; items: [name: string, url: string][] }[] = [
  { category: "Language and libraries", items: [["Python documentation", "https://docs.python.org/3/"], ["NumPy documentation", "https://numpy.org/doc/stable/"], ["Pandas documentation", "https://pandas.pydata.org/docs/"], ["Matplotlib documentation", "https://matplotlib.org/stable/"], ["Seaborn documentation", "https://seaborn.pydata.org/"], ["Scikit-learn documentation", "https://scikit-learn.org/stable/"]] },
  { category: "Practice and data", items: [["Google Colab", "https://colab.research.google.com/"], ["Kaggle datasets", "https://www.kaggle.com/datasets"], ["UCI Machine Learning Repository", "https://archive.ics.uci.edu/"]] },
];
