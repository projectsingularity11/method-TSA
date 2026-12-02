export type Source = {
  organization: string;
  title: string;
  url: string;
  published?: string;
  use: string;
};
export const sourcesAccessDate = "December 2, 2026";
export const sources = {
  google: {
    organization: "Google for Developers",
    title: "Machine Learning Crash Course",
    url: "https://developers.google.com/machine-learning/crash-course",
    use: "Supervised learning, generalization, embeddings, and classification",
  },
  nist: {
    organization: "National Institute of Standards and Technology",
    title: "AI Risk Management Framework",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    published: "2023",
    use: "Risk, trustworthiness, and evaluation",
  },
  unesco: {
    organization: "UNESCO",
    title: "Guidance for generative AI in education and research",
    url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research",
    published: "2023",
    use: "Human agency, privacy, and educational use",
  },
  playground: {
    organization: "TensorFlow",
    title: "Neural Network Playground",
    url: "https://playground.tensorflow.org/",
    use: "Visual experiment design for learned decision boundaries",
  },
  transformer: {
    organization: "Georgia Tech Polo Club",
    title: "Transformer Explainer",
    url: "https://poloclub.github.io/transformer-explainer/",
    use: "Language model representations and prediction",
  },
} satisfies Record<string, Source>;

export const modules = [
  {
    id: "foundations",
    title: "Understand AI",
    name: "Foundations",
    description: "See how data, tokens, and probability become predictions.",
    color: "clay",
    concepts: ["Machine learning", "Generalization", "Softmax", "Embedding"],
  },
  {
    id: "application",
    title: "Use AI effectively",
    name: "Application",
    description:
      "Write clearer instructions, build study workflows, and check sources.",
    color: "olive",
    concepts: ["Prompt", "Transfer", "Grounding", "Workflow"],
  },
  {
    id: "responsibility",
    title: "Use AI responsibly",
    name: "Responsibility",
    description:
      "Reason about uncertainty, fairness, privacy, and academic integrity.",
    color: "blue",
    concepts: [
      "Uncertainty",
      "Fairness",
      "Data minimization",
      "Academic integrity",
    ],
  },
] as const;

export const labs = [
  {
    id: "tokenization",
    title: "Tokenization",
    summary: "Take text apart and see what counts as a token.",
    question: "What changes when you add spaces and punctuation?",
    model:
      "This educational tokenizer groups letters, numbers, and whitespace, and separates other code points. Real models often use learned subword vocabularies.",
    prediction:
      "What happens to the token count when you add a single separated exclamation mark?",
    choices: ["It decreases", "It increases by one", "It stays fixed"],
    answer: 1,
    explanation:
      "The exclamation mark becomes its own token. Extra separating whitespace can also change the count if it creates a new run.",
  },
  {
    id: "probability",
    title: "Probability and temperature",
    summary: "Change the distribution and sample the next token.",
    question: "How does temperature change what a model might sample next?",
    model:
      "Softmax and seeded sampling are real calculations. The candidate words and scores are authored. This is a single prediction step.",
    prediction:
      "If the largest score stays fixed and temperature increases, what happens to its probability?",
    choices: [
      "It generally falls toward a uniform share",
      "It always reaches 100%",
      "The candidate is deleted",
    ],
    answer: 0,
    explanation:
      "Higher temperature shrinks scaled score differences. Lower-scored candidates gain probability when scores differ.",
  },
  {
    id: "classification",
    title: "Classification",
    summary: "Train a classifier and inspect its decision boundary.",
    question: "How do the nearest labeled examples affect a prediction?",
    model:
      "The chart evaluates k-nearest neighbors at each grid cell using two synthetic features. Fixed held-out examples estimate performance for this toy distribution.",
    prediction:
      "If the three nearest points have labels neutral, neutral, and green, what does k = 3 predict?",
    choices: ["Green", "Neutral", "An even tie"],
    answer: 1,
    explanation:
      "Neutral has two out of three votes. A distant cluster outside the nearest three has no vote.",
  },
  {
    id: "representations",
    title: "Representation space",
    summary: "Compare distances in a small map of word meanings.",
    question: "What can nearby points tell you about a representation?",
    model:
      "These positions are illustrative and hand-authored. Real embeddings often have hundreds or thousands of dimensions.",
    prediction:
      "If two points appear near each other in this projection, what can you claim?",
    choices: [
      "They always mean the same thing",
      "They are close in this displayed space",
      "Their meanings are independent of context",
    ],
    answer: 1,
    explanation:
      "Distance describes the chosen representation. A projection can obscure other dimensions, and context can change meaning.",
  },
  {
    id: "grounding",
    title: "Grounding and verification",
    summary: "Find evidence and check what it actually supports.",
    question: "Can a relevant search result fail to support a claim?",
    model:
      "This miniature retrieval exercise ranks local fictional documents by binary cosine similarity. The response examples are authored and the system does not generate text.",
    prediction:
      "A passage mentions classroom temperature but says it was never measured. Can it support a claim that classrooms cooled?",
    choices: [
      "Yes, keyword overlap proves it",
      "No, it states that evidence is missing",
      "Yes, if it ranks first",
    ],
    answer: 1,
    explanation:
      "Retrieval finds relevant text. Verification requires checking what that text says, including exclusions and uncertainty.",
  },
  {
    id: "bias",
    title: "Dataset bias",
    summary: "Change representation and measure subgroup outcomes.",
    question: "How can aggregate accuracy hide a weak subgroup result?",
    model:
      "The two fictional groups have different synthetic label patterns. A shared model uses only x and y. A fixed, balanced test set makes subgroup comparisons possible.",
    prediction:
      "When one group dominates an evaluation set, which score most strongly drives overall accuracy?",
    choices: [
      "The smaller group’s score",
      "Both scores equally",
      "The larger group’s score",
    ],
    answer: 2,
    explanation:
      "Overall accuracy weights every example equally. The larger group therefore contributes more examples and can mask weaker performance elsewhere.",
  },
] as const;

export type LabId = (typeof labs)[number]["id"];
export type ModuleId = (typeof modules)[number]["id"];
export type Question = {
  prompt: string;
  choices: readonly string[];
  correct: readonly number[];
  feedback: readonly string[];
  kind?: "multiple" | "order";
};
export type Lesson = {
  id: string;
  module: ModuleId;
  title: string;
  minutes: number;
  objective: string;
  sections: [string, string][];
  example: string;
  activity: Question;
  check: Question;
  takeaway: string;
  source: keyof typeof sources;
  lab?: LabId;
};
export const question = (
  prompt: string,
  choices: readonly string[],
  correct: number | readonly number[],
  feedback: readonly string[],
  kind?: Question["kind"],
): Question => ({
  prompt,
  choices,
  correct: typeof correct === "number" ? [correct] : correct,
  feedback,
  kind,
});
