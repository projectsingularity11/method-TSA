import { question as q, type Question } from "./catalog";

export const reinforcement: Record<string, Question> = {
  "what-is-ai": q(
    "Which system is following a fixed rule?",
    [
      "A timer sounds after 60 seconds",
      "An image classifier trained on labeled examples",
      "A tool writes a story from a prompt",
    ],
    0,
    [
      "The rule is written explicitly and needs no training.",
      "The classifier learns from examples.",
      "Generating a story uses a learned model in this example.",
    ],
  ),
  "learning-from-data": q(
    "A model gets 99% on training examples and 58% on new examples from the same source. What should you investigate?",
    [
      "Whether it overfit its training examples",
      "Whether the test examples should be used for training and testing at once",
      "Whether training accuracy makes the test unnecessary",
    ],
    0,
    [
      "The gap suggests it learned training details that do not generalize.",
      "Mixing the splits would hide the gap.",
      "Held-out results are the better check of generalization.",
    ],
  ),
  "language-models": q(
    "What is the difference between probability and a sampled token?",
    [
      "Probability describes the chances and the sample is one outcome",
      "The biggest probability always determines every sample",
      "A probability is proof that the generated claim is true",
    ],
    0,
    [
      "Different outcomes can be drawn from the same distribution.",
      "Lower-weight tokens can still appear in a sample.",
      "Prediction confidence does not verify claims.",
    ],
  ),
  representations: q(
    "Two items end up close in a two-dimensional map. What does that establish?",
    [
      "They mean exactly the same thing",
      "They are close under this representation and projection",
      "The original high-dimensional vectors must be identical",
    ],
    1,
    [
      "Closeness does not guarantee identical meanings.",
      "This is a statement about the displayed representation.",
      "Projection may discard differences.",
    ],
  ),
  "useful-instructions": q(
    "Which request gives a model a checkable task?",
    [
      "Explain the reading.",
      "Summarize the argument in three bullets and quote evidence from the supplied text.",
      "Be useful and concise.",
    ],
    1,
    [
      "It leaves the audience, format, and evidence unclear.",
      "The scope, output, and evidence requirement are explicit.",
      "It asks for a style without stating the task or output.",
    ],
  ),
  "learning-with-ai": q(
    "After getting an explanation for a tricky problem, what best checks whether you learned the method?",
    [
      "Read the explanation again until it seems familiar",
      "Ask the assistant to solve a second problem for you",
      "Solve a fresh problem independently and explain each step",
    ],
    2,
    [
      "Recognition can feel like understanding without testing it.",
      "This mainly tests the assistant.",
      "Independent transfer exposes gaps in understanding.",
    ],
  ),
  "research-verification": q(
    "An assistant gives you a citation that looks convincing. What comes next?",
    [
      "Open the original source and see whether it supports the specific claim",
      "Use it because the title sounds credible",
      "Ask for the same citation again",
    ],
    0,
    [
      "A real source must support the exact claim, not merely the topic.",
      "Titles are not evidence.",
      "Repetition cannot verify a citation.",
    ],
  ),
  "building-workflows": q(
    "Where should human review happen in a workflow that drafts a public chart?",
    [
      "After publishing only",
      "Before publishing, using the underlying data and labels",
      "Only if the AI reports uncertainty",
    ],
    1,
    [
      "Incorrect information would already be public.",
      "Checking inputs and labels catches plausible errors before release.",
      "Confident output can still be wrong.",
    ],
  ),
  "accuracy-uncertainty": q(
    "Two factors rise together in a survey. What can you conclude from that fact alone?",
    [
      "One must cause the other",
      "Neither can affect the other",
      "They are associated in the sample",
    ],
    2,
    [
      "A third variable or reverse causation can explain the pattern.",
      "The survey does not rule out a causal effect.",
      "Association is the supported claim.",
    ],
  ),
  "bias-fairness": q(
    "A classifier has 90% overall recall but 55% recall for one group. Why report both?",
    [
      "The aggregate can hide which group experiences more missed cases",
      "The subgroup estimate makes overall recall meaningless",
      "Both numbers measure false positive rate",
    ],
    0,
    [
      "Aggregate performance can mask a concentrated failure.",
      "Each number answers a different question.",
      "Recall is based on actual positives, not false positives.",
    ],
  ),
  "privacy-safety": q(
    "Which information should you keep when asking for help finding a general study plan?",
    [
      "A classmate’s disability records",
      "The course topics and number of weeks until the test",
      "Student names and identification numbers",
    ],
    1,
    [
      "Sensitive personal records are unnecessary.",
      "These details are relevant and do not identify a student.",
      "Identifiers are unnecessary for a generic plan.",
    ],
  ),
  "academic-integrity": q(
    "Your instructor allows feedback but requires independent writing. Which plan fits?",
    [
      "Have a model write the paper and submit it",
      "Ask a model to invent citations",
      "Write a draft yourself and use allowed feedback to revise it",
    ],
    2,
    [
      "Generated authorship violates the stated rule.",
      "Invented sources cannot support an argument.",
      "You retain authorship and stay within the allowed use.",
    ],
  ),
};
