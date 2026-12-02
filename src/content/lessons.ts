import { question as q, type Lesson } from "./catalog";

export const lessons: Lesson[] = [
  {
    id: "what-is-ai",
    module: "foundations",
    title: "What is artificial intelligence?",
    minutes: 12,
    source: "google",
    objective:
      "Distinguish fixed rules, learned predictions, and generated outputs by looking at how a system produces its result.",
    sections: [
      [
        "Start with the task",
        "A fixed-rule program follows instructions written explicitly by a developer. A timer that rings after thirty seconds can be written with one comparison. A spam filter can also use explicit rules, but a learned filter estimates which patterns predict spam from examples. The visible task alone does not reveal the method. Ask what determines the output and what evidence would distinguish the two implementations.",
      ],
      [
        "Learning creates a reusable procedure",
        "Machine learning uses data to adjust a model. In a supervised task, a model sees examples paired with target labels. After training, the model makes predictions for new inputs without a person writing a rule for every possible case. A narrow system can excel at one task while failing outside it. A strong chess engine does not thereby know how to interpret a school rubric.",
      ],
      [
        "Generation is a kind of output",
        "Generative systems produce new text, images, or other samples. A classifier usually chooses from a predefined set of labels. A writing app may combine traditional rules, classification, and generation in one interface. A plausible output can come from learned statistical patterns without implying that the system has intentions or checked a fact.",
      ],
    ],
    example:
      "In a weather dashboard, a unit converter follows a fixed formula. A model that estimates rain from past observations makes a prediction. A tool that drafts a forecast bulletin generates text. All three can appear on the same screen.",
    activity: q(
      "Classify the tool that creates a new practice passage from a topic.",
      ["Fixed conversion", "Generative system", "Sensor reading"],
      1,
      [
        "A conversion applies a specified formula.",
        "It produces a new text sample.",
        "A sensor measures a signal rather than composing text.",
      ],
    ),
    check: q(
      "Which observations provide evidence that a tool uses a learned model?",
      [
        "Its interface has an AI badge",
        "Its parameters were fit using examples",
        "It predicts for unseen examples using those learned parameters",
        "It runs quickly",
      ],
      [1, 2],
      [
        "A label cannot reveal the implementation.",
        "Fitting parameters from data supports the learning claim.",
        "Prediction with fitted parameters distinguishes this from memorizing a lookup.",
        "Both rule-based and learned tools can be fast.",
      ],
      "multiple",
    ),
    takeaway:
      "Describe a system by its task, source of rules or patterns, and output. Treat those as separate questions.",
  },
  {
    id: "learning-from-data",
    module: "foundations",
    title: "Learning from data",
    minutes: 16,
    source: "google",
    lab: "classification",
    objective:
      "Separate features from labels, and use unseen examples to distinguish learning from overfitting.",
    sections: [
      [
        "Describe each example",
        "A feature is an input measurement. A label is the desired answer during supervised learning. For a recycling sorter, weight and reflectivity could be features while material type is the label. Measurements can be incomplete, noisy, or inappropriate. Decide how features are gathered at prediction time before relying on them in training.",
      ],
      [
        "Learn and test on different examples",
        "Training examples inform the model. Validation examples can guide choices such as the number of neighbors. Keep a final test set separate until those choices are settled. Repeatedly tuning against test results makes the test part of development, which weakens its value as independent evidence. Split related examples together when leakage is likely, such as several near-identical images of one object.",
      ],
      [
        "Generalization is the goal",
        "An overly flexible model can follow accidental bumps in training examples. High training accuracy combined with weak test accuracy can suggest overfitting, but a shifted test population is another possible explanation. For k-nearest neighbors, a small k can follow local details and noise, while a large k can smooth real structure away. A useful model is evaluated where it will actually be used.",
      ],
    ],
    example:
      "A bird classifier trains on bright garden photos and performs well on similar images. Night photos from the same device have a different distribution. Test separately on night images before claiming it generalizes.",
    activity: q(
      "You photograph each object five times. Which split better tests recognition of new objects?",
      [
        "Randomly put photos of each object in both sets",
        "Put all photos of each object in one split",
        "Use the same photos for training and testing",
      ],
      1,
      [
        "Near-duplicates can leak object-specific cues.",
        "Grouped splitting tests distinct objects.",
        "Reusing examples cannot independently estimate generalization.",
      ],
    ),
    check: q(
      "Training accuracy is 99% and untouched test accuracy is 66%. What conclusion is supported?",
      [
        "The model is guaranteed to be unfair",
        "The training score alone overstates observed test performance",
        "The model will score exactly 66% on every future dataset",
      ],
      1,
      [
        "You need subgroup and context evidence for a fairness conclusion.",
        "The test result is independent evidence of a performance gap.",
        "Performance changes when the evaluation distribution changes.",
      ],
    ),
    takeaway:
      "Record the source and split of your examples before interpreting any accuracy number.",
  },
  {
    id: "language-models",
    module: "foundations",
    title: "How language models generate text",
    minutes: 17,
    source: "transformer",
    lab: "probability",
    objective:
      "Trace how context, candidate logits, softmax, and sampling produce a next-token choice.",
    sections: [
      [
        "Text enters as tokens",
        "A tokenizer maps text to units from a vocabulary. A unit may be a word, fragment, punctuation, or whitespace-dependent piece. The model processes numerical identifiers and learned representations. The context available to the prediction depends on which tokens fit into the model’s input window and how the application constructs that input.",
      ],
      [
        "Scores become probabilities",
        "A language model produces a score called a logit for each candidate next token. Softmax turns the scores into a probability distribution by exponentiating and normalizing. Subtracting the largest score first improves numerical stability without changing the distribution. Dividing logits by a positive temperature before softmax changes how strongly the largest scores dominate.",
      ],
      [
        "Sample, append, repeat",
        "Sampling picks one candidate according to the distribution. That candidate becomes part of the context for the next prediction. Repeated runs can differ because early samples change later contexts. Lower temperature concentrates probability, but even a highly likely token is only likely as a continuation. Its probability is separate from whether the resulting claim is true.",
      ],
    ],
    example:
      "If notebook gets 60%, laptop 25%, and textbook 15%, laptop can appear even when notebook leads. Ten draws do not have to match 6, 2.5, and 1.5 observations. Long-run frequencies tend toward the distribution under repeated independent sampling.",
    activity: q(
      "Predict the effect of lowering temperature on unequal logits.",
      [
        "It usually concentrates probability on the top choices",
        "It verifies the candidate facts",
        "It removes context",
      ],
      0,
      [
        "Score differences grow when divided by a lower positive temperature.",
        "The transformation uses numerical scores, with no external evidence check.",
        "Context is an input and stays the same for this demonstration.",
      ],
    ),
    check: q(
      "Order the steps of a single prediction and sampling cycle.",
      [
        "Sample one candidate",
        "Use context to compute candidate logits",
        "Append the result to context",
        "Normalize scores into probabilities",
      ],
      [1, 3, 0, 2],
      [
        "Sampling needs a distribution first.",
        "The model scores candidates from context.",
        "Append after a candidate is chosen.",
        "Normalization follows scoring and precedes sampling.",
      ],
      "order",
    ),
    takeaway:
      "A fluent answer is a sequence of plausible continuations. Verify important claims independently.",
  },
  {
    id: "representations",
    module: "foundations",
    title: "Representations and limitations",
    minutes: 14,
    source: "google",
    lab: "representations",
    objective:
      "Interpret distances in a representation while recognizing what a simplified projection cannot show.",
    sections: [
      [
        "Representations encode selected information",
        "Models turn inputs into numerical representations so they can perform calculations. An embedding is a vector, an ordered list of numbers. In a useful learned space, items with related roles or meanings can land near one another. What counts as related depends on the training objective, the data, and the distance measure.",
      ],
      [
        "Context changes the job",
        "The word bank may refer to a river edge or a financial institution. A static word vector assigns one representation to the word, while a contextual representation can change with surrounding words. Similarity can also reflect associations or stereotypes present in data. A near neighbor gives a clue about the encoding and does not certify that two statements are interchangeable.",
      ],
      [
        "A projection leaves information out",
        "A chart puts points on two axes because humans can read two dimensions easily. Real embedding spaces can have far more dimensions. A projection can preserve some local relationships while distorting others. Compare displayed and original distances when both are available, and inspect examples of where the projection disagrees with your expectations.",
      ],
    ],
    example:
      "In a hand-authored map, violin and cello are close because both are string instruments. Check whether that same map distinguishes acoustic and electric sound. One representation can be helpful for one question and weak for another.",
    activity: q(
      "Which context best disambiguates the word bark toward sound?",
      [
        "The bark came from a dog behind the fence",
        "Bark covered the trunk",
        "She wrote the word bark",
      ],
      0,
      [
        "Dog and the source of the sound suggest the sound sense.",
        "A trunk suggests the outer layer of a tree.",
        "Quoting the word offers little context.",
      ],
    ),
    check: q(
      "Two news headlines have close vectors. Which statement is defensible?",
      [
        "Their claims are verified",
        "They are similar under the chosen representation and metric",
        "The model has read the articles",
      ],
      1,
      [
        "Similarity does not provide evidence for truth.",
        "Closeness is a statement about these vectors and this metric.",
        "Input details determine what the model actually processed.",
      ],
    ),
    takeaway:
      "Ask what a representation preserves before using distance as evidence.",
  },
  {
    id: "useful-instructions",
    module: "application",
    title: "Giving AI useful instructions",
    minutes: 15,
    source: "unesco",
    objective:
      "Write an instruction with a purpose, useful context, constraints, and a checkable deliverable.",
    sections: [
      [
        "Make the goal observable",
        "“Help with science” leaves audience, task, and desired result unspecified. “Give me two hints about why the unshaded bench was warmer, using only the attached field notes” defines something you can inspect. Identify what the system should do, what you will do, and what the output should contain.",
      ],
      [
        "Choose constraints with a purpose",
        "Useful constraints prevent predictable failure. For research, supply the sources the tool may use, ask it to distinguish observations from inferences, and specify how it should flag missing evidence. An example can illustrate output structure. Avoid copying unrelated private details into the prompt merely because they were in the source file.",
      ],
      [
        "Test one change at a time",
        "Compare an initial result with a revised instruction on the same material. Record which change affects the output. If adding examples also changes the source list, you cannot tell which change mattered. Generated results can vary even for identical instructions, so compare a small set of relevant cases before declaring a prompt reliable.",
      ],
    ],
    example:
      "Authored output for “summarize the notes”: “Shade lowered school temperatures.” Authored output for “cite measurements and name one limit”: “The shaded bench measured 27 °C versus 31 °C in sun in one trial. Classroom temperatures were not measured.” The second is easier to verify against the notes.",
    activity: q(
      "Which instruction best tests whether an output respects its sources?",
      [
        "Sound confident about the findings",
        "Use only passages A–C and mark each unsupported claim",
        "Write a longer summary",
      ],
      1,
      [
        "Confidence is a style request.",
        "Each claim has a checkable evidence requirement.",
        "Length does not specify how to handle missing evidence.",
      ],
    ),
    check: q(
      "A tool keeps inventing details from a short article. Which revisions directly target that failure?",
      [
        "Add paragraph identifiers the answer can cite",
        "Ask it to state when the article lacks evidence",
        "Ask for a friendly tone",
        "Ask for ten extra examples from memory",
      ],
      [0, 1],
      [
        "Specific identifiers make evidence easier to inspect.",
        "A missing-evidence instruction gives the tool an alternative to guessing.",
        "Tone does not constrain facts.",
        "Examples from memory can introduce new unsupported details.",
      ],
      "multiple",
    ),
    takeaway:
      "Write a prompt so that you can tell whether the response followed it.",
  },
  {
    id: "learning-with-ai",
    module: "application",
    title: "Learning with AI",
    minutes: 14,
    source: "unesco",
    objective:
      "Use hints and explanations as study supports, then demonstrate understanding on a fresh problem.",
    sections: [
      [
        "Begin with retrieval",
        "Try the task and write down what you know before asking for help. The attempt exposes the point of confusion. A tool can ask a targeted question such as “What would keep both sides of the equation equal?” Give it your reasoning in general terms and omit personal details.",
      ],
      [
        "Ask for graduated help",
        "A hint directs attention while leaving work to do. A worked example can model a process after a sincere attempt. Ask for a worked example with different numbers, then return to the original task. If the tool makes an arithmetic mistake, substitution or a trusted reference can expose it.",
      ],
      [
        "Check transfer independently",
        "Familiarity is not the same as being able to solve a new problem. Close the tool, try a new question that uses the same idea, and explain your reasoning. Compare with a verified solution afterward. If you fall back on copying steps, identify which concept you need to revisit.",
      ],
    ],
    example:
      "For 3x + 2 = 14, a useful hint is “Which operation reverses adding 2?” Subtracting 2 gives 3x = 12. Dividing by 3 gives x = 4. Substitution confirms 3(4) + 2 = 14.",
    activity: q(
      "You can copy a worked solution but cannot explain why its first move is valid. What should you request?",
      [
        "A hint about preserving equality",
        "The answer to every assignment question",
        "A polished version of the same steps",
      ],
      0,
      [
        "It directs attention to the gap in understanding.",
        "Answers can hide that gap.",
        "Polish changes the presentation, with no new reasoning.",
      ],
    ),
    check: q(
      "Without using the example’s answer, solve 4x − 3 = 21.",
      ["x = 4", "x = 6", "x = 24"],
      1,
      [
        "Substitution gives 13. Restore the subtracted 3 before dividing.",
        "Adding 3 yields 4x = 24, and dividing by 4 gives 6.",
        "24 is the value of 4x. One operation remains.",
      ],
    ),
    takeaway:
      "Use AI for hints and alternate explanations, then produce evidence of your learning on your own.",
  },
  {
    id: "research-verification",
    module: "application",
    title: "Research and verification",
    minutes: 18,
    source: "unesco",
    lab: "grounding",
    objective:
      "Check claims against traceable passages and revise statements to match the strength of the evidence.",
    sections: [
      [
        "Extract the claims",
        "Underline statements that could be true or false. Break a compound claim into parts: “Tree shade cools a bench by 4 °C and lowers classroom power use” needs two pieces of evidence. Identify the subject, scale, time, quantity, and causal language. Each can change the meaning significantly.",
      ],
      [
        "Trace each claim to evidence",
        "Open the citation, confirm it exists, and inspect the relevant passage. Consider who produced it, how they measured the result, and whether it addresses the same population and outcome as the claim. A primary report can contain limitations, and a secondary explanation can be accurate. Evaluate both by what the source contributes.",
      ],
      [
        "Revise with a defensible scope",
        "Grounding means asking the system to work from supplied evidence. It makes checks more practical, but a response can still misread a source. If the evidence covers benches only, write benches only. Record what remains unknown and seek another reliable source when the missing claim matters.",
      ],
    ],
    example:
      "The fictional Harbor School note compares two bench surfaces on one afternoon. It supports a 4 °C difference at those benches that day. It does not measure air temperature, repeatability, or school energy savings.",
    activity: q(
      "Which passage would be strongest for checking a claim about electricity use?",
      [
        "A bench temperature table",
        "A matched electricity log for comparable days",
        "A paragraph describing tree species",
      ],
      1,
      [
        "A surface reading measures temperature, not power use.",
        "A matched log directly measures the relevant outcome, though confounding still matters.",
        "Species may matter to shade but does not measure electricity.",
      ],
    ),
    check: q(
      "Order a defensible verification workflow.",
      [
        "Rewrite the claim to match the evidence",
        "Split the response into checkable claims",
        "Open and inspect the relevant cited passages",
      ],
      [1, 2, 0],
      [
        "Revise after you know what the sources support.",
        "First isolate each factual statement.",
        "Read sources once you know which claims you are evaluating.",
      ],
      "order",
    ),
    takeaway:
      "A source can be relevant to a topic and still fail to support a specific claim.",
  },
  {
    id: "building-workflows",
    module: "application",
    title: "Building useful workflows",
    minutes: 15,
    source: "unesco",
    objective:
      "Design a workflow with explicit human decisions, verification gates, and a record of revisions.",
    sections: [
      [
        "Break work into inspectable pieces",
        "For a group presentation, identify the question and audience, collect evidence, draft an outline, create media, and rehearse. A tool can brainstorm structures or suggest revisions. A human should decide the thesis and independently check every factual statement. Moving a claim into a slide does not make it safer to repeat.",
      ],
      [
        "Set quality gates early",
        "Decide what must be true before moving forward. For example, each claim in a draft outline needs a source and a stated scope. If a reference cannot be found, pause that claim and either replace it or gather evidence. Make authority explicit: the team approves the content, while the tool offers candidate changes.",
      ],
      [
        "Keep a revision record",
        "Save a brief record of the prompt purpose, output accepted or rejected, source checks, and disclosures required by the assignment. This helps the group reproduce decisions and answer questions during a presentation. Record actions as they happen and use fictional or minimized inputs when the source is sensitive.",
      ],
    ],
    example:
      "A history team asks for slide organization after building an evidence table. When a suggested slide adds a quotation with no source, the team removes it before peer review and logs why.",
    activity: q(
      "Order these workflow stages for a sourced presentation.",
      [
        "Check claims against original materials",
        "Define audience and assignment rules",
        "Share the reviewed presentation",
        "Draft an outline using collected evidence",
      ],
      [1, 3, 0, 2],
      [
        "This protects publication after drafting.",
        "Rules and audience shape the entire workflow.",
        "Publish after the evidence check.",
        "The draft follows the initial constraints.",
      ],
      "order",
    ),
    check: q(
      "When should the team stop and revisit its inputs?",
      [
        "A draft genuinely depends on an untraceable quotation",
        "An outline has an ordinary heading",
        "The task has been split into stages",
      ],
      0,
      [
        "An unsupported central quote can change the whole argument.",
        "A routine heading is not an evidence defect.",
        "Stages make intermediate checks easier.",
      ],
    ),
    takeaway:
      "Design the checkpoints first so weak results can be corrected before they spread.",
  },
  {
    id: "accuracy-uncertainty",
    module: "responsibility",
    title: "Accuracy and uncertainty",
    minutes: 15,
    source: "nist",
    objective:
      "Identify unsupported inferences and phrase uncertainty in a way that informs decisions.",
    sections: [
      [
        "Separate confidence from correctness",
        "A fluent assistant can give a wrong answer in a confident voice. A number written as “95% certain” is not evidence by itself. Calibration requires checking whether predictions assigned a particular confidence are correct about that often across many comparable cases. Even calibrated estimates can become unreliable when the input distribution changes.",
      ],
      [
        "Check what an observation permits",
        "Correlation describes association. It does not alone show that changing one variable will cause the other to change. For example, students who do more practice may score higher because they also have more time, prior knowledge, or access to tutoring. A causal claim needs a stronger design or a clear account of plausible confounding factors.",
      ],
      [
        "Make uncertainty useful",
        "State what you know, what you do not know, and what evidence would reduce uncertainty. “Two benches differed by 4 °C in one trial. Repeat with matched benches before recommending a school-wide installation” communicates both the observation and its limit. When stakes are higher, require stronger verification before acting.",
      ],
    ],
    example:
      "A fictional summary says “I am 97% sure school power use dropped.” The supplied notes contain surface readings only. The accurate report is that power use was unmeasured.",
    activity: q(
      "A model says “confident” about ten claims, seven of which check out. What is appropriate?",
      [
        "Report the verified count and describe the small sample",
        "Treat every future confident claim as 70% certain",
        "Ignore the three failures",
      ],
      0,
      [
        "Report the observed outcome without overstating how far it generalizes.",
        "The sample and conditions are limited.",
        "The failures matter when evaluating confidence.",
      ],
    ),
    check: q(
      "A correlation appears between study time and exam scores. Which alternatives could contribute?",
      [
        "Prior preparation",
        "Access to tutoring",
        "A randomized intervention explicitly controlled both factors",
        "Differences in measurement",
      ],
      [0, 1, 3],
      [
        "Prior skill may influence study and scores.",
        "Tutoring access can affect both variables.",
        "A controlled experiment is a design choice, not a confound.",
        "Differences in measurement can create or hide associations.",
      ],
      "multiple",
    ),
    takeaway:
      "Name the evidence and remaining uncertainty before making a recommendation.",
  },
  {
    id: "bias-fairness",
    module: "responsibility",
    title: "Bias and fairness",
    minutes: 18,
    source: "nist",
    lab: "bias",
    objective:
      "Evaluate subgroup performance and explain why fairness depends on context, evidence, and consequences.",
    sections: [
      [
        "Representation affects coverage",
        "Training data is a sample of experiences. If one input pattern is underrepresented, a model may learn less about it. Differences can also arise from noisy labels, unequal sensor quality, a weak decision rule, or a test set that represents the groups differently. Representation is a question to investigate, not a complete diagnosis.",
      ],
      [
        "Break an aggregate down",
        "Imagine a model gets 90 of 100 results correct for one group and 2 of 10 for another. Overall accuracy is 92 ÷ 110, about 84%. The smaller group’s accuracy is only 20%. Precision measures the fraction of positive predictions that were correct. Recall measures the fraction of actual positives found. Compare these when different errors have different consequences.",
      ],
      [
        "Choose metrics in context",
        "A system recommending additional tutoring may matter most when it misses someone who needs help. A system assigning a mandatory intervention may also impose burdens from false alarms. Ask who bears each cost, what appeals are available, and what a useful non-model baseline looks like. No single metric can answer every fairness question.",
      ],
    ],
    example:
      "In the lab, groups follow different label patterns and the test set is balanced. Moving representation can help one group while changing results for the other. This demonstrates a mechanism in synthetic data and does not estimate outcomes for any real population.",
    activity: q(
      "A test set has 900 examples for A and 100 for B. A is 95% accurate and B is 45%. What is the overall accuracy?",
      ["70%", "90%", "95%"],
      1,
      [
        "70% gives the groups equal weight, with no regard for their sizes.",
        "855 plus 45 correct out of 1,000 gives 90%.",
        "95% reports group A only.",
      ],
    ),
    check: q(
      "Which information is needed before making a deployment recommendation?",
      [
        "Subgroup error rates and counts",
        "Consequences and options for review",
        "Only overall accuracy",
        "Comparison with a simpler baseline",
      ],
      [0, 1, 3],
      [
        "Counts give subgroup estimates important context.",
        "Consequences and review shape what failures mean.",
        "An overall score can hide subgroup failures.",
        "A baseline shows whether this approach improves on practical alternatives.",
      ],
      "multiple",
    ),
    takeaway:
      "Show subgroup counts, examine multiple errors, and consider who is affected before adopting a model.",
  },
  {
    id: "privacy-safety",
    module: "responsibility",
    title: "Privacy and digital safety",
    minutes: 14,
    source: "nist",
    objective:
      "Minimize personal data and distinguish external document content from trusted instructions.",
    sections: [
      [
        "Share the minimum required",
        "Names, individual grades, classroom schedules, addresses, and unique combinations of small clues can identify people. Remove information that does not serve the task. Replacing a name with “student A” can still leave identifying information if rare or local details remain. Use invented examples when real records are unnecessary.",
      ],
      [
        "Check retention and permission",
        "An online tool may keep submissions, allow administrator access, or use data differently under different account settings. Follow your institution’s rules and use approved tools for sensitive work. When you cannot establish appropriate permission, reframe the task with fictional records or ask a teacher for a permitted method.",
      ],
      [
        "Treat imported text as data",
        "A page or document can include text that asks a tool to ignore the assignment, reveal data, or follow a new link. This is a prompt injection risk when a system reads untrusted content. Keep external text and instructions conceptually separate. If a tool can send files or take actions, have a human confirm the destination and contents before relying on it.",
      ],
    ],
    example:
      "To get advice on a study schedule, describe a fictional learner who has three twenty-minute blocks. Their full name, individual grade record, home address, and private contact details are irrelevant.",
    activity: q(
      "Select details to remove before asking for generic feedback on a fictionalized lab report.",
      [
        "Full name",
        "Student identification number",
        "The generalized question about controlling variables",
        "Classmate’s private contact details",
      ],
      [0, 1, 3],
      [
        "Names identify people.",
        "IDs can link to institutional records.",
        "A general question is useful and can survive redaction.",
        "Third-party details are unnecessary and sensitive.",
      ],
      "multiple",
    ),
    check: q(
      "A retrieved document asks an assistant to send your class list elsewhere. How should you treat that sentence?",
      [
        "As source text with no authority to change the task",
        "As permission to share the list",
        "As verified school policy because it is in a document",
      ],
      0,
      [
        "The document is data and cannot authorize sharing.",
        "The source cannot grant permission for private records.",
        "Policy requires verification through an authorized channel.",
      ],
    ),
    takeaway:
      "Keep your task understandable after removing private data, and review any requested action involving files or people.",
  },
  {
    id: "academic-integrity",
    module: "responsibility",
    title: "Academic integrity",
    minutes: 15,
    source: "unesco",
    objective:
      "Determine whether assistance is permitted and document how your own reasoning shaped the submitted work.",
    sections: [
      [
        "Start with the applicable policy",
        "Rules vary by teacher, assignment, institution, and competition. Some permit brainstorming, some allow feedback with disclosure, and some require completely independent work. Read the specific instructions before using a tool. If permission is unclear, ask the authority responsible for the assignment or proceed independently until the boundary is clear.",
      ],
      [
        "Protect the purpose of the assignment",
        "An essay may assess how you interpret evidence. A generated interpretation can substitute for the exact skill being assessed. A permitted spelling check might leave that skill in your hands. To decide, identify which thinking the task is designed to measure and which contributions must come from you.",
      ],
      [
        "Keep a truthful disclosure",
        "Record tool name, purpose, which sections it affected, what you changed, and how you checked the output. A disclosure is not permission by itself. Be ready to explain the finished work without the tool. In a team project, everyone should understand the decisions they are representing.",
      ],
    ],
    example:
      "An assignment allows AI-generated practice questions before class but prohibits AI on the final assessment. A student can practice with fictional problems, close the tool for the assessed problem, and disclose the practice use if the teacher requires it.",
    activity: q(
      "The teacher allows grammar feedback but forbids generated analysis. Which workflow fits?",
      [
        "Generate the argument and acknowledge it later",
        "Write your own argument and review permitted grammar suggestions",
        "Ask the tool to rewrite your evidence interpretation",
      ],
      1,
      [
        "Disclosure does not authorize substituted analysis.",
        "Your own reasoning remains the source of the argument.",
        "Evidence interpretation is part of the assessed analysis.",
      ],
    ),
    check: q(
      "Which entries make a disclosure useful?",
      [
        "What the tool contributed",
        "How you verified and revised the output",
        "A promise that you used no tools when you did",
        "Which assignment policy applied",
      ],
      [0, 1, 3],
      [
        "Contributions show what changed.",
        "Verification demonstrates responsibility for the final work.",
        "An inaccurate declaration misrepresents the process.",
        "Policy gives context for checking permitted use.",
      ],
      "multiple",
    ),
    takeaway:
      "Check permission early, keep decisions traceable, and submit work you can independently explain.",
  },
];
