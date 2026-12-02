import { question as q } from "./catalog";

type Study = {
  flow: [string, string, string];
  investigation: string;
  transfer: ReturnType<typeof q>;
};
export const study: Record<string, Study> = {
  "what-is-ai": {
    flow: [
      "Observed inputs",
      "Rules or learned parameters",
      "Observable output",
    ],
    investigation:
      "Choose a familiar tool, such as a camera filter, navigation app, or calculator. Describe its input and output. Sketch two plausible ways to implement the same function, one with explicit rules and one that fits a model. Name a piece of documentation or evidence that would help you tell which implementation the tool uses.",
    transfer: q(
      "A library kiosk labels books with a lookup table. A second kiosk learns to suggest genres from descriptions and tagged books. Which observation separates their methods?",
      [
        "The second kiosk uses labeled examples to learn how to handle new descriptions",
        "Both kiosks display genre labels",
        "The first kiosk has a screen",
      ],
      0,
      [
        "Fitting from labeled examples distinguishes the method.",
        "Shared outputs do not reveal how they were computed.",
        "A screen can present results from either method.",
      ],
    ),
  },
  "learning-from-data": {
    flow: [
      "Training examples",
      "Choose settings on validation data",
      "Evaluate on held-out test data",
    ],
    investigation:
      "In the classifier, train with k = 1 and k = 9 on the original sample. Then load the noisy sample and repeat, keeping the held-out set fixed. Record the two changes in accuracy and trace one point near the boundary. Explain why a model that makes the decision region more jagged may help or hurt on new points.",
    transfer: q(
      "You develop an audio classifier using clips from five recordings. A colleague sliced each recording into 100 overlapping clips. What test would best evaluate a new recording?",
      [
        "Mix all clips before splitting",
        "Hold out entire recordings before making any model choices",
        "Test on a random selection of clips from the training recordings",
      ],
      1,
      [
        "Overlaps can place nearly identical audio in both sets.",
        "Entire recordings are the independent units for this question.",
        "Clips from the same recording can share background cues and overlapping audio.",
      ],
    ),
  },
  "language-models": {
    flow: [
      "Context tokens",
      "Candidate scores and softmax",
      "Sample and append",
    ],
    investigation:
      "In the experiment, set the temperature to 0.30 and draw 20 tokens. Record how many times the top candidate appears. Set it to 2.00 and draw 20 with the same seed. Compare both frequencies with the displayed distributions. Explain what the same seed controls and why results can still change.",
    transfer: q(
      "A generator gives a city name 92% next-token probability in a sentence about an election. What can you infer?",
      [
        "The city name is the verified location of the election",
        "The city name has high probability in this context under this model and these settings",
        "Ninety-two percent of sources name this city",
      ],
      1,
      [
        "The score is not an external verification result.",
        "It is a conditional probability assigned by the generator.",
        "The score does not count or compare sources.",
      ],
    ),
  },
  representations: {
    flow: ["Input and context", "Numerical vector", "Distance under a metric"],
    investigation:
      "Record the distance from violin to cello and from violin to flute. Then compare violin and guitar. Write one plausible learning objective that would group these words differently, such as instrument construction instead of sentence usage. Describe what extra dimension might help capture that difference.",
    transfer: q(
      "A document map places two articles about storms far apart. One describes electrical hazards and the other is a boat repair manual. What is a useful follow-up?",
      [
        "Treat the map as proof the subjects are unrelated",
        "Inspect the full vectors or original documents and ask what the map preserves",
        "Assume the map proves one document is false",
      ],
      1,
      [
        "A projection can distort relevant relationships.",
        "This tests the information the display may have lost.",
        "Distance does not evaluate factual truth.",
      ],
    ),
  },
  "useful-instructions": {
    flow: [
      "Purpose and context",
      "Constraints and examples",
      "Checkable output",
    ],
    investigation:
      "Draft an instruction for turning the bench notes into a three-slide outline. Give the audience, scope, a requirement to cite each measurement, and a rule for handling unknowns. Read it as if you had never seen the assignment. Circle any word that could allow two incompatible outputs and revise it.",
    transfer: q(
      "You want a source-limited outline about a museum object whose age is unknown. What should your instruction include?",
      [
        "Ask for a plausible year to fill the gap",
        "Ask for a confident tone and one citation at the end",
        "Require citations for claims and an explicit “age not stated” when sources omit it",
      ],
      2,
      [
        "Guessing makes the uncertainty invisible.",
        "Tone and an unspecified citation do not make claims traceable.",
        "A concrete missing-evidence rule makes the output inspectable.",
      ],
    ),
  },
  "learning-with-ai": {
    flow: ["Try on your own", "Use a focused hint", "Solve a fresh problem"],
    investigation:
      "Solve an equation from your notes. Write down the exact step that feels unclear and turn it into a single hints-only question. Then close the worked example. Solve 7x + 5 = 40 and check your answer by substitution before asking for feedback.",
    transfer: q(
      "You practiced with hints on 7x + 5 = 40. Try 2(x + 3) = 18 independently. Which explanation checks the result?",
      [
        "x = 6 because substituting gives 2(6 + 3) = 18",
        "x = 9 because dividing the right side by two is enough",
        "x = 15 because subtracting three comes before dividing the entire left side",
      ],
      0,
      [
        "Substitution verifies the solution.",
        "After division, x + 3 = 9, so another operation is needed.",
        "The 2 applies to the entire expression in parentheses.",
      ],
    ),
  },
  "research-verification": {
    flow: [
      "Isolate the claim",
      "Read the original passage",
      "Revise the scope",
    ],
    investigation:
      "Try the queries “bench shade”, “classroom”, and “electricity” in the evidence library. Compare the best-ranked passage for each. For one result, quote or paraphrase the exact line that addresses the requested outcome. Then write a claim that the same passage fails to support.",
    transfer: q(
      "A report claims the reading program raised all students’ test scores. Its source describes eight volunteers giving positive interviews. What revision matches the evidence?",
      [
        "The program improved school-wide test scores",
        "Eight volunteers reported positive experiences in interviews",
        "The interviews demonstrate the size of the causal effect",
      ],
      1,
      [
        "Scores and the full population were not measured.",
        "This keeps the original evidence type and sample scope.",
        "The interviews cannot estimate this causal effect.",
      ],
    ),
  },
  "building-workflows": {
    flow: [
      "Define task and rules",
      "Review a candidate draft",
      "Approve verified results",
    ],
    investigation:
      "Draw a workflow for a science poster. Put a human owner next to each decision. At the evidence gate, list two reasons a draft must return to an earlier stage and specify where it goes. Add a final review that checks citations, visual permissions, and the policy for assisted work.",
    transfer: q(
      "During poster review, a central image has unclear permission and a caption quotes an untraceable number. What should happen?",
      [
        "Publish and add an AI disclosure",
        "Return both items to sourcing, replace or verify them, then review the revised poster",
        "Only proofread the caption",
      ],
      1,
      [
        "Disclosure cannot fix a licensing or evidence gap.",
        "Returning to the right stage repairs both defects before publication.",
        "Proofreading cannot verify the number or image rights.",
      ],
    ),
  },
  "accuracy-uncertainty": {
    flow: ["Observed signal", "Competing explanations", "Bounded decision"],
    investigation:
      "Write two versions of a fictional result: a one-line headline and a fuller two-sentence report. Use one observed association and name one plausible confounder. Ask a partner to underline language that implies a cause. Revise those words and propose a study that would distinguish the competing explanations.",
    transfer: q(
      "An assistant says a later start time “definitely” raised scores after looking at one school’s before-and-after averages. What evidence would strengthen the conclusion?",
      [
        "A larger font for the comparison",
        "Comparable schools with unchanged start times and evaluation of other changes",
        "A higher self-reported confidence number",
      ],
      1,
      [
        "Presentation does not address alternative explanations.",
        "A comparison and checks for confounders make the inference more credible.",
        "Confidence alone supplies no causal evidence.",
      ],
    ),
  },
  "bias-fairness": {
    flow: [
      "Sample groups and labels",
      "Measure errors by subgroup",
      "Review consequences",
    ],
    investigation:
      "Save a baseline with 10% group B in the training set, then run with 50% while leaving noise fixed. Compare overall accuracy with group B recall. Repeat after adding noise. Describe which change affected errors and what a responsible team should investigate next, given these are synthetic groups.",
    transfer: q(
      "A model flags 24 of 30 eligible A students and 9 of 30 eligible B students. Which comparison matters if missed referrals are the main concern?",
      [
        "Recall is 80% for A and 30% for B",
        "Precision is 80% for A and 30% for B",
        "Both groups have equal recall because they contain 30 eligible students",
      ],
      0,
      [
        "Recall divides detected positives by actual positives.",
        "Precision needs the total number flagged in each group.",
        "Equal denominators do not imply equal numerators.",
      ],
    ),
  },
  "privacy-safety": {
    flow: [
      "Define the purpose",
      "Remove identifying details",
      "Inspect output and requested actions",
    ],
    investigation:
      "Create a fictional prompt describing a group project with three unnecessary personal details and two useful task constraints. Make a second version that keeps only the constraints. Hand it to a partner and ask whether they can still answer the question. Notice whether combining small remaining details could identify a person.",
    transfer: q(
      "You need feedback about presenting a survey. The spreadsheet includes respondents’ names and individual medical details. What input supports the task with less exposure?",
      [
        "The full spreadsheet with a request to keep it private",
        "Invented rows with the same column types and a question about chart design",
        "A screenshot with names blurred but rare medical details visible",
      ],
      1,
      [
        "A privacy request does not establish the tool’s handling policy.",
        "Synthetic rows preserve the design question without exposing personal records.",
        "Rare combinations can identify people even after names are removed.",
      ],
    ),
  },
  "academic-integrity": {
    flow: [
      "Check assignment policy",
      "Preserve independently assessed work",
      "Disclose permitted assistance",
    ],
    investigation:
      "Take a fictional assignment that permits feedback on structure but requires original analysis. Write a short policy-aware workflow from the first outline to the final review. Draft a one-sentence disclosure stating which permitted feedback was used and how you decided what to change.",
    transfer: q(
      "A competition permits help finding sources while requiring the team to conduct the analysis. A tool proposes an entire evidence-based conclusion. What is an appropriate response?",
      [
        "Use the conclusion and mention the tool",
        "Verify the proposed sources and develop a team-authored conclusion from the evidence",
        "Paraphrase the generated conclusion without evaluating its sources",
      ],
      1,
      [
        "A disclosure does not permit substituted analysis.",
        "Independent source evaluation and reasoning preserve the required student work.",
        "Paraphrasing still substitutes the tool’s synthesis.",
      ],
    ),
  },
};
