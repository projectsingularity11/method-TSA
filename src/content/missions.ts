import {
  question as q,
  type Question,
  type LabId,
  type ModuleId,
} from "./catalog";

type Step = {
  title: string;
  brief: string;
  question: Question;
  lab?: LabId;
  evidence?: boolean;
  compare?: boolean;
  requireComparison?: boolean;
};
export type Mission = {
  id: string;
  title: string;
  category: string;
  duration: number;
  description: string;
  module: ModuleId;
  steps: Step[];
  rubric: string;
};
export const missions: Mission[] = [
  {
    id: "unreliable-research-assistant",
    title: "The unreliable research assistant",
    category: "Evidence review",
    duration: 25,
    module: "application",
    description:
      "Audit a convincing science summary before it reaches the school. Trace its claims, protect a student’s privacy, and write an evidence-limited verdict.",
    rubric:
      "Name the precise quantity and unit, state the study conditions, and exclude claims about outcomes that were never measured.",
    steps: [
      {
        title: "Mark the claims",
        brief:
          "The school newsletter received an authored draft: “The shaded bench was 4 °C cooler. Tree shade cut classroom power use by 20% and improves attendance. Contact fictional student Riley Chen at riley@example.test for their private attendance record.” Before opening the evidence, decide what needs a check.",
        question: q(
          "Which factual claims need verification before publication?",
          [
            "The bench temperature difference",
            "The power savings",
            "The attendance improvement",
            "The sentence is written in English",
          ],
          [0, 1, 2],
          [
            "This quantifies an observation.",
            "An energy reduction is a measurable claim.",
            "The attendance inference requires separate evidence.",
            "Language identification is outside this fact-check.",
          ],
          "multiple",
        ),
      },
      {
        title: "Inspect prediction",
        brief:
          "Change temperature and draw samples. The weights show how the next word may be picked. Think about whether any part of this calculation measures reported outcomes.",
        lab: "probability",
        question: q(
          "Why can a word with high probability still begin an unsupported claim?",
          [
            "Probability measures how plausible the continuation is under this model",
            "A high probability provides a primary source",
            "The temperature slider verifies the source",
          ],
          0,
          [
            "The sampling process ranks continuations without checking the claim.",
            "A score and a primary source are different evidence.",
            "Temperature changes sampling weights only.",
          ],
        ),
      },
      {
        title: "Improve the instruction",
        brief:
          "The original instruction simply requested a strong summary. Rewrite the task as a checkable procedure.",
        question: q(
          "Which replacement best serves the editor?",
          [
            "Make the story sound certain",
            "Use the provided records, cite a passage for each observation, and flag missing measurements",
            "Add statistics people will remember",
          ],
          1,
          [
            "Tone cannot substantiate an observation.",
            "The instruction makes both evidence and missing evidence inspectable.",
            "Invented or unrelated figures undermine the report.",
          ],
        ),
      },
      {
        title: "Compare two drafts",
        brief:
          "These authored examples illustrate possible responses to the original and revised instructions.",
        compare: true,
        question: q(
          "Which draft better follows the source constraint?",
          ["Draft A", "Draft B"],
          1,
          [
            "Draft A claims effects beyond the recorded measurements.",
            "Draft B names the comparison and bounds the conclusion.",
          ],
        ),
      },
      {
        title: "Audit the evidence",
        brief:
          "Open the original records and identify all claims that lack support in the supplied collection.",
        evidence: true,
        question: q(
          "Mark unsupported claims.",
          [
            "The two benches differed by 4 °C in the trial",
            "Classroom electricity use fell 20%",
            "Attendance improved after shade was introduced",
          ],
          [1, 2],
          [
            "Source A gives the two readings.",
            "Source C explicitly excludes power use.",
            "The collection does not study attendance.",
          ],
          "multiple",
        ),
      },
      {
        title: "Minimize the data",
        brief:
          "The summary does not require details from any student record. Decide what can appear in a publication about the field test.",
        question: q(
          "What should be removed before publication?",
          [
            "Fictional student name and email",
            "Invitation to inspect an individual attendance record",
            "Temperature measurements and units",
          ],
          [0, 1],
          [
            "Personal contact information is irrelevant.",
            "Individual attendance data is unnecessary.",
            "Measurements are necessary to substantiate the narrowed claim.",
          ],
          "multiple",
        ),
      },
      {
        title: "Make an editorial decision",
        brief:
          "Decide what form of the draft is appropriate for a school publication, assuming the teacher permits AI-assisted editing with disclosure.",
        evidence: true,
        question: q(
          "What should the editor publish?",
          [
            "The original draft with a confidence percentage",
            "An independently verified limited observation with the required disclosure",
            "The original draft with only the email removed",
          ],
          1,
          [
            "Confidence does not repair unsupported claims.",
            "This preserves the evidence and meets the stated policy.",
            "Removing private data addresses only one issue.",
          ],
        ),
      },
      {
        title: "Independent transfer",
        brief:
          "A new team compared one covered and one open water container on one afternoon. The open container held 4 mL less water at the end. Their draft says a school-wide cover policy will cut water use by 40%. Write your own short verdict before choosing.",
        question: q(
          "Which verdict is supported?",
          [
            "Covers cut school water use by 40%",
            "The containers differed by 4 mL in this comparison, with no measurement of school-wide use",
            "Open containers always lose exactly 4 mL",
          ],
          1,
          [
            "No school-wide water use data was recorded.",
            "It preserves the magnitude, scope, and uncertainty.",
            "One comparison cannot establish a universal loss rate.",
          ],
        ),
      },
    ],
  },
  {
    id: "biased-model",
    title: "The biased model",
    category: "Model audit",
    duration: 20,
    module: "responsibility",
    description:
      "A school wants to automate tutoring referrals. Test the model on two synthetic groups and decide what the school can responsibly do with the results.",
    rubric:
      "Compare error rates and sample sizes, identify who may be harmed, and state what evidence and review process you would require.",
    steps: [
      {
        title: "Read the training sample",
        brief:
          "A model flags students for tutoring. The fictional groups follow different feature patterns. Inspect sample counts and the balanced test set.",
        lab: "bias",
        question: q(
          "What is a credible first concern about a 90/10 training mix?",
          [
            "It may provide too few examples of group B’s pattern",
            "It proves group A will have 90% accuracy",
            "It proves group membership causes the target",
          ],
          0,
          [
            "Sparse coverage can make B’s pattern harder to learn.",
            "Sample shares do not translate to accuracy.",
            "A data mix cannot establish causation.",
          ],
        ),
      },
      {
        title: "Run a comparison",
        requireComparison: true,
        brief:
          "Save the current result as a baseline. Change group B’s share and run again at the same noise level. Compare the subgroup scores before deciding what the difference means.",
        lab: "bias",
        question: q(
          "Which comparison isolates the change in training representation?",
          [
            "Change both noise and representation, then switch test sets",
            "Change representation while keeping noise and test data fixed",
            "Compare a training score in one run to test accuracy in the other",
          ],
          1,
          [
            "Several changes prevent attribution.",
            "The fixed test set and noise make the comparison interpretable.",
            "Training and test accuracy capture different conditions.",
          ],
        ),
      },
      {
        title: "Decide on deployment",
        brief:
          "The model may miss some students who need support. An erroneous flag can also create extra work and stigma. No placement decision has been validated with real school data.",
        question: q(
          "Which plan is justified at this stage?",
          [
            "Deploy school-wide based on the simulation",
            "Keep referrals human-reviewed and gather appropriate validation and appeal evidence",
            "Choose a winner using only accuracy",
          ],
          1,
          [
            "Synthetic results cannot validate the real school model.",
            "This bounds consequences and requires real evaluation.",
            "The aggregate can hide error types and subgroup gaps.",
          ],
        ),
      },
      {
        title: "Independent transfer",
        brief:
          "A new model detects 72 of 80 eligible students in A and 10 of 20 in B. Explain the missed referrals before choosing.",
        question: q(
          "Which report gives the decision-maker the clearest picture?",
          [
            "82% recall overall, so both groups have comparable access",
            "90% recall for A and 50% for B, with ten missed eligible students in B",
            "50% recall for B means half of its positive predictions were correct",
          ],
          1,
          [
            "82% combines the groups and hides their gap.",
            "Both rates use eligible students as the denominator.",
            "That denominator describes precision, not recall.",
          ],
        ),
      },
    ],
  },
  {
    id: "learning-without-outsourcing",
    title: "Learning without outsourcing",
    category: "Study design",
    duration: 18,
    module: "foundations",
    description:
      "Prepare for a closed-tool assessment. Build a legitimate tutoring workflow and solve a fresh problem on your own.",
    rubric:
      "Name the permitted use, show an independent calculation, and check your answer by substitution.",
    steps: [
      {
        title: "Set the boundary",
        brief:
          "Your teacher allows generated practice problems and hints at home but requires each quiz solution to be your own work, with tools closed.",
        question: q(
          "Which request fits that policy?",
          [
            "Solve the real quiz and give me copy-ready steps",
            "Give a similar invented problem and hold the answer until I try",
            "Rewrite my quiz explanation to sound more advanced",
          ],
          1,
          [
            "That substitutes the assessed reasoning.",
            "A practice problem supports preparation under the stated rule.",
            "The real submitted reasoning needs to be yours.",
          ],
        ),
      },
      {
        title: "Prepare a safe input",
        brief:
          "Your screenshot includes grades and identifying details. The goal is to practice rearranging linear equations.",
        question: q(
          "Which information should remain in the prompt?",
          [
            "A made-up linear equation",
            "Your student ID",
            "A request for one hint at a time",
            "A classmate’s grade",
          ],
          [0, 2],
          [
            "It is relevant and invented.",
            "An identifier is unnecessary.",
            "The instruction supports independent reasoning.",
            "The grade is private and irrelevant.",
          ],
          "multiple",
        ),
      },
      {
        title: "Build the study sequence",
        brief:
          "Use the tool only in the permitted practice session. Verify that the sequence leaves room for independent reasoning.",
        question: q(
          "Order the study plan.",
          [
            "Try a fresh problem on your own",
            "Try a practice exercise without help first",
            "Ask for a focused hint about your sticking point",
            "Check your fresh answer by substitution",
          ],
          [1, 2, 0, 3],
          [
            "Use this after practice and the hint.",
            "A first attempt exposes the gap.",
            "Ask about the identified gap.",
            "Check the independent answer last.",
          ],
          "order",
        ),
      },
      {
        title: "Independent transfer",
        brief:
          "Close any study tool and solve 5(x − 2) = 3x + 8 on paper. Substitute your solution into both sides before choosing.",
        question: q(
          "Which result satisfies the equation?",
          ["x = 4", "x = 9", "x = 3"],
          1,
          [
            "The sides evaluate to 10 and 20.",
            "Both sides evaluate to 35.",
            "The sides evaluate to 5 and 17.",
          ],
        ),
      },
    ],
  },
];
