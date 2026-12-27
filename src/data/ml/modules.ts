import type { VideoKey } from "./videos";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Lesson {
  id: string;
  module: number;
  title: string;
  description: string;
  task: string;
  video: VideoKey | null;
  start: number;
}

export interface Module {
  number: number;
  slug: string;
  title: string;
  description: string;
  objectives: string[];
  difficulty: Difficulty;
  hours: string;
  lessons: Lesson[];
}

type Row = [title: string, description: string, task: string, video?: VideoKey, at?: string];

const seconds = (at?: string) => (at ? at.split(":").reduce((total, part) => total * 60 + Number(part), 0) : 0);

function build(number: number, title: string, difficulty: Difficulty, hours: string, description: string, objectives: string[], rows: Row[]): Module {
  return {
    number,
    slug: `module-${number}`,
    title,
    description,
    objectives,
    difficulty,
    hours,
    lessons: rows.map(([lessonTitle, lessonDescription, task, video, at], i) => ({
      id: `ml${number}-${i + 1}`,
      module: number,
      title: lessonTitle,
      description: lessonDescription,
      task,
      video: video ?? null,
      start: seconds(at),
    })),
  };
}

export const modules: Module[] = [
  build(1, "Introduction to Machine Learning", "Beginner", "3–4", "What machine learning is, where it is used and how a project flows.", ["Explain how ML differs from traditional programming", "Name the main types of learning", "Outline the steps of an ML project"], [
    ["What is Machine Learning?", "Programs that learn patterns from data instead of following hand-written rules.", "Describe one task that is easier to learn from data than to code by hand.", "p1", "2:54"],
    ["AI vs ML vs Deep Learning", "Three nested fields and how they relate.", "Draw the three as nested circles with one example each.", "p1", "10:22"],
    ["Types of Machine Learning", "Supervised, unsupervised and reinforcement learning.", "Sort five real problems into these types.", "p1", "14:34"],
    ["Real-world ML applications", "Where learned models are used every day.", "List three products you use and the prediction each makes.", "p1", "6:52"],
    ["ML workflow", "The path from raw data to a working model.", "Write the steps for a house price project.", "p1", "25:20"],
  ]),
  build(2, "Python for Machine Learning", "Beginner", "12–18", "The language and libraries used in every later module.", ["Manipulate arrays and tables", "Plot data clearly", "Work in Jupyter notebooks"], [
    ["Python fundamentals review", "Variables, control flow, functions and collections.", "Write a function that summarises a list of numbers."],
    ["NumPy", "Fast array maths with vectorised operations.", "Normalise a matrix column by column without loops.", "numpy"],
    ["Pandas", "Load, filter, group and merge tables.", "Clean a CSV file and produce a grouped summary.", "pandas"],
    ["Matplotlib", "Build line, bar, scatter and histogram plots.", "Plot the distribution of one numeric column."],
    ["Seaborn", "Statistical plots with less code.", "Draw a correlation heatmap."],
    ["Jupyter Notebook", "Mix code, output and notes in one document.", "Create a notebook that runs top to bottom without errors."],
  ]),
  build(3, "Mathematics and Statistics", "Beginner", "12–16", "The maths you need to understand why models behave as they do. These are prerequisites, studied alongside the playlist.", ["Read vector and matrix notation", "Summarise data statistically", "Explain gradient descent"], [
    ["Linear algebra fundamentals", "Vectors, matrices and the dot product.", "Compute a dot product by hand and check it with NumPy."],
    ["Probability", "Events, conditional probability and Bayes' rule.", "Solve a medical test example with Bayes' rule."],
    ["Descriptive statistics", "Mean, median, variance and standard deviation.", "Compare mean and median on skewed data."],
    ["Distributions", "Normal, binomial and skewed shapes.", "Sample from two distributions and plot them."],
    ["Derivatives", "How a function changes as its input changes.", "Differentiate a squared error loss."],
    ["Gradient descent", "Stepping downhill on a loss to fit parameters.", "Implement it for a single-feature linear model.", "p2", "46:30"],
  ]),
  build(4, "Data Preprocessing and EDA", "Beginner", "8–12", "Turning raw data into something a model can learn from.", ["Inspect a new dataset", "Handle missing and duplicate values", "Prepare features without leakage"], [
    ["Dataset understanding", "Rows, columns, types and the target.", "Write a data dictionary for one dataset."],
    ["Data cleaning", "Fixing errors and inconsistencies.", "Clean a messy table and log each change.", "p1", "33:45"],
    ["Missing value handling", "Dropping or imputing gaps.", "Compare two imputation choices."],
    ["Duplicate removal", "Finding repeated records.", "Report how many duplicates a dataset has and remove them."],
    ["Outlier detection", "Spotting unusual values and deciding what to do.", "Flag outliers with the IQR rule."],
    ["Encoding", "Turning categories into numbers.", "Apply one-hot and ordinal encoding where each fits.", "p1", "42:30"],
    ["Feature scaling", "Putting features on comparable ranges.", "Fit a scaler on training data only.", "p1", "42:30"],
    ["Exploratory Data Analysis", "Looking at data before modelling it.", "Write five findings, each with a plot.", "p1", "28:15"],
    ["Feature engineering", "Creating and selecting useful inputs.", "Add two features and measure their effect.", "p1", "54:10"],
  ]),
  build(5, "Regression", "Beginner", "8–12", "Predicting numbers, starting with a straight line.", ["Fit linear models", "Interpret a cost function", "Evaluate predictions"], [
    ["Simple Linear Regression", "One input, one numeric output.", "Fit a line and plot the residuals.", "p2", "12:04"],
    ["Multiple Linear Regression", "Several inputs combined linearly.", "Fit a model with three features and read the coefficients."],
    ["Polynomial Regression", "Curved relationships with a linear model.", "Compare degrees 1, 2 and 8 on a test set."],
    ["Regression evaluation metrics", "MSE, RMSE and R².", "Compute all three by hand and with scikit-learn."],
    ["Practical implementation", "A house price project from start to finish.", "Rebuild the video project on your own.", "p2", "1:14:56"],
  ]),
  build(6, "Classification", "Intermediate", "12–16", "Predicting categories with several algorithms.", ["Train common classifiers", "Choose between them", "Read a confusion matrix"], [
    ["Logistic Regression", "A linear model that outputs probabilities.", "Plot the sigmoid and classify at two thresholds.", "p3", "8:32"],
    ["K-Nearest Neighbors", "Classify by the closest examples.", "Tune k and record accuracy.", "p3", "1:20:17"],
    ["Naive Bayes", "Probabilistic classification with an independence assumption.", "Build a small spam filter.", "p3", "1:42:32"],
    ["Decision Tree", "A sequence of learned questions.", "Limit the depth and watch overfitting change.", "p3", "2:05:38"],
    ["Random Forest", "Many randomised trees voting together.", "Compare a forest with a single tree.", "p4", "1:27:56"],
    ["Support Vector Machine", "The boundary with the widest margin.", "Try linear and RBF kernels.", "p3", "2:42:41"],
    ["Classification evaluation", "Metrics beyond accuracy.", "Report a confusion matrix for an imbalanced task.", "p3", "56:24"],
  ]),
  build(7, "Unsupervised Learning", "Intermediate", "8–10", "Finding structure without labels.", ["Cluster data", "Reduce dimensions", "Judge cluster quality"], [
    ["K-Means Clustering", "Group points around k centres.", "Use the elbow method to pick k.", "p4", "2:45:31"],
    ["Hierarchical Clustering", "Build a tree of nested groups.", "Draw and cut a dendrogram."],
    ["DBSCAN", "Density-based clusters that can ignore noise.", "Compare it with K-Means on moon-shaped data.", "p4", "3:18:29"],
    ["Principal Component Analysis", "Project data onto directions of most variance.", "Plot the first two components.", "p4", "3:29:53"],
    ["Clustering evaluation", "Silhouette score and visual checks.", "Score three values of k."],
  ]),
  build(8, "Model Evaluation and Optimization", "Intermediate", "8–12", "Measuring models honestly and tuning them.", ["Split data correctly", "Choose suitable metrics", "Tune hyperparameters"], [
    ["Train-test split", "Holding out data for an honest score.", "Make a stratified split.", "p2"],
    ["Cross-validation", "Averaging performance over several folds.", "Run five-fold validation.", "p4", "10:46"],
    ["Confusion Matrix", "Counts of correct and wrong predictions by class.", "Label each cell for a disease test.", "p3", "56:24"],
    ["Accuracy", "The share of correct predictions.", "Show a case where high accuracy misleads.", "p3", "56:24"],
    ["Precision", "How many predicted positives are right.", "Compute it from a confusion matrix.", "p3", "56:24"],
    ["Recall", "How many real positives are found.", "Raise recall by moving the threshold.", "p3", "56:24"],
    ["F1-score", "The harmonic mean of precision and recall.", "Compare two models by F1.", "p3", "56:24"],
    ["ROC-AUC", "Ranking quality across all thresholds.", "Plot a ROC curve."],
    ["Hyperparameter tuning", "Choosing settings that training does not learn.", "List the hyperparameters of one model.", "p4", "27:12"],
    ["Grid Search", "Trying every combination in a grid.", "Tune a model with GridSearchCV.", "p4", "33:26"],
    ["Randomized Search", "Sampling combinations at random.", "Compare its run time with grid search.", "p4", "1:05:12"],
  ]),
  build(9, "Ensemble Learning", "Advanced", "8–10", "Combining models to do better than any one of them.", ["Explain bagging and boosting", "Train boosted models", "Compare ensembles fairly"], [
    ["Ensemble fundamentals", "Why combining diverse models helps.", "Average three models and compare.", "p4", "1:14:09"],
    ["Bagging", "Training on resampled data and averaging.", "Bag decision trees.", "p4", "1:27:56"],
    ["Boosting", "Models added in turn to fix earlier errors.", "Plot error as models are added.", "p4", "1:32:00"],
    ["Random Forest in practice", "Bagged trees with random feature choice.", "Read feature importances critically.", "p4", "1:49:54"],
    ["AdaBoost", "Reweighting the examples that were missed.", "Train AdaBoost on a small dataset.", "p4", "2:17:12"],
    ["Gradient Boosting", "Fitting each model to the remaining error.", "Tune the learning rate and tree count.", "p4", "2:17:12"],
    ["XGBoost", "A fast, regularised boosting library.", "Compare it with gradient boosting.", "p4", "2:17:12"],
  ]),
  build(10, "End-to-End ML Projects", "Advanced", "20–30", "Putting every step together in work you can show.", ["Define a problem", "Build and compare models", "Document the result"], [
    ["Dataset selection", "Choosing data that can answer your question.", "Shortlist three datasets and check their licences."],
    ["Problem definition", "Target, inputs, metric and success bar.", "Write a one-page problem statement."],
    ["Data preprocessing", "A reproducible preparation pipeline.", "Put all steps in a scikit-learn Pipeline.", "p1", "42:30"],
    ["Model development", "A baseline first, then stronger models.", "Record a baseline score.", "p1", "1:01:42"],
    ["Model comparison", "Comparing under identical splits.", "Make one table of models and metrics."],
    ["Model evaluation", "A final check on untouched data.", "Analyse twenty wrong predictions."],
    ["Prediction", "Using the saved model on new inputs.", "Save the pipeline and predict from a script.", "p3", "3:02:15"],
    ["Result visualization", "Figures that explain the outcome.", "Make two figures a non-expert can read."],
    ["Project documentation", "A README others can follow.", "Publish the project on GitHub with a README."],
  ]),
];

export const allLessons = modules.flatMap((m) => m.lessons);
