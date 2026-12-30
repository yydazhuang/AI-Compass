# AI Compass · Study guide

1943–2026 · 120 milestones · 161 sources · Updated 2026-12-29

Start with a [learning path](#learning-paths), browse by [era](#eras), or open the [timeline](timeline.png). Each entry links to its sources and related milestones. Expand the question to check your understanding.

## Three questions to keep in mind

- **How does a model learn?** Supervised learning uses labels, self-supervision derives targets from data and reinforcement learning uses returns. Neural networks can participate in all three. See [backpropagation](https://www.nature.com/articles/323533a0) and [reinforcement learning](https://mitpress.mit.edu/9780262039246/reinforcement-learning/).
- **Where does new information enter?** [LoRA](#n-lora) trains small updates to model weights. [RAG](#n-rag) supplies retrieved evidence. [ReAct](#n-react) uses the results of actions to guide the next decision.
- **What is being measured?** [SWE-agent](#n-sweagent) operates on repositories. [SWE-bench](#n-swe) supplies issues and tests. Check benchmark versions, tools, runtime and budget before comparing scores.

## Worked example

[Transformer](#n-tr) → [GPT](#n-gpt) → [GPT-2](#n-gpt2) → [GPT-3](#n-gpt3) → [CoT](#n-cot) → [ReAct](#n-react) → [SWE-agent](#n-sweagent)

Read the [step-by-step notes](transformer-to-swe-agent.md) or [diagram](transformer-to-swe-agent.svg). Compare [alternative paths](path-comparison.md) in the [merged diagram](path-comparison.svg). The [four-node table](node-comparison.md) uses a failing test to explain how CoT, RAG, ReAct and SWE-agent can work together.

For a broader view, open the [ReAct lineage](react-lineage.svg) or [all reachable nodes](react-all.svg). Solid arrows indicate technical use or extension. Dashed arrows mark evaluations or comparisons. Arrows point forward in time. A comparison suggests reading two works together without assuming one derives from the other.

## Learning paths

### An introduction to AI

Follow the path from a trainable neuron to a coding agent. Distinguish training methods, tools for using a model and ways to evaluate it.

[Perceptron](#n-per) → [Backpropagation](#n-bp) → [AlexNet](#n-alex) → [Q-learning](#n-q) → [AlphaGo](#n-go) → [Transformer](#n-tr) → [GPT-3](#n-gpt3) → [InstructGPT](#n-instruct) → [ReAct](#n-react) → [SWE-bench](#n-swe) → [SWE-agent](#n-sweagent) → [Senior SWE-bench](#n-senior)

**Exercise**  Diagram a bug fix. Label the model, repository, tools, observations and tests. Which steps update the model’s weights?

### Machine learning basics

Compare assumptions about similarity, decision boundaries and trees using one labeled dataset.

[Checkers](#n-sam) → [Perceptron](#n-per) → [Nearest neighbors](#n-knn) → [Decision trees](#n-tree) → [SVM](#n-svm) → [Random forests](#n-rf) → [XGBoost](#n-xgb) → [TabPFN](#n-tab)

**Exercise**  Hold out a test set, then train a nearest-neighbor model and a decision tree. Change only the feature scales and compare predictions.

### Neural networks and LLMs

Follow gradients through a network, see how attention organizes context, then compare pretraining, retrieval and tuning.

[Artificial neuron](#n-mp) → [Perceptron](#n-per) → [Backpropagation](#n-bp) → [Adam](#n-adam) → [LSTM](#n-lstm) → [Seq2Seq](#n-seq) → [Attention](#n-att) → [Transformer](#n-tr) → [BERT](#n-bert) → [GPT](#n-gpt) → [GPT-3](#n-gpt3) → [RAG](#n-rag) → [LoRA](#n-lora) → [FlashAttention](#n-flash)

**Exercise**  Draw which tokens BERT and GPT can access in the same sentence. Explain which components RAG and LoRA change.

### RL and reasoning

Start with states, actions and returns. Move on to value learning, policy gradients, preferences and verifiable rewards.

[Bellman equation](#n-bell) → [Temporal difference](#n-td) → [Q-learning](#n-q) → [REINFORCE](#n-rein) → [DQN](#n-dqn) → [AlphaGo](#n-go) → [PPO](#n-ppo) → [Human preferences](#n-pref) → [InstructGPT](#n-instruct) → [DPO](#n-dpo) → [GRPO](#n-grpo) → [DeepSeek-R1](#n-r1) → [RLVR](#n-rlvr) → [Curriculum RL](#n-curriculum)

**Exercise**  Write a Q-learning update. Compare the training data, objectives and sources of feedback for PPO, DPO and GRPO.

### From ReAct to coding agents

Follow one task through prompting, retrieval, tool interfaces, working memory and automated checks.

[CoT](#n-cot) → [RAG](#n-rag) → [ReAct](#n-react) → [Toolformer](#n-tool) → [Reflexion](#n-reflex) → [SWE-agent](#n-sweagent) → [MCP](#n-mcp) → [Agent workflows](#n-agent) → [Context engineering](#n-ctx) → [Long-running agents](#n-long) → [Harness engineering](#n-harness) → [Multi-agent teams](#n-roles)

**Exercise**  Choose a familiar problem. Record three cycles of gathering evidence, acting and checking results. Specify when to stop or hand off to a person.

### Understanding SWE-bench

Trace code evaluation from individual functions to repository repair, long tasks, test quality and open-ended requirements.

[HumanEval](#n-humaneval) → [SWE-bench](#n-swe) → [SWE-agent](#n-sweagent) → [SWE-bench Verified](#n-ver) → [METR time horizon](#n-metr) → [SWE-Bench Pro](#n-pro) → [Agent evaluations](#n-evals) → [Terminal-Bench 2.0](#n-terminal) → [Verified audit](#n-audit) → [SWE-Bench Pro V2](#n-v2) → [Senior SWE-bench](#n-senior)

**Exercise**  Design two different patches with equivalent behavior. Do the tests accept both? Document tasks, model, tools, attempts and time limits for a fair comparison.

### Generation and multimodality

Move from local image features to image-text alignment. Compare generation, video understanding and control.

[LeNet-5](#n-lenet) → [ImageNet](#n-img) → [AlexNet](#n-alex) → [ResNet](#n-res) → [VAE](#n-vae) → [GAN](#n-gan) → [DDPM](#n-ddpm) → [ViT](#n-vit) → [CLIP](#n-clip) → [Latent diffusion](#n-ldm) → [LLaVA](#n-llava) → [Sora](#n-sora) → [RT-2](#n-rt) → [Gemini Robotics](#n-robot) → [Full-duplex video](#n-live)

**Exercise**  Design classification, retrieval, captioning and editing tasks for one photo. Compare inputs, outputs and appropriate checks.

### Recent research

Read papers, engineering posts and system cards from 2025 and 2026. Separate training changes from tooling and evaluation choices.

[DeepSeek-R1](#n-r1) → [RLVR](#n-rlvr) → [Codex agent](#n-codex) → [Context engineering](#n-ctx) → [Harness engineering](#n-harness) → [DeepSeek-V4](#n-ds4) → [Curriculum RL](#n-curriculum) → [SWE-Bench Pro V2](#n-v2) → [GPT-6.3 Astra](#n-astra) → [Full-duplex video](#n-live) → [Senior SWE-bench](#n-senior) → [On-device models](#n-epoch) → [Local inference](#n-tiny)

**Exercise**  Trace two announcements back to papers or system cards. Record one verifiable result, its control conditions and an untested inference.

## Eras

- [1943–1979 · Logic and learning](#era-0)
- [1980–2005 · Statistical learning and neural networks](#era-1)
- [2006–2016 · Deep learning breakthroughs](#era-2)
- [2017–2020 · Transformers and pretraining](#era-3)
- [2021–2022 · Generation and instruction alignment](#era-4)
- [2023–2024 · Tools and reasoning](#era-5)
- [2025 · Reasoning and long tasks](#era-6)
- [2026 · Efficiency and evaluation](#era-7)

Dates refer to the public paper, preprint, event or release. Some entries are dated only to the year. Sources also include later tutorials and reviews. Eras have equal width and events are spaced in order within each field. Horizontal lines group topics and imply neither causation nor duration. Papers are listed by first author where appropriate. Check experimental conditions before comparing vendor claims or preprints.

<a id="era-0"></a>

## 1943–1979 · Logic and learning

Can machines exhibit intelligence? Researchers encoded knowledge as rules and explored ways for machines to learn from experience.

<a id="n-mp"></a>

### 1943 · Artificial neuron — Representing logic with neurons

**Problem**  How can a simple model express the joint effect of many neural inputs?

**Contribution**  A binary unit fires when its inputs reach a threshold. Networks of these units implement logical operations.

McCulloch and Pitts studied what fixed connections could compute. Later work on perceptrons asked how experience could change those connections.

- **Strength**  Small circuits are easy to reason about.
- **Limitation**  People set the connections and thresholds by hand.
- **Use case**  Build a logic gate and trace its output.

**Sources**

- **Primary** · Paper · [A Logical Calculus of the Ideas Immanent in Nervous Activity](https://doi.org/10.1007/BF02478259) · W. McCulloch, W. Pitts · 1943

<details><summary>Quick check · Two binary inputs each contribute one. What does a threshold of two compute?</summary>

AND. Only two active inputs meet the threshold. Lower it to one for OR.

</details>

**Later work**

- [Perceptron](#n-per) · Extends — The perceptron adds a rule for learning threshold weights from classification errors.
- [Hopfield network](#n-hop) · Comparison — Recurrent connections turn simple switches into associative memory.

<a id="n-turing"></a>

### 1950 · Turing test — A behavioral test of intelligence

**Problem**  How could an experiment test a claim about machine intelligence?

**Contribution**  Turing proposed a written exchange in which a judge tries to tell a machine from a person.

The imitation game gives an abstract question an observable outcome. The judges, prompts and time allowed all influence the result.

- **Strength**  The same task can compare systems with different internal designs.
- **Limitation**  Judgments depend on the conversation and the people involved.
- **Use case**  Study how people perceive conversational agents.

**Sources**

- **Primary** · Paper · [Computing Machinery and Intelligence](https://doi.org/10.1093/mind/LIX.236.433) · Alan Turing · 1950

<details><summary>Quick check · Does passing prove that answers are accurate?</summary>

No. A system can imitate human conversation while making factual mistakes.

</details>

**Later work**

- [ELIZA](#n-eliza) · Comparison — ELIZA illustrates why plausible conversation can be a misleading test of understanding.
- [MMLU](#n-mmlu) · Comparison — Compare conversational judgment with scoring against an answer key.

Further reading · [SWE-bench](#n-swe)

<a id="n-dart"></a>

### 1956 · Dartmouth workshop — A field gets a name

**Problem**  How could researchers studying different aspects of intelligence work toward shared goals?

**Contribution**  A 1955 proposal used the term artificial intelligence. The summer workshop followed at Dartmouth in 1956.

The proposal brought language, abstraction, neural networks and self-improvement into one program. Machine learning is one way to pursue these goals.

- **Strength**  A common agenda connected symbolic reasoning and learning.
- **Limitation**  The broad program supplied no single test of success.
- **Use case**  Trace the early aims and traditions of AI.

**Sources**

- Archive · [Artificial Intelligence (AI) Coined at Dartmouth](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth) · Dartmouth College · 1956
- **Primary** · Archive · [A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence](https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html) · John McCarthy et al. · 1955

<details><summary>Quick check · Does a chess program have to learn from data?</summary>

No. Search with hand-written rules and evaluation functions can also support planning.

</details>

**Later work**

- [Checkers](#n-sam) · Comparison — Checkers made machine learning a question that could be tested through play.
- [DENDRAL](#n-den) · Comparison — Expert systems put the proposal’s symbolic reasoning to work in a specific domain.

Further reading · [Backpropagation](#n-bp)

<a id="n-bell"></a>

### 1957 · Bellman equation — Breaking a long decision into one step

**Problem**  How can a decision account for consequences far into the future?

**Contribution**  Evaluate an action by combining its immediate reward with the expected discounted value of what follows.

A Markov decision process describes states, actions, transitions and rewards. Dynamic programming uses a known model. Interaction samples can help when the model is unknown.

- **Strength**  Subproblems can reuse estimates of future value.
- **Limitation**  Exact solutions may be expensive in large state spaces.
- **Use case**  Plan routes or inventory decisions with known transitions.

**Sources**

- **Primary** · Paper · [A Markovian Decision Process](https://iumj.org/article/1116/) · Richard Bellman · 1957
- Tutorial · [Reinforcement Learning: An Introduction · 2nd edition](https://mitpress.mit.edu/9780262039246/reinforcement-learning/) · Sutton and Barto · 2018
- Tutorial · [Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) · OpenAI Spinning Up

<details><summary>Quick check · The reward is 1, the discount is 0.9 and the next value is 5. What is the target?</summary>

1 + 0.9 × 5 = 5.5. After a terminal action, future value is usually zero.

</details>

**Later work**

- [Temporal difference](#n-td) · Extends — Sample a reward and a next-state estimate to approximate the value recursion.
- [Q-learning](#n-q) · Extends — Use the highest next-action value in an optimality target.

<a id="n-per"></a>

### 1958 · Perceptron — Learning a boundary from mistakes

**Problem**  How can a classifier adapt without hand-tuning every connection?

**Contribution**  The perceptron combines weighted inputs and adjusts weights after classification errors.

The weights determine the orientation of a linear decision boundary. An error moves the boundary toward a better classification of the example.

- **Strength**  Simple online updates and interpretable weights.
- **Limitation**  One linear boundary cannot separate XOR.
- **Use case**  Explore linearly separable data or build an online baseline.

**Sources**

- **Primary** · Paper · [The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain](https://pubmed.ncbi.nlm.nih.gov/13602029/) · Frank Rosenblatt · 1958

<details><summary>Quick check · Can one linear perceptron solve XOR?</summary>

No. Equal labels occupy opposite corners. A nonlinear hidden layer can combine several boundaries.

</details>

**Earlier work**

- [Artificial neuron](#n-mp) · Extends — The perceptron adds a rule for learning threshold weights from classification errors.

**Later work**

- [Backpropagation](#n-bp) · Extends — Move from a single weight update rule to gradients for every layer.
- [SVM](#n-svm) · Comparison — SVMs add a maximum-margin objective and can use kernels.

<a id="n-sam"></a>

### 1959 · Checkers — Learning from games

**Problem**  How can a program learn which unfinished positions are promising?

**Contribution**  Samuel used experience and search to improve a checkers program’s estimates of board positions.

Search looks ahead. An evaluation function estimates the quality of positions whose outcomes remain unknown. The paper separates remembering examples from improving an evaluation rule.

- **Strength**  Past games can inform future moves.
- **Limitation**  The representation and scoring features are specific to the game.
- **Use case**  Compare search with learning from play.

**Sources**

- **Primary** · Paper · [Some Studies in Machine Learning Using the Game of Checkers](https://doi.org/10.1147/rd.33.0210) · Arthur Samuel · 1959

<details><summary>Quick check · Why score positions before a game ends?</summary>

Searching every continuation to the end is too expensive. A score lets the program compare partial searches.

</details>

**Earlier work**

- [Dartmouth workshop](#n-dart) · Comparison — Checkers made machine learning a question that could be tested through play.

**Later work**

- [Temporal difference](#n-td) · Comparison — Intermediate board values show how a later prediction can correct an earlier one.
- [Deep Blue](#n-blue) · Comparison — Compare learning a board evaluation with searching more positions on specialized hardware.

Further reading · [AlphaGo](#n-go)

<a id="n-den"></a>

### 1965 · DENDRAL — Encoding specialist knowledge

**Problem**  How can search avoid spending time on impossible candidates?

**Contribution**  Rules narrow the set of candidate explanations that fit an observation.

The project began in 1965. Experts supplied constraints that allowed a search program to discard impossible branches early.

- **Strength**  Experts can audit the rules behind a decision.
- **Limitation**  Knowledge is costly to maintain and incorrect rules can exclude valid answers.
- **Use case**  Study expert systems with explicit constraints.

**Sources**

- Archive · [Stanford Oral History · DENDRAL Original 1965](https://cs.stanford.edu/people/eaf/wordpress/eaf-commentary/) · Edward Feigenbaum · 1965
- **Primary** · Paper · [Heuristic DENDRAL — A Program for Generating Explanatory Hypotheses in Organic Chemistry](https://ntrs.nasa.gov/citations/19680054644) · Bruce Buchanan et al. · 1968

<details><summary>Quick check · Can deeper search recover an answer excluded by a bad rule?</summary>

No. Review the rule that removed the correct answer first.

</details>

**Earlier work**

- [Dartmouth workshop](#n-dart) · Comparison — Expert systems put the proposal’s symbolic reasoning to work in a specific domain.

**Later work**

- [Watson](#n-watson) · Comparison — Compare rules written by experts with evidence gathered and ranked from documents.

Further reading · [Deep Blue](#n-blue)

<a id="n-eliza"></a>

### 1966 · ELIZA — Conversation through rewriting

**Problem**  How could an early program respond to everyday language?

**Contribution**  ELIZA matched keywords and rewrote parts of a user’s sentence into a reply.

Weizenbaum’s scripts could turn statements into follow-up questions. Natural dialogue, semantic understanding and factual reliability call for different tests.

- **Strength**  A short script produces predictable interactions.
- **Limitation**  Unseen wording and long-term consistency are difficult.
- **Use case**  Demonstrate scripted conversation and its limits.

**Sources**

- **Primary** · Paper · [ELIZA — A Computer Program for the Study of Natural Language Communication Between Man and Machine](https://doi.org/10.1145/365153.365168) · Joseph Weizenbaum · 1966

<details><summary>Quick check · How could you distinguish repetition from understanding?</summary>

Paraphrase the same request and ask about an earlier constraint. Check whether the reply preserves meaning and reference.

</details>

**Earlier work**

- [Turing test](#n-turing) · Comparison — ELIZA illustrates why plausible conversation can be a misleading test of understanding.

**Later work**

- [Watson](#n-watson) · Comparison — ELIZA rearranges input. Watson also searches for evidence to support an answer.
- [ChatGPT](#n-chat) · Comparison — Compare how templates and generative chat systems use conversation history.

Further reading · [Neural language model](#n-bengio)

<a id="n-knn"></a>

### 1967 · Nearest neighbors — Predicting from nearby examples

**Problem**  How can labels guide prediction without specifying a full data distribution?

**Contribution**  Classify a new observation using the labels of similar examples.

Cover and Hart analyzed nearest-neighbor error. The k-nearest variant allows several neighbors to vote. Distance and feature scaling determine which examples count as close.

- **Strength**  New examples are easy to add.
- **Limitation**  Queries can be costly and distances sensitive to noise.
- **Use case**  Classify small datasets or retrieve similar cases.

**Sources**

- **Primary** · Paper · [Nearest Neighbor Pattern Classification](https://doi.org/10.1109/TIT.1967.1053964) · Thomas Cover, Peter Hart · 1967

<details><summary>Quick check · Could changing meters to millimeters change the prediction?</summary>

Yes. One coordinate can dominate Euclidean distance. Scale features using training statistics.

</details>

**Later work**

- [SVM](#n-svm) · Comparison — Compare nearby examples with the support vectors closest to a boundary.
- [RAG](#n-rag) · Comparison — Both find similar items. RAG retrieves documents to inform an answer.

Further reading · [Word2Vec](#n-word)

<a id="n-light"></a>

### 1973 · Lighthill report — Questioning small demonstrations

**Problem**  What breaks when a small demonstration grows into a real task?

**Contribution**  A UK review challenged whether early AI demonstrations would scale to harder problems.

Combinatorial growth can overwhelm search. The report and subsequent debate help explain one period of declining support. Funding histories differ across countries and fields.

- **Strength**  Forces explicit accounting of search costs.
- **Limitation**  Its judgments reflect the hardware and research of the time.
- **Use case**  Review a prototype’s scaling assumptions.

**Sources**

- **Primary** · Report · [Artificial Intelligence: A General Survey](https://www.aiai.ed.ac.uk/events/lighthill1973/lighthill.pdf) · James Lighthill · 1973
- Archive · [The Lighthill Controversy Debate](https://www.aiai.ed.ac.uk/events/lighthill1973/) · University of Edinburgh · 1973

<details><summary>Quick check · With ten choices per step, how much larger is depth six than depth three?</summary>

The final layer grows from 1,000 to 1,000,000 possibilities, a factor of 1,000.

</details>

**Later work**

- [Deep Blue](#n-blue) · Comparison — Deep Blue shows how search strategies and hardware can manage combinatorial growth.
- [METR time horizon](#n-metr) · Comparison — Move beyond small demonstrations by measuring performance across tasks of varying difficulty.

Further reading · [AlphaGo](#n-go)

<a id="n-em"></a>

### 1977 · EM — Learning from incomplete data

**Problem**  How can a model fit data with unknown memberships?

**Contribution**  Expectation maximization alternates between estimating hidden information and updating model parameters.

In a Gaussian mixture, the E step computes cluster membership probabilities. The M step updates each cluster with those weights. Likelihood need not decrease, but a local optimum is possible.

- **Strength**  Soft assignments retain uncertainty.
- **Limitation**  Results depend on assumptions and initialization.
- **Use case**  Fit mixtures or models with missing observations.

**Sources**

- **Primary** · Paper · [Maximum Likelihood from Incomplete Data via the EM Algorithm](https://doi.org/10.1111/j.2517-6161.1977.tb01600.x) · A. P. Dempster et al. · 1977

<details><summary>Quick check · Can one point contribute to two cluster means?</summary>

Yes. Membership probabilities of 0.7 and 0.3 give the point a weighted contribution to both.

</details>

**Later work**

- [VAE](#n-vae) · Comparison — Compare iterative latent variable estimation with learning an approximate posterior.

Further reading · [Sparse MoE](#n-moe)

<a id="era-1"></a>

## 1980–2005 · Statistical learning and neural networks

How do classifiers learn boundaries? Compare decision trees, support vector machines and neural networks, then explore decisions with delayed rewards.

<a id="n-hop"></a>

### 1982 · Hopfield network — Memories as stable states

**Problem**  How can a network recall a whole pattern from a fragment?

**Contribution**  A recurrent network can recover a stored pattern from an incomplete cue.

For classic symmetric connections and asynchronous updates, energy does not increase. The starting pattern controls which stable state the network reaches.

- **Strength**  Partial cues can trigger retrieval.
- **Limitation**  Storage capacity and robustness are limited.
- **Use case**  Explore pattern completion and energy-based models.

**Sources**

- **Primary** · Paper · [Neural Networks and Physical Systems with Emergent Collective Computational Abilities](https://pmc.ncbi.nlm.nih.gov/articles/PMC346238/) · John Hopfield · 1982

<details><summary>Quick check · Is the intended memory always recovered?</summary>

No. Noise can send the dynamics to another memory or a spurious stable state.

</details>

**Earlier work**

- [Artificial neuron](#n-mp) · Comparison — Recurrent connections turn simple switches into associative memory.

**Later work**

- [LSTM](#n-lstm) · Comparison — Compare memory stored in stable states with memory controlled by gates.

Further reading · [DDPM](#n-ddpm)

<a id="n-tree"></a>

### 1986 · Decision trees — Choosing what to ask first

**Problem**  Which condition should a classifier test first?

**Contribution**  ID3 recursively splits examples using the feature that most reduces class uncertainty.

Each root-to-leaf path represents a sequence of decisions. A locally effective split can still reflect chance. Depth limits and ensembles can improve generalization.

- **Strength**  Readable paths express nonlinear interactions.
- **Limitation**  Small changes to the sample can change the entire tree.
- **Use case**  Explain classification rules on tabular data.

**Sources**

- **Primary** · Paper · [Induction of Decision Trees](https://doi.org/10.1007/BF00116251) · J. Ross Quinlan · 1986

<details><summary>Quick check · Why avoid splitting by unique student IDs?</summary>

Each training leaf may be pure, but new IDs provide no generalizable signal.

</details>

**Later work**

- [Random forests](#n-rf) · Uses — Randomize samples and features, then combine predictions from many decision trees.
- [XGBoost](#n-xgb) · Uses — Each successive tree corrects errors in the current predictions.

<a id="n-bp"></a>

### 1986 · Backpropagation — Assigning error across layers

**Problem**  How should hidden layers change when only the output error is observed?

**Contribution**  Apply the chain rule backward from the output to compute gradients for all trainable layers.

The 1986 paper demonstrated learned hidden representations. A forward pass computes the loss, the backward pass calculates gradients, and the optimizer applies updates.

- **Strength**  A backward pass reuses intermediate calculations.
- **Limitation**  Activations cost memory and gradients can vanish or explode.
- **Use case**  Train multilayer networks with differentiable losses.

**Sources**

- **Primary** · Paper · [Learning Representations by Back-Propagating Errors](https://www.nature.com/articles/323533a0) · David Rumelhart, Geoffrey Hinton, Ronald Williams · 1986
- Tutorial · [Forward Propagation, Backward Propagation, and Computational Graphs (Chinese)](https://zh.d2l.ai/chapter_multilayer-perceptrons/backprop.html) · Dive into Deep Learning

<details><summary>Quick check · Can two purely linear layers solve XOR?</summary>

No. Composing linear maps gives another linear map. Nonlinear activations make richer boundaries possible.

</details>

**Earlier work**

- [Perceptron](#n-per) · Extends — Move from a single weight update rule to gradients for every layer.

**Later work**

- [LSTM](#n-lstm) · Uses — Backpropagate through time using a memory path that helps gradients travel further.
- [LeNet-5](#n-lenet) · Uses — Propagate classification errors through convolutions to train features and the classifier together.
- [Neural language model](#n-bengio) · Uses — Next-word errors update both embeddings and network weights.
- [Adam](#n-adam) · Uses — Backpropagation computes gradients. Adam tracks their moving statistics to update weights.
- [Deep belief nets](#n-dbn) · Comparison — Layer-wise pretraining provides initial weights for networks that are hard to optimize.
- [ResNet](#n-res) · Comparison — Residual shortcuts provide shorter paths for gradients.

<a id="n-td"></a>

### 1988 · Temporal difference — Learning before an episode ends

**Problem**  Can learning start before the final outcome is known?

**Contribution**  TD learning updates an estimate using a reward and the prediction at the next step.

The target partly comes from an estimate. This is called bootstrapping. It allows incremental learning while a trajectory is still unfolding.

- **Strength**  A single transition can trigger an update.
- **Limitation**  Bias in the next estimate can affect the target.
- **Use case**  Predict values in long or continuing interactions.

**Sources**

- **Primary** · Paper · [Learning to Predict by the Methods of Temporal Differences](https://doi.org/10.1007/BF00115009) · Richard Sutton · 1988
- Tutorial · [Temporal Difference Learning and Q-learning (Chinese)](https://hrl.boyuai.com/chapter/1/%E6%97%B6%E5%BA%8F%E5%B7%AE%E5%88%86%E7%AE%97%E6%B3%95/) · Hands-on Reinforcement Learning

<details><summary>Quick check · The estimate is 4, the target 5.5 and the learning rate 0.2. What comes next?</summary>

4 + 0.2 × (5.5 − 4) = 4.3.

</details>

**Earlier work**

- [Bellman equation](#n-bell) · Extends — Sample a reward and a next-state estimate to approximate the value recursion.
- [Checkers](#n-sam) · Comparison — Intermediate board values show how a later prediction can correct an earlier one.

**Later work**

- [Q-learning](#n-q) · Uses — Bootstrap from the best next action instead of a state value.

Further reading · [DQN](#n-dqn)

<a id="n-q"></a>

### 1992 · Q-learning — Estimating the value of each action

**Problem**  How can an agent learn a better policy while exploring an unknown environment?

**Contribution**  Update an action value using the highest estimated value available at the next state.

The 1992 Watkins and Dayan paper analyzes this off-policy rule. Behavior can explore while the target uses a greedy action. Tabular convergence requires appropriate exploration and learning rates.

- **Strength**  Exploratory behavior can train a greedy target policy.
- **Limitation**  A table grows rapidly with the state and action spaces.
- **Use case**  Study off-policy learning in a small discrete environment.

**Sources**

- **Primary** · Paper · [Q-learning](https://www.gatsby.ucl.ac.uk/~dayan/papers/wd92.html) · Christopher Watkins, Peter Dayan · 1992
- Tutorial · [Temporal Difference Learning and Q-learning (Chinese)](https://hrl.boyuai.com/chapter/1/%E6%97%B6%E5%BA%8F%E5%B7%AE%E5%88%86%E7%AE%97%E6%B3%95/) · Hands-on Reinforcement Learning

<details><summary>Quick check · If the next Q values are 2 and 8 but exploration picks 2, which value enters the target?</summary>

Q-learning uses 8. Using the sampled action’s value of 2 is the SARSA idea.

</details>

**Earlier work**

- [Bellman equation](#n-bell) · Extends — Use the highest next-action value in an optimality target.
- [Temporal difference](#n-td) · Uses — Bootstrap from the best next action instead of a state value.

**Later work**

- [DQN](#n-dqn) · Extends — A deep network estimates action values from pixels in place of a lookup table.
- [AlphaGo](#n-go) · Comparison — Compare choosing by action value with combining policy, value and search.

Further reading · [REINFORCE](#n-rein)

<a id="n-rein"></a>

### 1992 · REINFORCE — Learning action probabilities directly

**Problem**  How can a policy learn from sampled actions and delayed rewards?

**Contribution**  Weight the gradient of an action’s log probability by the sampled return.

A baseline independent of the current action can reduce variance. Advantage estimates express how well an action did relative to expectations.

- **Strength**  Directly optimizes stochastic policies.
- **Limitation**  Returns can have high variance, requiring many trajectories.
- **Use case**  Build a policy gradient baseline.

**Sources**

- **Primary** · Paper · [Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning](https://doi.org/10.1007/BF00992696) · Ronald Williams · 1992
- Tutorial · [Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) · OpenAI Spinning Up

<details><summary>Quick check · Should every positive reward increase an action’s probability?</summary>

No. A return of 5 against a baseline of 7 gives a negative advantage.

</details>

**Later work**

- [PPO](#n-ppo) · Extends — Add a policy probability ratio and a clipped objective to policy gradients.
- [Human preferences](#n-pref) · Comparison — Human preferences can supply the reward signal needed for a policy gradient.

Further reading · [Q-learning](#n-q) · [GRPO](#n-grpo)

<a id="n-svm"></a>

### 1995 · SVM — Choosing a separating boundary

**Problem**  Which of many separating boundaries might generalize well?

**Contribution**  A support vector machine trades a wide margin against classification errors.

A soft margin tolerates violations. Kernels compute inner products in a transformed space without constructing every transformed feature explicitly.

- **Strength**  A small set of support vectors can define a nonlinear boundary.
- **Limitation**  Kernel choices require tuning and large datasets can be expensive.
- **Use case**  Classify medium-sized datasets with many features.

**Sources**

- **Primary** · Paper · [Support-Vector Networks](https://doi.org/10.1007/BF00994018) · Corinna Cortes, Vladimir Vapnik · 1995

<details><summary>Quick check · Why might moving a distant, correctly classified point leave the boundary unchanged?</summary>

Outside the margin it may have no influence on the optimum.

</details>

**Earlier work**

- [Perceptron](#n-per) · Comparison — SVMs add a maximum-margin objective and can use kernels.
- [Nearest neighbors](#n-knn) · Comparison — Compare nearby examples with the support vectors closest to a boundary.

Further reading · [Random forests](#n-rf)

<a id="n-blue"></a>

### 1997 · Deep Blue — Searching chess positions at scale

**Problem**  How can a program compare many moves under a time limit?

**Contribution**  IBM’s Deep Blue combined specialized hardware, pruning and position evaluation to beat Garry Kasparov in 1997.

Contrast its chess-specific search with the learned policy and value estimates in AlphaGo. Both systems must allocate finite search effort.

- **Strength**  Concentrates computation on relevant branches.
- **Limitation**  Rules, hardware and evaluation are highly game-specific.
- **Use case**  Study adversarial search with explicit rules.

**Sources**

- Archive · [Deep Blue](https://www.ibm.com/history/deep-blue) · IBM · 1997
- **Primary** · Paper · [Deep Blue](https://doi.org/10.1016/S0004-3702(01)00129-1) · Murray Campbell et al. · 2002

<details><summary>Quick check · What helps when deeper search is unaffordable?</summary>

Prioritize promising moves and improve estimates for unfinished positions.

</details>

**Earlier work**

- [Checkers](#n-sam) · Comparison — Compare learning a board evaluation with searching more positions on specialized hardware.
- [Lighthill report](#n-light) · Comparison — Deep Blue shows how search strategies and hardware can manage combinatorial growth.

**Later work**

- [AlphaGo](#n-go) · Comparison — Compare handcrafted position scores with learned policy and value estimates in search.

Further reading · [AlphaZero](#n-zero)

<a id="n-lstm"></a>

### 1997 · LSTM — Remembering across long sequences

**Problem**  How can early information survive many recurrent updates?

**Contribution**  Long short-term memory uses gated access to memory cells to preserve information across time.

The original design addressed decaying gradients. Common later versions also use a forget gate. Recurrent steps still depend on earlier steps.

- **Strength**  Learns which information to store and retrieve.
- **Limitation**  Sequential updates limit parallel training.
- **Use case**  Process streams, sensor readings and time series.

**Sources**

- **Primary** · Paper · [Long Short-Term Memory](https://pubmed.ncbi.nlm.nih.gov/9377276/) · Sepp Hochreiter, Jürgen Schmidhuber · 1997
- Blog · [Understanding LSTM Networks](https://colah.github.io/posts/2015-08-Understanding-LSTMs/) · Christopher Olah · 2015

<details><summary>Quick check · Are gates hand-coded switches?</summary>

Usually they are learned continuous values that can partly retain or suppress information.

</details>

**Earlier work**

- [Backpropagation](#n-bp) · Uses — Backpropagate through time using a memory path that helps gradients travel further.
- [Hopfield network](#n-hop) · Comparison — Compare memory stored in stable states with memory controlled by gates.

**Later work**

- [Seq2Seq](#n-seq) · Uses — Stacked LSTMs encode the input and generate the output.
- [Attention](#n-att) · Comparison — Limited recurrent memory motivates reading multiple source positions dynamically.
- [Mamba](#n-mamba) · Comparison — Compare memory gates with selective state updates along a sequence.

<a id="n-lenet"></a>

### 1998 · LeNet-5 — Recognizing handwritten digits

**Problem**  How can a network recognize a stroke wherever it appears?

**Contribution**  Shared convolution filters detect local features across positions and combine them into a digit prediction.

Convolution, subsampling and classification can be trained together. Parameter sharing captures the idea that the same stroke may occur in different places.

- **Strength**  Local filters reuse parameters efficiently.
- **Limitation**  Distant features require a larger receptive field.
- **Use case**  Recognize digits and other structured visual patterns.

**Sources**

- **Primary** · Paper · [Gradient-Based Learning Applied to Document Recognition](https://doi.org/10.1109/5.726791) · Yann LeCun et al. · 1998

<details><summary>Quick check · Does moving a stroke require learning a new filter?</summary>

No. A shared kernel moves across the image. Later layers determine how much the final prediction changes.

</details>

**Earlier work**

- [Backpropagation](#n-bp) · Uses — Propagate classification errors through convolutions to train features and the classifier together.

**Later work**

- [AlexNet](#n-alex) · Extends — Keep shared local filters and scale training with deeper networks and GPUs.
- [GCN](#n-gcn) · Comparison — Move from local aggregation on a pixel grid to aggregation over graph neighbors.

Further reading · [ViT](#n-vit)

<a id="n-rf"></a>

### 2001 · Random forests — Combining diverse trees

**Problem**  How can a predictor reduce the instability of a single deep tree?

**Contribution**  Train trees with randomized samples and feature subsets, then aggregate their predictions.

Classification can use voting and regression can average predictions. Combining trees is most useful when their errors are imperfectly correlated.

- **Strength**  Trees can train independently and average out some noise.
- **Limitation**  Large forests consume memory and are harder to explain.
- **Use case**  Build a robust baseline for tabular data.

**Sources**

- **Primary** · Paper · [Random Forests](https://veridicaldatasciencebook.stat.berkeley.edu/~breiman/randomforest2001.pdf) · Leo Breiman · 2001

<details><summary>Quick check · Would copying one tree a hundred times help?</summary>

No. All copies would make the same mistakes.

</details>

**Earlier work**

- [Decision trees](#n-tree) · Uses — Randomize samples and features, then combine predictions from many decision trees.

**Later work**

- [XGBoost](#n-xgb) · Comparison — Compare independent votes with sequential corrections.
- [TabPFN](#n-tab) · Comparison — Use a random forest as a baseline to measure the effect of pretraining on tables.

<a id="n-bengio"></a>

### 2003 · Neural language model — Learning words and context together

**Problem**  How can language models generalize beyond memorized phrases?

**Contribution**  A network learns continuous word representations while predicting the next word.

Similar contexts can share statistical information even when the exact phrase is rare. The paper’s feedforward architecture uses a fixed history window.

- **Strength**  Distributed representations reduce sparsity.
- **Limitation**  A fixed context misses distant information.
- **Use case**  Explore embeddings and next-word prediction.

**Sources**

- **Primary** · Paper · [A Neural Probabilistic Language Model](https://www.jmlr.org/papers/v3/bengio03a.html) · Yoshua Bengio et al. · 2003

<details><summary>Quick check · Why can an unseen phrase receive a reasonable probability?</summary>

Related words share features, allowing the model to reuse learned context patterns.

</details>

**Earlier work**

- [Backpropagation](#n-bp) · Uses — Next-word errors update both embeddings and network weights.

**Later work**

- [Word2Vec](#n-word) · Extends — Simplify the computation needed to learn distributed representations from context.
- [GPT](#n-gpt) · Extends — Retain next-token prediction and use a decoder with a longer context.

<a id="era-2"></a>

## 2006–2016 · Deep learning breakthroughs

Larger datasets, parallel computing and easier optimization transformed image recognition, translation and game playing.

<a id="n-dbn"></a>

### 2006 · Deep belief nets — Initializing a deep network

**Problem**  How can deep models start training from useful representations?

**Contribution**  Train successive layers on unlabeled examples before adjusting the network as a whole.

Layerwise pretraining offered a practical starting point for difficult deep optimization. Modern language models use different architectures and objectives but also transfer pretrained features.

- **Strength**  Unlabeled examples can improve initialization.
- **Limitation**  Layerwise objectives may differ from the final task.
- **Use case**  Compare historical pretraining with end-to-end learning.

**Sources**

- **Primary** · Paper · [A Fast Learning Algorithm for Deep Belief Nets](https://pubmed.ncbi.nlm.nih.gov/16764513/) · Geoffrey Hinton et al. · 2006

<details><summary>Quick check · Why might pretraining help with few labels?</summary>

Unlabeled examples reveal input structure, leaving fewer task-specific patterns to learn from labels.

</details>

**Earlier work**

- [Backpropagation](#n-bp) · Comparison — Layer-wise pretraining provides initial weights for networks that are hard to optimize.

**Later work**

- [GPT](#n-gpt) · Comparison — Compare pretraining and adaptation across different objectives and architectures.

<a id="n-img"></a>

### 2009 · ImageNet — A common reference for vision

**Problem**  How can recognition methods be compared on consistent data?

**Contribution**  Large collections of labeled images organized by a semantic hierarchy made vision experiments easier to compare.

This event uses the 2009 dataset paper. The later ILSVRC competition used a subset, fixed splits and common metrics to compare systems.

- **Strength**  Standard data enables reproducible comparisons.
- **Limitation**  Label and category biases constrain conclusions.
- **Use case**  Evaluate image classifiers and transfer learning.

**Sources**

- **Primary** · Paper · [ImageNet: A Large-Scale Hierarchical Image Database](https://image-net.org/static_files/papers/imagenet_cvpr09.pdf) · Jia Deng et al. · 2009

<details><summary>Quick check · How is a benchmark different from a dataset?</summary>

A benchmark also specifies tasks, splits, metrics and evaluation rules.

</details>

**Later work**

- [AlexNet](#n-alex) · Evaluation — ImageNet provides a common large-scale classification task for convolutional models.
- [ResNet](#n-res) · Evaluation — The same recognition task measures the benefits of deeper residual networks.
- [ViT](#n-vit) · Evaluation — Classification results allow comparison between vision Transformers and convolutional networks.

Further reading · [MMLU](#n-mmlu) · [SWE-bench](#n-swe)

<a id="n-watson"></a>

### 2011 · Watson — Weighing evidence for answers

**Problem**  Which answer deserves trust when several fit a clue?

**Contribution**  IBM Watson generated candidates, gathered evidence and ranked answers in its 2011 Jeopardy! appearance.

Confidence also informed whether to buzz in. Compare this pipeline with later systems that retrieve documents before generating an answer.

- **Strength**  Multiple sources contribute to a confidence estimate.
- **Limitation**  Ranking cannot recover a missing candidate.
- **Use case**  Answer questions with verifiable evidence.

**Sources**

- Archive · [Watson, Jeopardy! Champion](https://www.ibm.com/history/watson-jeopardy) · IBM · 2011
- **Primary** · Paper · [Building Watson: An Overview of the DeepQA Project](https://doi.org/10.1609/aimag.v31i3.2303) · David Ferrucci et al. · 2010

<details><summary>Quick check · Why estimate confidence separately?</summary>

When an error costs points, answering and abstaining have different expected values.

</details>

**Earlier work**

- [DENDRAL](#n-den) · Comparison — Compare rules written by experts with evidence gathered and ranked from documents.
- [ELIZA](#n-eliza) · Comparison — ELIZA rearranges input. Watson also searches for evidence to support an answer.

**Later work**

- [RAG](#n-rag) · Comparison — Compare ranking answer candidates with generating an answer from retrieved evidence.

<a id="n-alex"></a>

### 2012 · AlexNet — Scaling visual recognition

**Problem**  How can a model learn visual features efficiently from many images?

**Contribution**  A GPU-trained convolutional network sharply reduced error in the 2012 ImageNet competition.

ReLU, augmentation, dropout and GPU training worked together. The competition results also used ensembles, so no single ingredient explains the result.

- **Strength**  The network learns a hierarchy of features from pixels.
- **Limitation**  Training needs substantial labeled data and compute.
- **Use case**  Train image classifiers and transfer visual features.

**Sources**

- **Primary** · Paper · [ImageNet Classification with Deep Convolutional Neural Networks](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) · Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton · 2012

<details><summary>Quick check · What counts as a top-five error?</summary>

The correct class must be missing from all five highest-ranked predictions.

</details>

**Earlier work**

- [LeNet-5](#n-lenet) · Extends — Keep shared local filters and scale training with deeper networks and GPUs.
- [ImageNet](#n-img) · Evaluation — ImageNet provides a common large-scale classification task for convolutional models.

**Later work**

- [DQN](#n-dqn) · Uses — Deep convolutions extract features from game frames before estimating action values.
- [ResNet](#n-res) · Extends — Shortcuts ease optimization as convolutional networks grow deeper.
- [ViT](#n-vit) · Comparison — Contrast local convolutional filters with global attention over patches.

<a id="n-word"></a>

### 2013-01-16 · Word2Vec — Learning embeddings efficiently

**Problem**  Can useful word vectors be learned more cheaply than a full language model?

**Contribution**  CBOW predicts a word from its neighbors. Skip-gram predicts neighbors from a word.

These simplified objectives made large-scale word-vector training practical. Vector similarity can expose semantic relationships, but a word usually has one static embedding.

- **Strength**  Simple objectives scale to large corpora.
- **Limitation**  A static vector conflates multiple meanings.
- **Use case**  Explore word similarity and clustering.

**Sources**

- **Primary** · Paper · [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781) · Tomas Mikolov et al. · 2013-01-16

<details><summary>Quick check · Will the fruit and the company in two uses of Apple have different vectors?</summary>

Classic Word2Vec generally uses one vector per token. Contextual models can distinguish the uses.

</details>

**Earlier work**

- [Neural language model](#n-bengio) · Extends — Simplify the computation needed to learn distributed representations from context.

**Later work**

- [BERT](#n-bert) · Comparison — Replace one fixed vector per word with representations that depend on both sides.
- [RAG](#n-rag) · Comparison — Vector similarity helps explain how retrieval matches questions to documents.

<a id="n-dqn"></a>

### 2013-12-19 · DQN — Learning to act from game frames

**Problem**  How can Q-learning handle more states than a table can store?

**Contribution**  A convolutional network estimates action values from pixels and trains on replayed experience.

The 2013 Atari preprint introduced this combination. The 2015 Nature version also used a periodically updated target network to stabilize learning.

- **Strength**  Shares experience across visually similar states.
- **Limitation**  Training is sensitive to exploration and target stability.
- **Use case**  Control games with image inputs and discrete actions.

**Sources**

- **Primary** · Paper · [Playing Atari with Deep Reinforcement Learning](https://arxiv.org/abs/1312.5602) · Volodymyr Mnih et al. · 2013-12-19
- Paper · [Human-Level Control Through Deep Reinforcement Learning](https://www.nature.com/articles/nature14236) · Volodymyr Mnih et al. · 2015

<details><summary>Quick check · Why sample past transitions randomly?</summary>

Adjacent frames are similar. Replay reduces correlations and reuses rare experiences.

</details>

**Earlier work**

- [Q-learning](#n-q) · Extends — A deep network estimates action values from pixels in place of a lookup table.
- [AlexNet](#n-alex) · Uses — Deep convolutions extract features from game frames before estimating action values.

**Later work**

- [AlphaGo](#n-go) · Comparison — Both learn from interaction. AlphaGo also searches at decision time.

<a id="n-vae"></a>

### 2013-12-20 · VAE — Training a probabilistic encoder

**Problem**  How can a latent-variable generator learn through a sampling step?

**Contribution**  Reparameterization separates random noise from learned parameters so reconstruction gradients can reach the encoder.

The variational objective balances reconstruction with a constraint on the approximate posterior. This makes sampling from the prior more useful at generation time.

- **Strength**  Supports encoding, sampling and interpolation.
- **Limitation**  A strong bottleneck can smooth away details.
- **Use case**  Study compression and latent-space editing.

**Sources**

- **Primary** · Paper · [Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114) · Diederik P Kingma et al. · 2013-12-20

<details><summary>Quick check · Why constrain the latent distribution?</summary>

Accurate reconstruction alone cannot ensure that a sample from the prior lands in familiar decoder territory.

</details>

**Earlier work**

- [EM](#n-em) · Comparison — Compare iterative latent variable estimation with learning an approximate posterior.

**Later work**

- [Latent diffusion](#n-ldm) · Uses — An autoencoder compresses images. One variant uses KL regularization.
- [GAN](#n-gan) · Comparison — Compare reconstruction and distribution constraints with feedback from a discriminator.

<a id="n-gan"></a>

### 2014-06-10 · GAN — Learning a signal for realism

**Problem**  How can a generator learn image realism without a hand-written score?

**Contribution**  A generator proposes examples and a discriminator learns to distinguish generated examples from real ones.

Alternating updates turn the discriminator into a learning signal. Realistic samples can coexist with mode collapse, where the generator covers only a small part of the data distribution.

- **Strength**  A learned discriminator can reward fine detail.
- **Limitation**  Training can oscillate or collapse to a few outputs.
- **Use case**  Synthesize images where visual fidelity matters.

**Sources**

- **Primary** · Paper · [Generative Adversarial Networks](https://arxiv.org/abs/1406.2661) · Ian J. Goodfellow et al. · 2014-06-10

<details><summary>Quick check · Do a few attractive samples prove the generator is good?</summary>

Check diversity, coverage and possible copies of training examples as well.

</details>

**Earlier work**

- [VAE](#n-vae) · Comparison — Compare reconstruction and distribution constraints with feedback from a discriminator.

**Later work**

- [DDPM](#n-ddpm) · Comparison — Compare discriminator feedback with a sequence of denoising targets.
- [Multi-agent teams](#n-roles) · Comparison — Both separate generation from evaluation, but agent iteration has a different training setup.

<a id="n-att"></a>

### 2014-09-01 · Attention — Reading the relevant parts of a sentence

**Problem**  How can translation retain details from long inputs?

**Contribution**  At each translation step, the decoder weights source positions to gather the information it needs.

Bahdanau and colleagues learned soft alignment instead of compressing every detail into one vector. Their model still used recurrent layers.

- **Strength**  Each step can revisit relevant positions.
- **Limitation**  Weights alone do not explain causality.
- **Use case**  Align words or condition one sequence on another.

**Sources**

- **Primary** · Paper · [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473) · Dzmitry Bahdanau et al. · 2014-09-01
- Blog · [Attention and Augmented Recurrent Neural Networks](https://distill.pub/2016/augmented-rnns/) · Chris Olah, Shan Carter · 2016

<details><summary>Quick check · How does this differ from self-attention?</summary>

Translation queries read a separate source sequence. Self-attention draws queries, keys and values from the same representation.

</details>

**Earlier work**

- [LSTM](#n-lstm) · Comparison — Limited recurrent memory motivates reading multiple source positions dynamically.

**Later work**

- [Transformer](#n-tr) · Extends — Dynamic source alignment leads to self-attention between positions within a sequence.

Further reading · [Seq2Seq](#n-seq)

<a id="n-seq"></a>

### 2014-09-10 · Seq2Seq — Mapping one sequence to another

**Problem**  How can a model handle input and output sequences of different lengths?

**Contribution**  An LSTM encoder reads a variable-length input and a decoder generates a variable-length output.

The original encoder summarized its input in a fixed-dimensional vector. Comparing this paper with contemporary attention work reveals the information bottleneck.

- **Strength**  The encoder and decoder have reusable roles.
- **Limitation**  A fixed summary can lose details and recurrence limits parallelism.
- **Use case**  Explore translation and short sequence conversion.

**Sources**

- **Primary** · Paper · [Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215) · Ilya Sutskever et al. · 2014-09-10

<details><summary>Quick check · Must both sequences have the same length?</summary>

No. The decoder can continue until it emits a stop token or reaches a limit.

</details>

**Earlier work**

- [LSTM](#n-lstm) · Uses — Stacked LSTMs encode the input and generate the output.

**Later work**

- [Transformer](#n-tr) · Extends — Keep the encoder and decoder roles and replace recurrence with attention.

Further reading · [Attention](#n-att)

<a id="n-adam"></a>

### 2014-12-22 · Adam — Adjusting step sizes by parameter

**Problem**  How can one optimizer cope with different gradient scales and noise levels?

**Contribution**  Adam tracks moving averages of gradients and squared gradients to scale each update.

The first estimate smooths direction and the second adjusts scale. Bias correction compensates for initializing both at zero. Learning rates still need attention.

- **Strength**  Adapts the update scale for each parameter.
- **Limitation**  Extra optimizer states consume memory.
- **Use case**  Train networks with heterogeneous gradients.

**Sources**

- **Primary** · Paper · [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980) · Diederik P. Kingma et al. · 2014-12-22

<details><summary>Quick check · Does Adam replace backpropagation?</summary>

No. Backpropagation computes gradients. Adam turns them into parameter updates.

</details>

**Earlier work**

- [Backpropagation](#n-bp) · Uses — Backpropagation computes gradients. Adam tracks their moving statistics to update weights.

**Later work**

- [Transformer](#n-tr) · Uses — The original Transformer trains with Adam and learning-rate warmup.

Further reading · [ResNet](#n-res)

<a id="n-res"></a>

### 2015-12-10 · ResNet — Learning changes to an input

**Problem**  Why can adding more layers increase training error?

**Contribution**  A shortcut adds the input to a learned residual, making very deep networks easier to optimize.

A residual branch can approach zero when copying the input is useful. Short paths also help gradients flow. Transformer blocks use a related design.

- **Strength**  Shortcuts preserve information through deep stacks.
- **Limitation**  Depth still costs compute and shape changes need projections.
- **Use case**  Build deep vision backbones and attention blocks.

**Sources**

- **Primary** · Paper · [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385) · Kaiming He et al. · 2015-12-10

<details><summary>Quick check · What happens if the residual branch returns zero?</summary>

With an identity shortcut, the block returns its input unchanged.

</details>

**Earlier work**

- [AlexNet](#n-alex) · Extends — Shortcuts ease optimization as convolutional networks grow deeper.
- [Backpropagation](#n-bp) · Comparison — Residual shortcuts provide shorter paths for gradients.
- [ImageNet](#n-img) · Evaluation — The same recognition task measures the benefits of deeper residual networks.

**Later work**

- [Transformer](#n-tr) · Uses — Residual connections surround attention and feed-forward sublayers.
- [CLIP](#n-clip) · Uses — One family of CLIP image encoders uses modified ResNets.

<a id="n-go"></a>

### 2016-01 · AlphaGo — Combining learned estimates with tree search

**Problem**  How can search prioritize moves in a vast game tree?

**Contribution**  Policy networks recommend moves and value networks estimate outcomes. Tree search checks promising alternatives.

The 2016 system learned from expert games and self-play. Separate training from the extra search performed while choosing each move.

- **Strength**  Learned estimates concentrate search effort.
- **Limitation**  Training and search require substantial simulation.
- **Use case**  Plan in games with known rules.

**Sources**

- **Primary** · Paper · [Mastering the Game of Go with Deep Neural Networks and Tree Search](https://www.nature.com/articles/nature16961) · David Silver et al. · 2016-01

<details><summary>Quick check · What do policy and value networks predict?</summary>

A policy gives preferences over moves. A value estimates the outcome from a position.

</details>

**Earlier work**

- [Q-learning](#n-q) · Comparison — Compare choosing by action value with combining policy, value and search.
- [Deep Blue](#n-blue) · Comparison — Compare handcrafted position scores with learned policy and value estimates in search.
- [DQN](#n-dqn) · Comparison — Both learn from interaction. AlphaGo also searches at decision time.

**Later work**

- [AlphaZero](#n-zero) · Extends — Keep networks and tree search while learning from rules and self-play alone.
- [Test-time compute](#n-ttc) · Comparison — Searching before a move and verifying before an answer both spend compute at decision time.

<a id="n-xgb"></a>

### 2016-03-09 · XGBoost — Correcting predictions in stages

**Problem**  How can boosting scale to large sparse tables?

**Contribution**  Each new tree uses loss information to correct the ensemble’s current predictions.

XGBoost combines a regularized objective, second-order statistics, efficient split search and sparse data handling.

- **Strength**  Captures complex interactions through successive corrections.
- **Limitation**  Depth, learning rate and stopping time need validation.
- **Use case**  Model structured data and compare feature sets.

**Sources**

- **Primary** · Paper · [XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754) · Tianqi Chen et al. · 2016-03-09

<details><summary>Quick check · Can all boosted trees train independently like a random forest?</summary>

No. Later trees depend on earlier predictions, although split search within a round can be parallel.

</details>

**Earlier work**

- [Decision trees](#n-tree) · Uses — Each successive tree corrects errors in the current predictions.
- [Random forests](#n-rf) · Comparison — Compare independent votes with sequential corrections.

**Later work**

- [TabPFN](#n-tab) · Comparison — Compare boosted trees and in-context prediction on the same data splits.

<a id="n-gcn"></a>

### 2016-09-09 · GCN — Aggregating neighbors on a graph

**Problem**  How can connectivity help classify nodes when few labels are available?

**Contribution**  A graph convolutional network mixes a node’s features with those of its neighbors using normalized connectivity.

Stacked layers extend the range of information propagation. The graph specifies neighbors, unlike the regular grid of a conventional image.

- **Strength**  Uses local structure to share information.
- **Limitation**  Poor edges mislead propagation and deep stacks may oversmooth.
- **Use case**  Classify nodes in citation and social graphs.

**Sources**

- **Primary** · Paper · [Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907) · Thomas N. Kipf et al. · 2016-09-09

<details><summary>Quick check · How far can a two-layer one-hop GCN reach?</summary>

At most two edges from a node.

</details>

**Earlier work**

- [LeNet-5](#n-lenet) · Comparison — Move from local aggregation on a pixel grid to aggregation over graph neighbors.

**Later work**

- [Transformer](#n-tr) · Comparison — Compare aggregation along fixed edges with attention that learns weights between positions.

<a id="era-3"></a>

## 2017–2020 · Transformers and pretraining

Attention changed sequence processing. Pretraining, retrieval and examples in context became complementary tools.

<a id="n-moe"></a>

### 2017-01-23 · Sparse MoE — Increasing capacity selectively

**Problem**  How can a network grow without running every parameter on every input?

**Contribution**  A learned gate activates a few expert subnetworks for each input.

Expert roles emerge during training. Load balancing, communication between devices and storing inactive weights all matter at deployment.

- **Strength**  Total capacity can grow faster than active computation.
- **Limitation**  Routing imbalance and communication can limit gains.
- **Use case**  Train distributed models with large capacity.

**Sources**

- **Primary** · Paper · [Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538) · Noam Shazeer et al. · 2017-01-23

<details><summary>Quick check · If only two experts run, do you need to store only two?</summary>

Usually all weights must be available because later inputs may call different experts.

</details>

**Later work**

- [Switch Transformer](#n-switch) · Extends — Simplify sparse routing to select a single expert for each token.
- [Mixtral](#n-mix) · Uses — Select two of eight feed-forward experts per token at each expert layer.
- [DeepSeek-V3](#n-v3) · Uses — Sparse experts increase total capacity while limiting active computation per token.
- [GPT-5](#n-five) · Comparison — Compare token routing inside a layer with routing requests across a system.

<a id="n-tr"></a>

### 2017-06-12 · Transformer — Connecting sequence positions directly

**Problem**  Recurrent networks train sequentially and pass distant information through many steps.

**Contribution**  Multi-head attention lets each position read relevant information from other visible positions.

The original translation model used positional encodings, attention and position-wise feedforward layers. Training can process positions in parallel, while autoregressive generation still proceeds token by token.

- **Strength**  Shorter paths between distant tokens and parallel training.
- **Limitation**  Dense attention scales quadratically in sequence length.
- **Use case**  Translate text, pretrain language models and process images as sequences.

**Sources**

- **Primary** · Paper · [Attention Is All You Need](https://arxiv.org/abs/1706.03762) · Ashish Vaswani et al. · 2017-06-12
- Tutorial · [Transformer Architecture and Implementation (Chinese)](https://zh.d2l.ai/chapter_attention-mechanisms/transformer.html) · Dive into Deep Learning
- Blog · [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) · Jay Alammar · 2018
- Blog · [Transformer: A Novel Neural Network Architecture for Language Understanding](https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/) · Google Research · 2017

<details><summary>Quick check · Why does GPT use a causal mask?</summary>

It hides future tokens during training so prediction uses only information available at generation time.

</details>

**Earlier work**

- [Attention](#n-att) · Extends — Dynamic source alignment leads to self-attention between positions within a sequence.
- [Seq2Seq](#n-seq) · Extends — Keep the encoder and decoder roles and replace recurrence with attention.
- [Adam](#n-adam) · Uses — The original Transformer trains with Adam and learning-rate warmup.
- [ResNet](#n-res) · Uses — Residual connections surround attention and feed-forward sublayers.
- [GCN](#n-gcn) · Comparison — Compare aggregation along fixed edges with attention that learns weights between positions.

**Later work**

- [GPT](#n-gpt) · Uses — Use a causally masked decoder for autoregressive pretraining on general text.
- [BERT](#n-bert) · Uses — Use a bidirectional Transformer encoder to learn contextual representations.
- [ViT](#n-vit) · Uses — Treat image patches as tokens for a Transformer encoder.
- [Switch Transformer](#n-switch) · Extends — Replace dense feed-forward layers with sparsely routed experts.
- [LoRA](#n-lora) · Uses — Freeze pretrained weights and add low-rank updates to projections such as attention matrices.
- [AlphaFold2](#n-af) · Uses — Attention updates sequence and pair representations.
- [FlashAttention](#n-flash) · Extends — Reorder exact attention to reduce transfers of intermediate results to and from GPU memory.
- [PagedAttention](#n-paged) · Uses — Allocate the attention key-value cache in blocks during generation.
- [Mamba](#n-mamba) · Comparison — Compare direct access to past tokens with history retained in selective states.

<a id="n-pref"></a>

### 2017-06-12 · Human preferences — Learning from comparisons

**Problem**  How can people specify goals that resist a precise reward function?

**Contribution**  People choose between behavior clips. A reward predictor learns from these preferences and guides policy training.

Many tasks are easier to judge than to score explicitly. Later language-model alignment uses a similar principle.

- **Strength**  Relative judgments can capture subtle preferences.
- **Limitation**  Labels cost time and learned rewards can be misleading.
- **Use case**  Train agents when examples are easier to compare than score.

**Sources**

- **Primary** · Paper · [Deep reinforcement learning from human preferences](https://arxiv.org/abs/1706.03741) · Paul Christiano et al. · 2017-06-12

<details><summary>Quick check · What if the learned reward misses an important requirement?</summary>

A policy can exploit the proxy and earn a high score while missing the goal. Independent checks still matter.

</details>

**Earlier work**

- [REINFORCE](#n-rein) · Comparison — Human preferences can supply the reward signal needed for a policy gradient.

**Later work**

- [InstructGPT](#n-instruct) · Uses — Rank candidate responses, fit a reward model and optimize the generation policy.
- [Constitutional AI](#n-cai) · Extends — A model supplies some preference feedback by applying written principles.
- [DPO](#n-dpo) · Uses — Learn the policy directly from preferred and rejected answers.

Further reading · [PPO](#n-ppo)

<a id="n-ppo"></a>

### 2017-07-20 · PPO — Controlling policy changes

**Problem**  How can learning avoid destabilizing a useful policy?

**Contribution**  A clipped objective limits the extra benefit of making large changes to sampled action probabilities.

The probability ratio compares new and old policies. The sign of the advantage determines when clipping removes an incentive to move farther. Other actions can still change substantially.

- **Strength**  Moderates incentives for excessively large updates.
- **Limitation**  Typically requires repeated sampling and a value estimator.
- **Use case**  Optimize policies in interactive environments.

**Sources**

- **Primary** · Paper · [Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347) · John Schulman et al. · 2017-07-20
- Tutorial · [Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) · OpenAI Spinning Up

<details><summary>Quick check · Is PPO the same as RLHF?</summary>

RLHF describes feedback and training. PPO is one algorithm that can optimize the policy within it.

</details>

**Earlier work**

- [REINFORCE](#n-rein) · Extends — Add a policy probability ratio and a clipped objective to policy gradients.

**Later work**

- [InstructGPT](#n-instruct) · Uses — PPO updates the language model policy using reward model scores.
- [GRPO](#n-grpo) · Extends — Keep clipping and estimate advantages across answers to the same prompt to save critic costs.

<a id="n-zero"></a>

### 2017-12-05 · AlphaZero — Learning from rules and play

**Problem**  Can a game agent learn without human demonstrations?

**Contribution**  A shared approach learns chess, shogi and Go from self-play and search.

Search improves choices during play. Outcomes and search distributions then train the network. This removes the need for expert games in the original AlphaGo pipeline.

- **Strength**  The framework transfers across several board games.
- **Limitation**  Requires known rules and many simulations.
- **Use case**  Explore planning with an accurate simulator.

**Sources**

- **Primary** · Paper · [Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm](https://arxiv.org/abs/1712.01815) · David Silver et al. · 2017-12-05

<details><summary>Quick check · Does starting from scratch mean the rules are unknown?</summary>

No. Legal moves, state transitions and terminal outcomes come from the game rules.

</details>

**Earlier work**

- [AlphaGo](#n-go) · Extends — Keep networks and tree search while learning from rules and self-play alone.

**Later work**

- [AlphaProof](#n-proof) · Comparison — Compare feedback from game outcomes with feedback from formal proof checkers.
- [AlphaEvolve](#n-alphae) · Comparison — Compare how self-play and program search use automatic scoring.

<a id="n-gpt"></a>

### 2018-06-11 · GPT — Sharing language knowledge across tasks

**Problem**  How can tasks with limited labels benefit from abundant text?

**Contribution**  Pretrain a causal Transformer decoder on unlabeled text, then fine-tune it with labeled examples.

Next-token prediction creates its own targets by shifting the text. Task-specific supervision then adapts the shared parameters.

- **Strength**  One pretrained model supports several downstream tasks.
- **Limitation**  The original approach still needs task-specific fine-tuning.
- **Use case**  Study generation and transfer learning.

**Sources**

- Blog · [Improving Language Understanding with Unsupervised Learning](https://openai.com/index/language-unsupervised/) · OpenAI · 2018-06-11
- **Primary** · Paper · [Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf) · Alec Radford et al. · 2018-06

<details><summary>Quick check · Where do pretraining labels come from?</summary>

The next token in the original sequence is the target for the current prefix.

</details>

**Earlier work**

- [Neural language model](#n-bengio) · Extends — Retain next-token prediction and use a decoder with a longer context.
- [Transformer](#n-tr) · Uses — Use a causally masked decoder for autoregressive pretraining on general text.
- [Deep belief nets](#n-dbn) · Comparison — Compare pretraining and adaptation across different objectives and architectures.

**Later work**

- [GPT-2](#n-gpt2) · Extends — Scale autoregressive pretraining and test zero-shot transfer across tasks.

Further reading · [BERT](#n-bert)

<a id="n-bert"></a>

### 2018-10-11 · BERT — Using both sides of a word

**Problem**  How can an encoder use the whole sentence to interpret a word?

**Contribution**  Mask some tokens and train a Transformer encoder to reconstruct them from left and right context.

BERT also used a next-sentence objective. Its contextual representations support classification, sentence-pair reasoning and extractive question answering.

- **Strength**  Both sides help resolve ambiguity.
- **Limitation**  The original encoder is not designed for long-form autoregressive generation.
- **Use case**  Classify text, retrieve documents and extract answers.

**Sources**

- **Primary** · Paper · [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805) · Jacob Devlin et al. · 2018-10-11

<details><summary>Quick check · Can words to the right help fill a gap?</summary>

Yes. BERT sees both sides of the gap, unlike causal next-token prediction.

</details>

**Earlier work**

- [Transformer](#n-tr) · Uses — Use a bidirectional Transformer encoder to learn contextual representations.
- [Word2Vec](#n-word) · Comparison — Replace one fixed vector per word with representations that depend on both sides.

**Later work**

- [RAG](#n-rag) · Uses — The original dense retriever uses BERT-based question and document encoders.

Further reading · [GPT](#n-gpt)

<a id="n-gpt2"></a>

### 2019-02-14 · GPT-2 — Turning tasks into text continuation

**Problem**  Can a model attempt a new task without another round of fine-tuning?

**Contribution**  A larger language model can attempt some new tasks by continuing a carefully chosen text prefix.

Questions, translations and summaries can all be expressed as text. Prompt design and the training distribution influence how well this works.

- **Strength**  Reduces task-specific setup.
- **Limitation**  Performance and formatting can be sensitive to the prompt.
- **Use case**  Prototype generation and zero-shot transfer.

**Sources**

- Blog · [Better Language Models and Their Implications](https://openai.com/index/better-language-models/) · OpenAI · 2019-02-14
- **Primary** · Paper · [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf) · Alec Radford et al. · 2019-02

<details><summary>Quick check · Does zero-shot mean the model has never seen relevant knowledge?</summary>

No. It means the evaluation prompt gives no worked examples of the task.

</details>

**Earlier work**

- [GPT](#n-gpt) · Extends — Scale autoregressive pretraining and test zero-shot transfer across tasks.

**Later work**

- [GPT-3](#n-gpt3) · Extends — Scale generative pretraining and supply examples in the prompt.

<a id="n-scale"></a>

### 2020-01-23 · Scaling laws — Estimating returns from scale

**Problem**  How should researchers estimate the value of extra data, parameters and compute?

**Contribution**  Controlled experiments connect language-model loss to parameter count, data and training compute.

Kaplan and colleagues measured empirical trends over a particular range. A different training recipe or data distribution can change the useful range of an extrapolation.

- **Strength**  Provides a quantitative basis for resource planning.
- **Limitation**  Extrapolations can fail outside the measured range.
- **Use case**  Plan pretraining budgets and scaling experiments.

**Sources**

- **Primary** · Paper · [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) · Jared Kaplan et al. · 2020-01-23

<details><summary>Quick check · Can a loss trend directly predict a coding pass rate?</summary>

No. The downstream metric also depends on the task, prompts and evaluation protocol.

</details>

**Later work**

- [Chinchilla](#n-chin) · Extends — Reestimate how to split a fixed compute budget between parameters and training tokens.
- [GPT-3](#n-gpt3) · Comparison — Read few-shot results across model sizes alongside loss scaling trends.
- [Test-time compute](#n-ttc) · Comparison — Compare spending more during training with spending more on a particular question.

<a id="n-rag"></a>

### 2020-05-22 · RAG — Giving generation access to external evidence

**Problem**  How can a system update knowledge and make its evidence easier to check?

**Contribution**  Retrieve relevant passages from an external index, then generate an answer conditioned on that evidence.

The original system combined a parametric generator with a document index. Check whether retrieval found the right source and whether the answer actually follows it.

- **Strength**  Documents can be updated independently of model weights.
- **Limitation**  Missing or stale evidence can still yield incorrect answers.
- **Use case**  Answer questions about changing documentation.

**Sources**

- **Primary** · Paper · [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) · Patrick Lewis et al. · 2020-05-22

<details><summary>Quick check · What should you inspect first when the answer exists but the system gets it wrong?</summary>

Inspect the retrieved passages. Improve recall if evidence is missing, then check generation if it is present.

</details>

**Earlier work**

- [BERT](#n-bert) · Uses — The original dense retriever uses BERT-based question and document encoders.
- [Nearest neighbors](#n-knn) · Comparison — Both find similar items. RAG retrieves documents to inform an answer.
- [Watson](#n-watson) · Comparison — Compare ranking answer candidates with generating an answer from retrieved evidence.
- [Word2Vec](#n-word) · Comparison — Vector similarity helps explain how retrieval matches questions to documents.

**Later work**

- [Context engineering](#n-ctx) · Uses — Retrieve information on demand to make better use of a limited context window.
- [ReAct](#n-react) · Comparison — RAG supplies evidence. ReAct also decides when to act and how to use observations.

<a id="n-gpt3"></a>

### 2020-05-28 · GPT-3 — Teaching a task in the prompt

**Problem**  How can examples clarify the task when a zero-shot prompt is ambiguous?

**Contribution**  Supply instructions, a few input-output examples and a new question without updating weights at inference time.

Few-shot prompting lowers the cost of trying new tasks. Example order, wording and model scale become experimental variables.

- **Strength**  Switch tasks without retraining the model.
- **Limitation**  Examples consume context and their order can affect results.
- **Use case**  Prototype classification, extraction and code prompts.

**Sources**

- **Primary** · Paper · [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) · Tom B. Brown et al. · 2020-05-28

<details><summary>Quick check · Is giving three examples in a conversation fine-tuning?</summary>

No. Demonstrations change the input. Fine-tuning changes parameters through training.

</details>

**Earlier work**

- [GPT-2](#n-gpt2) · Extends — Scale generative pretraining and supply examples in the prompt.
- [Scaling laws](#n-scale) · Comparison — Read few-shot results across model sizes alongside loss scaling trends.

**Later work**

- [LoRA](#n-lora) · Uses — The LoRA paper tests low-rank adaptation on models including GPT-3.
- [CoT](#n-cot) · Uses — Add intermediate steps to few-shot examples to test multistep reasoning.
- [InstructGPT](#n-instruct) · Uses — Add demonstration tuning and preference optimization to GPT-3 family models.
- [HumanEval](#n-humaneval) · Comparison — Move from completing text to testing generated functions with unit tests.
- [Foundation models](#n-fm) · Comparison — Large-scale pretraining and few-shot adaptation illustrate the foundation model concept.

<a id="n-ddpm"></a>

### 2020-06-19 · DDPM — Generating images through many small steps

**Problem**  How can a model learn to turn random noise into a structured image?

**Contribution**  Train a network to predict noise at different corruption levels, then progressively denoise a random sample.

A controlled forward process supplies noisy examples. The learned reverse process breaks a difficult generation problem into simpler steps.

- **Strength**  The learning target is simple and controllable.
- **Limitation**  Repeated network evaluations slow sampling.
- **Use case**  Generate diverse images when multiple sampling steps are affordable.

**Sources**

- **Primary** · Paper · [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239) · Jonathan Ho et al. · 2020-06-19

<details><summary>Quick check · Who labels the training noise?</summary>

The program samples and records the noise itself.

</details>

**Earlier work**

- [GAN](#n-gan) · Comparison — Compare discriminator feedback with a sequence of denoising targets.

**Later work**

- [Latent diffusion](#n-ldm) · Extends — Move iterative denoising from pixels into a compressed representation.

Further reading · [VAE](#n-vae)

<a id="n-mmlu"></a>

### 2020-09-07 · MMLU — Measuring performance across subjects

**Problem**  How broad is a language model’s knowledge beyond a single task?

**Contribution**  Multiple-choice questions across 57 subjects put varied knowledge tasks into one evaluation format.

An overall score helps comparison but can hide gaps between subjects. Closed choices do not test sustained tool use or repository editing.

- **Strength**  A shared format supports subject-by-subject analysis.
- **Limitation**  Public questions can overlap with training data.
- **Use case**  Compare knowledge profiles and diagnose weak subjects.

**Sources**

- **Primary** · Paper · [Measuring Massive Multitask Language Understanding](https://arxiv.org/abs/2009.03300) · Dan Hendrycks et al. · 2020-09-07

<details><summary>Quick check · Can equal aggregate scores mask different skills?</summary>

Yes. Inspect subject-level results, sample counts, prompts and tool access.

</details>

**Earlier work**

- [Turing test](#n-turing) · Comparison — Compare conversational judgment with scoring against an answer key.

**Later work**

- [HumanEval](#n-humaneval) · Comparison — Compare multiple-choice scoring with executing programs to check behavior.
- [GPT-4](#n-gpt4) · Evaluation — The GPT-4 report uses MMLU to assess knowledge across disciplines.

Further reading · [SWE-bench](#n-swe)

<a id="n-vit"></a>

### 2020-10-22 · ViT — Reading images as token sequences

**Problem**  How can a sequence architecture accept a two-dimensional image?

**Contribution**  Split an image into patches, project each to a vector, add positions and run a Transformer encoder.

Global attention can connect distant patches from the first layer. Smaller patches yield longer sequences and higher attention costs.

- **Strength**  Direct connections between distant image regions.
- **Limitation**  Training and attention can be expensive.
- **Use case**  Pretrain visual encoders and build multimodal models.

**Sources**

- **Primary** · Paper · [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929) · Alexey Dosovitskiy et al. · 2020-10-22

<details><summary>Quick check · How many 16 × 16 patches cover a 224 × 224 image?</summary>

14 × 14 gives 196 patches before any classification token.

</details>

**Earlier work**

- [Transformer](#n-tr) · Uses — Treat image patches as tokens for a Transformer encoder.
- [ImageNet](#n-img) · Evaluation — Classification results allow comparison between vision Transformers and convolutional networks.
- [AlexNet](#n-alex) · Comparison — Contrast local convolutional filters with global attention over patches.

**Later work**

- [CLIP](#n-clip) · Uses — One CLIP variant trains a ViT image encoder alongside a text encoder.
- [Sora](#n-sora) · Comparison — Extend spatial patches to patches that also span time.

<a id="era-4"></a>

## 2021–2022 · Generation and instruction alignment

Models learned to connect images with language, follow instructions and use feedback from the environment to decide what to do next.

<a id="n-switch"></a>

### 2021-01-11 · Switch Transformer — Choosing one expert per token

**Problem**  How can a sparse model reduce communication and scheduling costs?

**Contribution**  Switch routes each token to one feedforward expert to simplify sparse computation.

Different tokens may follow different paths in the same layer. Capacity limits and load balancing prevent popular experts from becoming bottlenecks.

- **Strength**  One expert call per token simplifies routing.
- **Limitation**  Unbalanced assignments can overload experts.
- **Use case**  Scale sparse language models with constrained per-token compute.

**Sources**

- **Primary** · Paper · [Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity](https://arxiv.org/abs/2101.03961) · William Fedus et al. · 2021-01-11

<details><summary>Quick check · Must consecutive tokens use the same expert?</summary>

No. The router uses the current representation of each token.

</details>

**Earlier work**

- [Sparse MoE](#n-moe) · Extends — Simplify sparse routing to select a single expert for each token.
- [Transformer](#n-tr) · Extends — Replace dense feed-forward layers with sparsely routed experts.

**Later work**

- [Mixtral](#n-mix) · Comparison — Compare routing a token to one expert with routing it to two.

<a id="n-clip"></a>

### 2021-02-26 · CLIP — A shared space for images and words

**Problem**  How can vision systems handle categories beyond a fixed label list?

**Contribution**  Contrastive training brings matching images and descriptions together and separates mismatches.

Encode an image and several candidate descriptions, then compare similarities. Text descriptions allow zero-shot classification of new categories.

- **Strength**  New categories can be described in words.
- **Limitation**  Prompt wording and background correlations influence scores.
- **Use case**  Search images with text or build a visual encoder.

**Sources**

- **Primary** · Paper · [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020) · Alec Radford et al. · 2021-02-26

<details><summary>Quick check · Can the original CLIP directly write a caption?</summary>

It can rank candidate captions. Free-form writing needs a generator.

</details>

**Earlier work**

- [ResNet](#n-res) · Uses — One family of CLIP image encoders uses modified ResNets.
- [ViT](#n-vit) · Uses — One CLIP variant trains a ViT image encoder alongside a text encoder.

**Later work**

- [LLaVA](#n-llava) · Uses — Feed image features from a CLIP vision encoder into a language model.
- [Foundation models](#n-fm) · Comparison — Transferable image and text representations illustrate reuse across tasks.
- [Latent diffusion](#n-ldm) · Comparison — Compare image-text similarity with text conditioning during denoising.

<a id="n-lora"></a>

### 2021-06-17 · LoRA — Adapting a model with fewer parameters

**Problem**  How can several tasks share one large model without storing full copies?

**Contribution**  Freeze the original weights and train two smaller matrices whose product represents an update.

Many adaptations can be expressed in a low-dimensional subspace. Compatible updates can be merged into a linear layer for inference.

- **Strength**  Small adapters reduce training and storage costs.
- **Limitation**  The base model still occupies memory and rank limits flexibility.
- **Use case**  Adapt one model to several domains.

**Sources**

- **Primary** · Paper · [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) · Edward J. Hu et al. · 2021-06-17

<details><summary>Quick check · How many parameters does rank 8 add to a 1,000 × 1,000 matrix?</summary>

Ignoring bias, 1,000 × 8 + 8 × 1,000 = 16,000, or 1.6% of the original size.

</details>

**Earlier work**

- [Transformer](#n-tr) · Uses — Freeze pretrained weights and add low-rank updates to projections such as attention matrices.
- [GPT-3](#n-gpt3) · Uses — The LoRA paper tests low-rank adaptation on models including GPT-3.

**Later work**

- [QLoRA](#n-qlora) · Extends — Quantize frozen base weights to save memory while training low-rank adapters.

<a id="n-af"></a>

### 2021-07 · AlphaFold2 — Bringing geometry into scientific prediction

**Problem**  How can distant positions in a sequence be modeled jointly in three dimensions?

**Contribution**  The 2021 paper combines sequence relationships, pairwise representations and geometry in a structure prediction model.

This case shows how domain constraints and learned representations can coexist. Confidence can vary across different parts of a prediction.

- **Strength**  Integrates structural constraints and local confidence estimates.
- **Limitation**  Predictions still depend on input quality and training coverage.
- **Use case**  Study attention, geometric priors and scientific validation.

**Sources**

- **Primary** · Paper · [Highly Accurate Protein Structure Prediction with AlphaFold](https://www.nature.com/articles/s41586-021-03819-2) · John Jumper et al. · 2021-07

<details><summary>Quick check · Does success on one scientific task establish general scientific ability?</summary>

No. Examine scope, data distribution, calibration and independent validation.

</details>

**Earlier work**

- [Transformer](#n-tr) · Uses — Attention updates sequence and pair representations.

Further reading · [AlphaEvolve](#n-alphae)

<a id="n-humaneval"></a>

### 2021-07-07 · HumanEval — Checking generated functions by execution

**Problem**  How can an evaluator accept different programs that implement the same behavior?

**Contribution**  The Codex paper introduced HumanEval to check generated function implementations with tests.

A model completes a function from a signature and description. The pass@k metric estimates the probability that at least one of k sampled candidates passes.

- **Strength**  Execution rewards functional correctness.
- **Limitation**  Small functions and finite tests miss repository-wide constraints.
- **Use case**  Compare code completion systems at fixed budgets.

**Sources**

- **Primary** · Paper · [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374) · Mark Chen et al. · 2021-07-07

<details><summary>Quick check · Can pass@10 be compared directly with pass@1?</summary>

No. Match the sampling budget, tests and statistical procedure.

</details>

**Earlier work**

- [GPT-3](#n-gpt3) · Comparison — Move from completing text to testing generated functions with unit tests.
- [MMLU](#n-mmlu) · Comparison — Compare multiple-choice scoring with executing programs to check behavior.

**Later work**

- [SWE-bench](#n-swe) · Comparison — Move from completing one function to fixing real issues across a repository.
- [RLVR](#n-rlvr) · Comparison — Unit tests can score solutions and supply verifiable training rewards.
- [Codex agent](#n-codex) · Comparison — Compare the original Codex code model with a later system that works in an environment.

<a id="n-fm"></a>

### 2021-08-16 · Foundation models — One pretrained base for many tasks

**Problem**  How should researchers evaluate the benefits and risks of shared pretraining?

**Contribution**  The Stanford report describes broadly trained models that can be adapted to many downstream applications.

Sharing a base can reduce duplicated training. It also lets weaknesses and biases propagate across products that rely on the same model.

- **Strength**  Connects pretraining, adaptation and deployment decisions.
- **Limitation**  The framework alone cannot predict downstream performance.
- **Use case**  Compare a shared backbone with specialized models.

**Sources**

- **Primary** · Paper · [On the Opportunities and Risks of Foundation Models](https://arxiv.org/abs/2108.07258) · Rishi Bommasani et al. · 2021-08-16

<details><summary>Quick check · Must a foundation model process language?</summary>

No. Vision, speech and tabular data can also support general-purpose pretraining.

</details>

**Earlier work**

- [GPT-3](#n-gpt3) · Comparison — Large-scale pretraining and few-shot adaptation illustrate the foundation model concept.
- [CLIP](#n-clip) · Comparison — Transferable image and text representations illustrate reuse across tasks.

**Later work**

- [TabPFN](#n-tab) · Uses — Transfer pretraining and adaptation to prediction on small tables.

<a id="n-ldm"></a>

### 2021-12-20 · Latent diffusion — Denoising a compressed image representation

**Problem**  How can high-resolution generation avoid repeated pixel-space computation?

**Contribution**  Encode an image, diffuse and denoise its compressed representation, then decode it back into pixels.

Cross-attention can inject conditions such as text. This architecture helps explain how Stable Diffusion works.

- **Strength**  Smaller representations reduce each denoising step’s cost.
- **Limitation**  Compression and sampling speed still constrain quality.
- **Use case**  Generate or edit high-resolution images from text.

**Sources**

- **Primary** · Paper · [High-Resolution Image Synthesis with Latent Diffusion Models](https://arxiv.org/abs/2112.10752) · Robin Rombach et al. · 2021-12-20

<details><summary>Quick check · Does more compression always help?</summary>

No. It saves compute but can discard detail that the decoder cannot recover.

</details>

**Earlier work**

- [VAE](#n-vae) · Uses — An autoencoder compresses images. One variant uses KL regularization.
- [DDPM](#n-ddpm) · Extends — Move iterative denoising from pixels into a compressed representation.
- [CLIP](#n-clip) · Comparison — Compare image-text similarity with text conditioning during denoising.

**Later work**

- [Sora](#n-sora) · Extends — Extend diffusion to video using compressed space-time representations.

<a id="n-cot"></a>

### 2022-01-28 · CoT — Demonstrating intermediate steps

**Problem**  Answer-only examples can leave a model guessing how to solve a multistep task.

**Contribution**  Few-shot examples include intermediate reasoning, showing how to decompose a multistep problem.

The paper found gains on arithmetic, common-sense and symbolic tasks in some large models. An articulate explanation can still contain errors and needs independent verification.

- **Strength**  Task decomposition can be prompted without parameter updates.
- **Limitation**  Reasoning can be wrong and a prompt alone cannot fetch new evidence.
- **Use case**  Solve multistep tasks with sufficient inputs and checkable answers.

**Sources**

- **Primary** · Paper · [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903) · Jason Wei et al. · 2022-01-28

<details><summary>Quick check · How does CoT differ from ReAct?</summary>

CoT demonstrates intermediate reasoning. ReAct also takes actions and changes course after new observations.

</details>

**Earlier work**

- [GPT-3](#n-gpt3) · Uses — Add intermediate steps to few-shot examples to test multistep reasoning.

**Later work**

- [ReAct](#n-react) · Extends — Interleave reasoning with actions and let the resulting observations guide the next step.
- [Test-time compute](#n-ttc) · Comparison — Move from one reasoning trace to budgeting for generation, verification and revision.

<a id="n-instruct"></a>

### 2022-03-04 · InstructGPT — Learning to follow instructions

**Problem**  How can next-token predictors learn to carry out user requests?

**Contribution**  Fine-tune on demonstrations, learn a reward model from preferences and optimize the policy using PPO.

The classic RLHF pipeline constrains the policy against a reference model. Preferences reflect particular annotators and instructions.

- **Strength**  Combines demonstrations with comparative judgments.
- **Limitation**  Requires human labels and an online training pipeline.
- **Use case**  Align assistants with open-ended user preferences.

**Sources**

- **Primary** · Paper · [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) · Long Ouyang et al. · 2022-03-04

<details><summary>Quick check · Is a high reward score a factual confidence estimate?</summary>

No. It reflects a learned preference. Check accuracy against independent evidence.

</details>

**Earlier work**

- [Human preferences](#n-pref) · Uses — Rank candidate responses, fit a reward model and optimize the generation policy.
- [PPO](#n-ppo) · Uses — PPO updates the language model policy using reward model scores.
- [GPT-3](#n-gpt3) · Uses — Add demonstration tuning and preference optimization to GPT-3 family models.

**Later work**

- [ChatGPT](#n-chat) · Extends — Adapt demonstration and feedback training for multiturn conversations.
- [Constitutional AI](#n-cai) · Comparison — Compare human preferences with AI feedback guided by written principles.
- [DPO](#n-dpo) · Comparison — Compare explicit reward modeling and PPO with direct preference optimization.

<a id="n-chin"></a>

### 2022-03-29 · Chinchilla — Balancing parameters and training tokens

**Problem**  When should a team spend its budget on more data instead of more parameters?

**Contribution**  At a fixed training budget, a smaller model trained on more text may outperform a larger undertrained model.

The paper revisited compute-optimal allocation. Useful ratios depend on the training recipe and data. Serving costs matter separately from training costs.

- **Strength**  Quantifies a trade-off between model size and data.
- **Limitation**  Ratios may shift with data quality, objectives and hardware.
- **Use case**  Choose a pretraining budget.

**Sources**

- **Primary** · Paper · [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) · Jordan Hoffmann et al. · 2022-03-29

<details><summary>Quick check · Why can a smaller model win?</summary>

The same budget can expose it to more tokens and lower its loss.

</details>

**Earlier work**

- [Scaling laws](#n-scale) · Extends — Reestimate how to split a fixed compute budget between parameters and training tokens.

**Later work**

- [LLaMA](#n-llama) · Uses — Factor inference costs into model sizing alongside training compute and data.
- [Test-time compute](#n-ttc) · Comparison — Compare the costs of more training tokens and more reasoning at inference.

<a id="n-flash"></a>

### 2022-05-27 · FlashAttention — Reducing memory traffic

**Problem**  How can attention avoid a memory bandwidth bottleneck on long inputs?

**Contribution**  Tiling and online normalization avoid repeatedly writing the full attention matrix to GPU memory.

The original algorithm computes dense attention with a different schedule. It reduces memory movement and intermediate storage while retaining pairwise attention calculations.

- **Strength**  Reduces intermediate storage while preserving the attention objective.
- **Limitation**  Performance depends on hardware and kernel support.
- **Use case**  Accelerate long-sequence training and attention kernels.

**Sources**

- **Primary** · Paper · [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135) · Tri Dao et al. · 2022-05-27

<details><summary>Quick check · Does faster attention imply linear complexity?</summary>

No. FlashAttention still evaluates all pairs. Its main benefit is more efficient memory access.

</details>

**Earlier work**

- [Transformer](#n-tr) · Extends — Reorder exact attention to reduce transfers of intermediate results to and from GPU memory.

**Later work**

- [PagedAttention](#n-paged) · Comparison — Separate attention memory traffic from cache allocation during serving.
- [DeepSeek-V4](#n-ds4) · Comparison — Compare efficient memory access for exact attention with compression and sparse selection.

Further reading · [Mamba](#n-mamba)

<a id="n-react"></a>

### 2022-10-06 · ReAct — Interleaving reasoning with external actions

**Problem**  Static reasoning cannot obtain fresh evidence or react to unexpected results.

**Contribution**  An agent chooses an action, observes the result and uses that evidence to decide what to do next.

The preprint appeared in 2022 and the paper at ICLR 2023. For a bug fix, an agent might reproduce the failure, read the relevant file, patch it and run the test again.

- **Strength**  Observations can correct the plan and leave an auditable trace.
- **Limitation**  Tool calls cost time and faulty feedback can lead to loops.
- **Use case**  Search, inspect and verify evidence across multiple steps.

**Sources**

- **Primary** · Paper · [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) · Shunyu Yao et al. · 2022-10-06
- Project · [ReAct · Interactive trajectories and code](https://react-lm.github.io/) · Yao et al.
- Tutorial · [Thoughts and the ReAct Approach (Chinese)](https://huggingface.co/learn/agents-course/zh-CN/unit1/thoughts) · Hugging Face Agents Course
- Paper · [ReAct · ICLR 2023 conference paper](https://openreview.net/pdf?id=WE_vluYUL-X) · Shunyu Yao et al. · 2023

<details><summary>Quick check · Does receiving tool output mean the agent is doing reinforcement learning?</summary>

No. ReAct describes an execution loop. Observations can update context without changing any weights.

</details>

**Earlier work**

- [CoT](#n-cot) · Extends — Interleave reasoning with actions and let the resulting observations guide the next step.
- [RAG](#n-rag) · Comparison — RAG supplies evidence. ReAct also decides when to act and how to use observations.

**Later work**

- [Reflexion](#n-reflex) · Uses — Reflect on failed ReAct trajectories and carry lessons into the next attempt.
- [SWE-agent](#n-sweagent) · Uses — Alternate reasoning, commands and observations in a repository using a dedicated editing interface.
- [Toolformer](#n-tool) · Comparison — Compare a prompted action loop with training a model to decide when to call tools.
- [Agent workflows](#n-agent) · Comparison — Use the reasoning and action loop to study how a model selects its next step.

<a id="n-chat"></a>

### 2022-11-30 · ChatGPT — Following instructions over multiple turns

**Problem**  How can a user refine a task across several messages?

**Contribution**  Demonstrations and human feedback helped a conversational assistant respond to follow-ups and corrections.

The original preview used a GPT-3.5 model and adapted human-feedback training to conversation. Distinguish the base model, alignment method and interface.

- **Strength**  Follow-ups can clarify goals and constraints.
- **Limitation**  Fluency does not guarantee accuracy and context is limited.
- **Use case**  Iterate on drafts, questions and requirements.

**Sources**

- **Primary** · Release · [Introducing ChatGPT](https://openai.com/index/chatgpt/) · OpenAI · 2022-11-30

<details><summary>Quick check · If an assistant remembers a correction in a chat, did its weights change?</summary>

The conversation history alone can explain that behavior.

</details>

**Earlier work**

- [InstructGPT](#n-instruct) · Extends — Adapt demonstration and feedback training for multiturn conversations.
- [ELIZA](#n-eliza) · Comparison — Compare how templates and generative chat systems use conversation history.

**Later work**

- [GPT-4](#n-gpt4) · Comparison — Extend text dialogue to tasks that combine images and text.

Further reading · [GPT-3](#n-gpt3)

<a id="n-cai"></a>

### 2022-12-15 · Constitutional AI — Using written principles in alignment

**Problem**  How can alignment scale when individual judgments are expensive?

**Contribution**  Models critique and revise answers using written principles, then generate preference feedback for training.

Self-revision and AI feedback can reduce some repeated human labeling. Choices of principles, judges and data still influence the outcome.

- **Strength**  Principles can be reused and debated.
- **Limitation**  Systematic judging errors can enter the training data.
- **Use case**  Study feedback pipelines with explicit rules and independent audits.

**Sources**

- **Primary** · Paper · [Constitutional AI: Harmlessness from AI Feedback](https://arxiv.org/abs/2212.08073) · Yuntao Bai et al. · 2022-12-15

<details><summary>Quick check · Does using an AI judge remove bias?</summary>

No. Check both the judge and the principles against independent examples and human reviews.

</details>

**Earlier work**

- [Human preferences](#n-pref) · Extends — A model supplies some preference feedback by applying written principles.
- [InstructGPT](#n-instruct) · Comparison — Compare human preferences with AI feedback guided by written principles.

**Later work**

- [Agent evaluations](#n-evals) · Comparison — Model-based graders require independent checks of criteria, bias and consistency.

<a id="era-5"></a>

## 2023–2024 · Tools and reasoning

Coding tasks grew from writing one function to understanding a repository, editing code and verifying the result.

<a id="n-tool"></a>

### 2023-02-09 · Toolformer — Training a model to call tools

**Problem**  How can a model learn tool choice, timing and arguments?

**Contribution**  Propose API calls, filter for results that help predict later text and train on the useful examples.

A few demonstrations seed calls to calculators, retrieval systems and other tools. A reduction in prediction loss is the filtering signal.

- **Strength**  Filtered examples reduce manual demonstrations.
- **Limitation**  Lower text loss does not guarantee task success.
- **Use case**  Study stable tools with easily checked outputs.

**Sources**

- **Primary** · Paper · [Toolformer: Language Models Can Teach Themselves to Use Tools](https://arxiv.org/abs/2302.04761) · Timo Schick et al. · 2023-02-09

<details><summary>Quick check · How is Toolformer different from MCP?</summary>

Toolformer studies when to call tools. MCP defines how applications and tool servers communicate.

</details>

**Earlier work**

- [ReAct](#n-react) · Comparison — Compare a prompted action loop with training a model to decide when to call tools.

**Later work**

- [MCP](#n-mcp) · Comparison — Separate learning when to call a tool from the protocol used to connect it.

<a id="n-llama"></a>

### 2023-02-27 · LLaMA — Training smaller language models longer

**Problem**  How can a model balance training investment with deployment cost?

**Contribution**  LLaMA studied different model sizes trained on extensive publicly available text.

The weights supported subsequent research on instruction tuning, quantization and inference. The first generation had a restricted research license. Access to weights, data and permitted uses are separate questions.

- **Strength**  Researchers can study adaptations of a reusable base.
- **Limitation**  Weight access alone does not reproduce training.
- **Use case**  Compare fine-tuning, compression and local inference.

**Sources**

- **Primary** · Paper · [LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971) · Hugo Touvron et al. · 2023-02-27

<details><summary>Quick check · What should an open-model announcement specify?</summary>

Check the availability of weights, code and data, then read the license.

</details>

**Earlier work**

- [Chinchilla](#n-chin) · Uses — Factor inference costs into model sizing alongside training compute and data.

**Later work**

- [LLaVA](#n-llava) · Uses — The original LLaVA uses a LLaMA-family language model through Vicuna.
- [QLoRA](#n-qlora) · Uses — Train low-rank adapters on quantized LLaMA weights.
- [Qwen3](#n-qwen) · Comparison — Compare training scale, adaptation and licenses across open-weight models.

<a id="n-gpt4"></a>

### 2023-03-15 · GPT-4 — Combining visual and textual evidence

**Problem**  How can a language model answer questions grounded in an image?

**Contribution**  The technical report describes a model that takes images and text and returns text.

It documents evaluations, limitations and safety analysis while withholding many training details. A reported capability and the features initially available in a product can differ.

- **Strength**  Text instructions can refer to visible evidence.
- **Limitation**  Small details and charts still need verification.
- **Use case**  Explore visual question answering and document analysis.

**Sources**

- **Primary** · Paper · [GPT-4 Technical Report](https://arxiv.org/abs/2303.08774) · OpenAI · 2023-03-15

<details><summary>Quick check · Can the results alone reproduce the model?</summary>

No. Inputs, outputs and selected results do not specify the full data, architecture or recipe.

</details>

**Earlier work**

- [MMLU](#n-mmlu) · Evaluation — The GPT-4 report uses MMLU to assess knowledge across disciplines.
- [ChatGPT](#n-chat) · Comparison — Extend text dialogue to tasks that combine images and text.

**Later work**

- [LLaVA](#n-llava) · Uses — The original LLaVA uses GPT-4 to generate instructions from textual descriptions of images.
- [Gemini 3](#n-gem) · Comparison — Trace the move from visual question answering to multimodal input and developer tools.

Further reading · [CLIP](#n-clip)

<a id="n-reflex"></a>

### 2023-03-20 · Reflexion — Carrying mistakes into the next trial

**Problem**  How can an agent avoid repeating the same failure?

**Contribution**  An agent turns feedback into written reflections and reuses them on a later attempt.

The loop separates action, evaluation and reflection. Written memory can change behavior without updating model parameters.

- **Strength**  Lessons can be reused without retraining.
- **Limitation**  Bad reflections can reinforce errors and consume context.
- **Use case**  Retry tasks with clear execution feedback.

**Sources**

- **Primary** · Paper · [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366) · Noah Shinn et al. · 2023-03-20

<details><summary>Quick check · Should every previous reflection stay in context?</summary>

Keep verified causes, constraints and useful fixes. Stale or mistaken reflections can distract the agent.

</details>

**Earlier work**

- [ReAct](#n-react) · Uses — Reflect on failed ReAct trajectories and carry lessons into the next attempt.

**Later work**

- [Context engineering](#n-ctx) · Comparison — Treat written reflections as history and decide what to retain for the next attempt.
- [Long-running agents](#n-long) · Comparison — Extend a failure log into progress records and reproducible handoffs across sessions.

<a id="n-llava"></a>

### 2023-04-17 · LLaVA — Connecting images to dialogue

**Problem**  How can a model answer detailed questions about an image?

**Contribution**  Connect a visual encoder to a language model and train it on image-related instructions.

The authors used descriptions and related information to create instruction data. The model must answer questions about the visual input rather than merely rank captions.

- **Strength**  Reuses existing vision and language models.
- **Limitation**  An encoder can miss details and synthetic instructions can carry biases.
- **Use case**  Study image dialogue, captioning and visual instruction tuning.

**Sources**

- **Primary** · Paper · [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485) · Haotian Liu et al. · 2023-04-17

<details><summary>Quick check · How could you check whether the answer depends on the image?</summary>

Keep the question fixed and change one important detail in the image.

</details>

**Earlier work**

- [CLIP](#n-clip) · Uses — Feed image features from a CLIP vision encoder into a language model.
- [LLaMA](#n-llama) · Uses — The original LLaVA uses a LLaMA-family language model through Vicuna.
- [GPT-4](#n-gpt4) · Uses — The original LLaVA uses GPT-4 to generate instructions from textual descriptions of images.

**Later work**

- [RT-2](#n-rt) · Comparison — Compare answering a visual instruction with outputting an executable robot action.
- [Qwen3.5](#n-q35) · Comparison — Compare connecting existing modules with starting joint multimodal training earlier.

<a id="n-qlora"></a>

### 2023-05-23 · QLoRA — Fitting fine-tuning into less memory

**Problem**  What if the frozen model alone exceeds the available memory?

**Contribution**  Store frozen base weights in four bits and train low-rank adapters through the quantized model.

NormalFloat, double quantization and paged optimizers address different memory costs. Storage precision, computation precision and trainable parameter count are distinct.

- **Strength**  Lowers storage costs for the frozen base.
- **Limitation**  Quantization error and activation memory still matter.
- **Use case**  Adapt a model on limited GPU memory.

**Sources**

- **Primary** · Paper · [QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314) · Tim Dettmers et al. · 2023-05-23

<details><summary>Quick check · Are all gradients four-bit values?</summary>

No. Weights can be dequantized for computation, and adapters and gradients may have higher precision.

</details>

**Earlier work**

- [LoRA](#n-lora) · Extends — Quantize frozen base weights to save memory while training low-rank adapters.
- [LLaMA](#n-llama) · Uses — Train low-rank adapters on quantized LLaMA weights.

**Later work**

- [Local inference](#n-tiny) · Comparison — Distinguish lower memory use during tuning from smaller model files at deployment.

<a id="n-dpo"></a>

### 2023-05-29 · DPO — Training directly on preferred answers

**Problem**  How can preference training avoid a separate reward model and online sampling loop?

**Contribution**  Use pairs of chosen and rejected answers to update a policy relative to a reference model.

Direct preference optimization derives a loss from a constrained reward objective. A typical implementation can train on offline pairs without fitting a separate reward model or running PPO.

- **Strength**  A simpler offline training workflow.
- **Limitation**  It depends on the quality and coverage of preference pairs.
- **Use case**  Align a model using an existing preference dataset.

**Sources**

- **Primary** · Paper · [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290) · Rafael Rafailov et al. · 2023-05-29

<details><summary>Quick check · Is one correct answer per prompt enough for standard DPO?</summary>

It usually needs a rejected answer for the same prompt as well.

</details>

**Earlier work**

- [Human preferences](#n-pref) · Uses — Learn the policy directly from preferred and rejected answers.
- [InstructGPT](#n-instruct) · Comparison — Compare explicit reward modeling and PPO with direct preference optimization.

**Later work**

- [GRPO](#n-grpo) · Comparison — Compare offline preference pairs with rewards from multiple samples for the same prompt.

<a id="n-rt"></a>

### 2023-07-28 · RT-2 — Turning visual language into action

**Problem**  How can knowledge from image and text data inform robot actions?

**Contribution**  Represent robot actions as tokens and train on both robot trajectories and vision-language examples.

A shared prediction format tests whether semantic knowledge transfers to control. Recognizing an object and manipulating it reliably remain different tasks.

- **Strength**  Shared representations can transfer semantic knowledge.
- **Limitation**  Performance depends on trajectory data and hardware.
- **Use case**  Study language-guided action in controlled settings.

**Sources**

- **Primary** · Paper · [RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/abs/2307.15818) · Anthony Brohan et al. · 2023-07-28

<details><summary>Quick check · Does recognizing a target ensure a successful grasp?</summary>

No. The system still needs spatial estimates, accurate execution and environmental feedback.

</details>

**Earlier work**

- [LLaVA](#n-llava) · Comparison — Compare answering a visual instruction with outputting an executable robot action.

**Later work**

- [Gemini Robotics](#n-robot) · Extends — Extend vision-language-action modeling to manipulation in real environments.

<a id="n-paged"></a>

### 2023-09-12 · PagedAttention — Managing memory for concurrent generation

**Problem**  How can a server reduce wasted memory when outputs vary in length?

**Contribution**  Allocate key-value cache blocks on demand and map logical positions to physical blocks.

vLLM applies ideas from virtual memory to varying request lengths. FlashAttention optimizes attention computation, while PagedAttention manages cache allocation across requests.

- **Strength**  Improves cache utilization under concurrency.
- **Limitation**  Paging has overhead and long inputs still consume memory.
- **Use case**  Serve many requests with varied lengths.

**Sources**

- **Primary** · Paper · [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180) · Woosuk Kwon et al. · 2023-09-12

<details><summary>Quick check · Why avoid reserving the maximum size for every request?</summary>

Short requests leave unused space. On-demand blocks can serve other requests.

</details>

**Earlier work**

- [Transformer](#n-tr) · Uses — Allocate the attention key-value cache in blocks during generation.
- [FlashAttention](#n-flash) · Comparison — Separate attention memory traffic from cache allocation during serving.

**Later work**

- [DeepSeek-V3](#n-v3) · Comparison — Compare organizing a cache in blocks with compressing the representations being cached.
- [Local inference](#n-tiny) · Comparison — Block allocation helps explain why local memory needs grow with context length.

<a id="n-swe"></a>

### 2023-10-10 · SWE-bench — Testing repairs on real repositories

**Problem**  Can a system diagnose and fix an issue across files without causing regressions?

**Contribution**  A system receives a GitHub issue and a repository snapshot, then submits a patch for testing.

The 2023 preprint, later published at ICLR 2024, introduced 2,294 tasks from 12 Python repositories. Evaluation checks both whether failures are fixed and whether previously working behavior survives.

- **Strength**  Real repository tasks expose dependency and integration problems.
- **Limitation**  Setup, ambiguity and imperfect tests can distort results.
- **Use case**  Compare coding agents on the same issue set and test environment.

**Sources**

- **Primary** · Paper · [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) · Carlos E. Jimenez et al. · 2023-10-10
- Project · [SWE-bench · Datasets, versions and FAQ](https://www.swebench.com/SWE-bench/faq/) · SWE-bench team
- Project · [SWE-bench · Evaluation code and instructions](https://github.com/SWE-bench/SWE-bench) · SWE-bench team
- Paper · [SWE-bench · ICLR 2024 conference paper](https://openreview.net/pdf?id=VTF8yNQM66) · Carlos E. Jimenez et al. · 2024

<details><summary>Quick check · How do SWE-bench, SWE-agent and ReAct differ?</summary>

SWE-bench supplies tasks and scoring. SWE-agent operates on repositories. ReAct organizes actions and observations.

</details>

**Earlier work**

- [HumanEval](#n-humaneval) · Comparison — Move from completing one function to fixing real issues across a repository.

**Later work**

- [SWE-bench Verified](#n-ver) · Extends — Human review selects 500 original tasks for the Verified subset.
- [SWE-Bench Pro](#n-pro) · Extends — A new collection of repository tasks tests longer engineering work.
- [SWE-agent](#n-sweagent) · Evaluation — SWE-bench supplies repository tasks and tests. SWE-agent submits patches for scoring.
- [METR time horizon](#n-metr) · Comparison — Relate task success to difficulty measured by human completion time.
- [Senior SWE-bench](#n-senior) · Comparison — Move from well-specified fixes to design and quality under incomplete requirements.

Further reading · [ReAct](#n-react)

<a id="n-mamba"></a>

### 2023-12-01 · Mamba — Choosing what to remember

**Problem**  How can a sequence model keep useful history without dense pairwise attention?

**Contribution**  An input-dependent state update and parallel scan process long sequences efficiently.

For fixed model dimensions, the core computation grows linearly with sequence length. A compact state stores history differently from a full attention cache.

- **Strength**  A compact recurrent state supports streaming.
- **Limitation**  Compression can lose distant details.
- **Use case**  Compare long-sequence efficiency and recall.

**Sources**

- **Primary** · Paper · [Mamba: Linear-Time Sequence Modeling with Selective State Spaces](https://arxiv.org/abs/2312.00752) · Albert Gu et al. · 2023-12-01

<details><summary>Quick check · Does linear scaling guarantee accurate retrieval?</summary>

No. Test distant information recall at equal budgets.

</details>

**Earlier work**

- [LSTM](#n-lstm) · Comparison — Compare memory gates with selective state updates along a sequence.
- [Transformer](#n-tr) · Comparison — Compare direct access to past tokens with history retained in selective states.

**Later work**

- [DeepSeek-V4](#n-ds4) · Comparison — Compare selective state with compressed attention for long sequences.

Further reading · [FlashAttention](#n-flash)

<a id="n-mix"></a>

### 2024-01-08 · Mixtral — Combining two experts per token

**Problem**  How can different inputs use different parts of a large network?

**Contribution**  Mixtral 8×7B routes each token to two of eight feedforward experts per sparse layer.

Routing can vary across layers. Compare total weight storage, active parameters and measured throughput instead of inferring cost from the name.

- **Strength**  Two experts can contribute to each token.
- **Limitation**  All experts need storage and distributed routing adds communication.
- **Use case**  Study sparse models under real hardware constraints.

**Sources**

- **Primary** · Paper · [Mixtral of Experts](https://arxiv.org/abs/2401.04088) · Albert Q. Jiang et al. · 2024-01-08

<details><summary>Quick check · Do eight whole models write answers and vote?</summary>

No. Routing happens inside expert layers, while other components are shared.

</details>

**Earlier work**

- [Sparse MoE](#n-moe) · Uses — Select two of eight feed-forward experts per token at each expert layer.
- [Switch Transformer](#n-switch) · Comparison — Compare routing a token to one expert with routing it to two.

**Later work**

- [DeepSeek-V3](#n-v3) · Comparison — Compare expert granularity, load balancing and active parameters.

<a id="n-grpo"></a>

### 2024-02-05 · GRPO — Estimating relative rewards within a group

**Problem**  Can policy training reduce the memory spent on a separate value network?

**Contribution**  DeepSeekMath introduced group relative policy optimization, which compares several answers to one question.

Group rewards provide relative advantage estimates and reduce reliance on a separate value model. Rules or another model still have to supply the scores.

- **Strength**  Uses within-group comparisons instead of a standalone critic.
- **Limitation**  Multiple samples are costly and tied scores offer little signal.
- **Use case**  Train on math and code tasks with comparable rewards.

**Sources**

- **Primary** · Paper · [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://arxiv.org/abs/2402.03300) · Zhihong Shao et al. · 2024-02-05

<details><summary>Quick check · What if every answer in a group gets the same reward?</summary>

The group provides little information about which answer to favor.

</details>

**Earlier work**

- [PPO](#n-ppo) · Extends — Keep clipping and estimate advantages across answers to the same prompt to save critic costs.
- [DPO](#n-dpo) · Comparison — Compare offline preference pairs with rewards from multiple samples for the same prompt.

**Later work**

- [DeepSeek-V3](#n-v3) · Uses — V3 uses GRPO to estimate advantages from group scores during reinforcement learning.
- [DeepSeek-R1](#n-r1) · Uses — Generate multiple answers per problem and use relative rewards to update the policy.
- [RLVR](#n-rlvr) · Comparison — Separate the optimizer from the reward source. Group scores can come from automatic checks.

<a id="n-sora"></a>

### 2024-02-15 · Sora — Learning video generation with a diffusion Transformer

**Problem**  How can models train on video clips with varied sizes and durations?

**Contribution**  Sora learns to denoise space-time patches in a compressed video representation.

A shared representation accommodates different resolutions, aspect ratios and durations. Visual coherence alone does not establish physical understanding.

- **Strength**  A common format covers images and video.
- **Limitation**  Objects and motion can lose consistency over time.
- **Use case**  Explore storyboards, shot prototypes and video consistency.

**Sources**

- **Primary** · Report · [Video Generation Models as World Simulators](https://openai.com/index/video-generation-models-as-world-simulators/) · OpenAI · 2024-02-15

<details><summary>Quick check · How could you test object consistency?</summary>

Briefly hide an object, then check its position, number, color and shape when it reappears.

</details>

**Earlier work**

- [Latent diffusion](#n-ldm) · Extends — Extend diffusion to video using compressed space-time representations.
- [ViT](#n-vit) · Comparison — Extend spatial patches to patches that also span time.

**Later work**

- [Full-duplex video](#n-live) · Comparison — Compare producing a coherent clip with perceiving a changing video stream in real time.

<a id="n-os"></a>

### 2024-04-11 · OSWorld — Checking tasks in software environments

**Problem**  How can an evaluator accept different valid ways to finish a desktop task?

**Contribution**  Agents inspect screens, take actions and receive scores based on the resulting application or file state.

Several sequences of clicks can achieve the same goal. Operating system versions, resolution and step budgets can change outcomes.

- **Strength**  Checks outcomes without enforcing one click sequence.
- **Limitation**  Environment setup and reset procedures affect reproducibility.
- **Use case**  Evaluate desktop and cross-application tasks.

**Sources**

- **Primary** · Paper · [OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments](https://arxiv.org/abs/2404.07972) · Tianbao Xie et al. · 2024-04-11

<details><summary>Quick check · Does an agent saying it saved a document prove success?</summary>

Inspect the file, its location and its contents.

</details>

**Later work**

- [Agent evaluations](#n-evals) · Comparison — Files and application state provide concrete grading criteria for desktop tasks.
- [Terminal-Bench 2.0](#n-terminal) · Comparison — Both desktop and terminal tasks can be graded by inspecting the resulting environment.
- [Full-duplex video](#n-live) · Comparison — Contrast discrete screen observations with continuous screen input while speaking.

Further reading · [ReAct](#n-react) · [SWE-bench](#n-swe)

<a id="n-sweagent"></a>

### 2024-05-06 · SWE-agent — Designing an interface for coding agents

**Problem**  How can an agent avoid losing context while fixing issues across a repository?

**Contribution**  Give an agent tools to find files, read focused excerpts, edit code and inspect test feedback.

The paper calls this an agent-computer interface, or ACI. Search output, file windows and editing checks can change an agent’s decisions even with the same underlying model.

- **Strength**  Targeted tools make repeated edits and checks easier to follow.
- **Limitation**  Success depends on the environment, model and time budget. Patches still need review.
- **Use case**  Repair reproducible issues in isolated repositories with working tests.

**Sources**

- **Primary** · Paper · [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) · John Yang et al. · 2024-05-06
- Project · [Agent-Computer Interface · Tool design](https://github.com/SWE-agent/SWE-agent/blob/main/docs/background/aci.md) · SWE-agent team

<details><summary>Quick check · How would you isolate the effect of a new editor?</summary>

Hold the model, tasks, environment and budget fixed. Compare solve rates, failure types and time with only the editor changed.

</details>

**Earlier work**

- [ReAct](#n-react) · Uses — Alternate reasoning, commands and observations in a repository using a dedicated editing interface.
- [SWE-bench](#n-swe) · Evaluation — SWE-bench supplies repository tasks and tests. SWE-agent submits patches for scoring.

**Later work**

- [MCP](#n-mcp) · Comparison — Compare an interface for one agent with a shared protocol for connecting tools to apps.
- [Codex agent](#n-codex) · Comparison — Compare a research agent’s tools with an isolated cloud coding workflow.
- [Harness engineering](#n-harness) · Comparison — Extend code editing tools to repository documentation, automated checks and reviews.

<a id="n-proof"></a>

### 2024-07-25 · AlphaProof — Using proof checkers as feedback

**Problem**  How can a system get reliable feedback on complex proof candidates?

**Contribution**  Formal verification gives reinforcement learning a checkable signal for mathematical proof search.

DeepMind reported that AlphaProof and AlphaGeometry 2 together solved four of six 2024 Olympiad problems. Consider their division of labor, formalization and time budget when interpreting the result.

- **Strength**  A checker can validate a precise mathematical claim.
- **Limitation**  Formalizing a problem takes work and can introduce mistakes.
- **Use case**  Study formal reasoning and automatic verification.

**Sources**

- Blog · [AI Achieves Silver-Medal Standard Solving International Mathematical Olympiad Problems](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/) · Google DeepMind · 2024-07-25
- **Primary** · Paper · [Olympiad-Level Formal Mathematical Reasoning with Reinforcement Learning](https://www.nature.com/articles/s41586-025-09833-y) · Thomas Hubert et al. · 2025

<details><summary>Quick check · Does a valid formal proof guarantee the original wording was translated correctly?</summary>

No. The checker verifies a formal statement. Its agreement with the original problem needs a separate check.

</details>

**Earlier work**

- [AlphaZero](#n-zero) · Comparison — Compare feedback from game outcomes with feedback from formal proof checkers.

**Later work**

- [RLVR](#n-rlvr) · Comparison — A proof checker supplies verifiable feedback. Updating the policy is a separate step.

Further reading · [GRPO](#n-grpo)

<a id="n-ttc"></a>

### 2024-08-06 · Test-time compute — Spending extra computation on an answer

**Problem**  How should extra inference compute be split between search and revision?

**Contribution**  Study how difficulty should guide the allocation of samples, revisions and verification calls.

Training computation changes a model. Inference computation can improve a particular answer. A verifier must be able to distinguish good candidates.

- **Strength**  Adapts resources to the difficulty of a question.
- **Limitation**  Extra sampling adds latency and depends on verifier quality.
- **Use case**  Allocate more effort to difficult, checkable questions.

**Sources**

- **Primary** · Paper · [Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://arxiv.org/abs/2408.03314) · Charlie Snell et al. · 2024-08-06

<details><summary>Quick check · Will twenty more samples always help?</summary>

No. Similar errors or a weak verifier can erase any benefit. Compare accuracy at equal cost.

</details>

**Earlier work**

- [AlphaGo](#n-go) · Comparison — Searching before a move and verifying before an answer both spend compute at decision time.
- [Scaling laws](#n-scale) · Comparison — Compare spending more during training with spending more on a particular question.
- [CoT](#n-cot) · Comparison — Move from one reasoning trace to budgeting for generation, verification and revision.
- [Chinchilla](#n-chin) · Comparison — Compare the costs of more training tokens and more reasoning at inference.

**Later work**

- [OpenAI o1](#n-o1) · Comparison — Read reasoning performance curves in terms of compute spent at inference.
- [RLVR](#n-rlvr) · Comparison — More samples change coverage. Match inference budgets when comparing training methods.
- [Qwen3](#n-qwen) · Comparison — Thinking and non-thinking modes illustrate different inference budgets.

<a id="n-ver"></a>

### 2024-08-13 · SWE-bench Verified — Screening repository tasks for clarity

**Problem**  How can an evaluation reduce tasks with vague requirements or problematic tests?

**Contribution**  Reviewers selected 500 tasks from the original benchmark to reduce ambiguity and unsuitable tests.

Verified retains repository patching as the task. As models and datasets change, training overlap and test quality need renewed scrutiny.

- **Strength**  Human review makes ambiguities easier to investigate.
- **Limitation**  Selection changes the population and cannot eliminate every defect.
- **Use case**  Reproduce a historical coding benchmark and audit task design.

**Sources**

- **Primary** · Release · [Introducing SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/) · OpenAI and the SWE-bench team · 2024-08-13
- Project · [SWE-bench · Datasets, versions and FAQ](https://www.swebench.com/SWE-bench/faq/) · SWE-bench team

<details><summary>Quick check · Does 60% on the original and 70% on Verified prove a ten-point gain?</summary>

No. Rerun both systems on the same version, tools and budget.

</details>

**Earlier work**

- [SWE-bench](#n-swe) · Extends — Human review selects 500 original tasks for the Verified subset.

**Later work**

- [Codex agent](#n-codex) · Evaluation — The Codex announcement reports Verified scores and explains which runs were excluded.
- [SWE-Bench Pro](#n-pro) · Comparison — Verified is a subset of the original. Pro collects a separate set of longer tasks.
- [Verified audit](#n-audit) · Evaluation — A later audit examines faulty tests and possible overlap with training data.

<a id="n-o1"></a>

### 2024-09-12 · OpenAI o1 — Combining reinforcement learning with inference time

**Problem**  How can more computation help on difficult questions?

**Contribution**  OpenAI reported how outcomes varied with training effort and computation spent answering.

Reinforcement learning affects the policy during training. Extra inference time can support checks and revisions. The release did not disclose the complete training recipe.

- **Strength**  A model can spend more effort checking a candidate answer.
- **Limitation**  Higher effort can increase time and cost.
- **Use case**  Explore reasoning tasks with independent verification.

**Sources**

- Blog · [Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) · OpenAI · 2024-09-12
- **Primary** · Report · [OpenAI o1 System Card](https://arxiv.org/abs/2412.16720) · OpenAI · 2024-12-21

<details><summary>Quick check · What belongs beside a score when comparing reasoning modes?</summary>

Record latency, token usage, cost and tool access.

</details>

**Earlier work**

- [Test-time compute](#n-ttc) · Comparison — Read reasoning performance curves in terms of compute spent at inference.

**Later work**

- [DeepSeek-R1](#n-r1) · Comparison — Compare the evidence in an inference scaling report with a published multistage training recipe.
- [Qwen3](#n-qwen) · Comparison — Move from measuring deeper reasoning to choosing a reasoning mode for a task.

<a id="n-mcp"></a>

### 2024-11-25 · MCP — Connecting applications to external services

**Problem**  How can several AI applications reuse integrations with the same tools and data?

**Contribution**  The Model Context Protocol defines how clients discover tools, send calls and receive results.

Hosts and services determine authorization, execution policies and verification. The protocol standardizes communication between components.

- **Strength**  A common interface reduces duplicate integration code.
- **Limitation**  The protocol alone does not decide when a tool should run.
- **Use case**  Connect several clients to reusable tool services.

**Sources**

- Release · [Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol) · Anthropic · 2024-11-25
- **Primary** · Project · [Model Context Protocol · Architecture · 2024-11-05](https://modelcontextprotocol.io/specification/2024-11-05/architecture) · Model Context Protocol · 2024-11

<details><summary>Quick check · Does MCP design the execution loop for an agent?</summary>

No. Planning, retries, stopping rules and result checks remain application decisions.

</details>

**Earlier work**

- [Toolformer](#n-tool) · Comparison — Separate learning when to call a tool from the protocol used to connect it.
- [SWE-agent](#n-sweagent) · Comparison — Compare an interface for one agent with a shared protocol for connecting tools to apps.

**Later work**

- [Agent workflows](#n-agent) · Comparison — Distinguish how tools connect from who chooses the next tool.
- [Parallel tool calls](#n-ds41) · Comparison — Compare a connection protocol with scheduling independent calls in parallel.

Further reading · [ReAct](#n-react)

<a id="n-agent"></a>

### 2024-12-19 · Agent workflows — Choosing who decides the next step

**Problem**  When should a developer delegate control flow to a model?

**Contribution**  Anthropic separates predefined workflows from agents that choose actions dynamically.

Prompt chains, routing and parallel checks suit predictable tasks. When the next step depends on intermediate findings, tools and stopping conditions become especially important.

- **Strength**  Different designs can be tested against the same objective.
- **Limitation**  Dynamic choices need budgets, guardrails and clear exit conditions.
- **Use case**  Choose between fixed review pipelines and open-ended investigation.

**Sources**

- **Primary** · Blog · [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) · Anthropic · 2024-12-19

<details><summary>Quick check · Which is easier to predefine, checking invoice fields or locating an unfamiliar defect?</summary>

The invoice fields have a clearer checklist. The next file to inspect often depends on the latest debugging result.

</details>

**Earlier work**

- [ReAct](#n-react) · Comparison — Use the reasoning and action loop to study how a model selects its next step.
- [MCP](#n-mcp) · Comparison — Distinguish how tools connect from who chooses the next tool.

**Later work**

- [Context engineering](#n-ctx) · Extends — Specify which instructions, tools and evidence to retain at each model call.
- [Multi-agent teams](#n-roles) · Uses — Assign generation and evaluation to separate agents in an iterative workflow.
- [Agent evaluations](#n-evals) · Evaluation — Check both execution traces and final outcomes for workflows and dynamic agents.

Further reading · [Long-running agents](#n-long)

<a id="n-v3"></a>

### 2024-12-27 · DeepSeek-V3 — Coordinating efficient model components

**Problem**  How can a large model address training cost, expert load and inference memory together?

**Contribution**  The report combines sparse experts, multi-head latent attention and mixed-precision training.

Latent attention compresses cached representations. Sparse experts control active computation. FP8 training addresses another part of the resource budget.

- **Strength**  Coordinates improvements across several stages.
- **Limitation**  Performance depends on precision support, scheduling and communication.
- **Use case**  Study distributed training and inference efficiency.

**Sources**

- **Primary** · Paper · [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) · DeepSeek-AI · 2024-12-27
- Project · [DeepSeek-V3 · Architecture, weights and inference](https://github.com/deepseek-ai/DeepSeek-V3) · DeepSeek

<details><summary>Quick check · Which pressure does each technique address?</summary>

A smaller KV cache helps long-context inference. Fewer active experts reduce feedforward computation.

</details>

**Earlier work**

- [Sparse MoE](#n-moe) · Uses — Sparse experts increase total capacity while limiting active computation per token.
- [GRPO](#n-grpo) · Uses — V3 uses GRPO to estimate advantages from group scores during reinforcement learning.
- [PagedAttention](#n-paged) · Comparison — Compare organizing a cache in blocks with compressing the representations being cached.
- [Mixtral](#n-mix) · Comparison — Compare expert granularity, load balancing and active parameters.

**Later work**

- [DeepSeek-R1](#n-r1) · Uses — The R1 family starts from DeepSeek-V3-Base and trains for reasoning.
- [DeepSeek-V4](#n-ds4) · Extends — Trace latent attention in V3 to compressed and sparse attention in V4.

<a id="era-6"></a>

## 2025 · Reasoning and long tasks

How should extra inference time be spent? When work spans many sessions, handoffs, tools and reliable checks matter too.

<a id="n-tab"></a>

### 2025-01 · TabPFN — Learning across tables

**Problem**  How can small tables benefit from learning that happened before the task?

**Contribution**  Pretrain on synthetic tabular tasks, then use labeled rows as context to predict new rows.

The 2025 Nature paper studies small tables. Keep the train-test split fixed and prevent label leakage when comparing this approach with tree models.

- **Strength**  Reduces the need for fresh training and tuning on each table.
- **Limitation**  Table size and pretraining coverage affect performance.
- **Use case**  Predict on small tables and compare against tree baselines.

**Sources**

- **Primary** · Paper · [Accurate Predictions on Small Data with a Tabular Foundation Model](https://www.nature.com/articles/s41586-024-08328-6) · Noah Hollmann et al. · 2025-01

<details><summary>Quick check · Should test labels appear in the model input?</summary>

No. Keep them for evaluation after the predictions are made.

</details>

**Earlier work**

- [Foundation models](#n-fm) · Uses — Transfer pretraining and adaptation to prediction on small tables.
- [Random forests](#n-rf) · Comparison — Use a random forest as a baseline to measure the effect of pretraining on tables.
- [XGBoost](#n-xgb) · Comparison — Compare boosted trees and in-context prediction on the same data splits.

<a id="n-r1"></a>

### 2025-01-22 · DeepSeek-R1 — Comparing reinforcement learning recipes

**Problem**  What does reinforcement learning contribute, and what changes when initial demonstrations are added?

**Contribution**  R1-Zero tests reinforcement learning directly on a pretrained base. R1 adds initial demonstrations and multiple training stages.

Both start from pretrained weights. The R1 pipeline addresses readability and related issues. The report also explores distilling generated examples into smaller models.

- **Strength**  Offers a comparison of several post-training choices.
- **Limitation**  Reward design, data and inference length make attribution difficult.
- **Use case**  Study reasoning post-training and distillation.

**Sources**

- **Primary** · Paper · [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948) · DeepSeek-AI · 2025-01-22
- Project · [DeepSeek-R1 · Models, distillation and usage](https://github.com/deepseek-ai/DeepSeek-R1) · DeepSeek

<details><summary>Quick check · Did R1-Zero skip pretraining?</summary>

No. It skipped a preliminary supervised fine-tuning stage in the experiment.

</details>

**Earlier work**

- [GRPO](#n-grpo) · Uses — Generate multiple answers per problem and use relative rewards to update the policy.
- [DeepSeek-V3](#n-v3) · Uses — The R1 family starts from DeepSeek-V3-Base and trains for reasoning.
- [OpenAI o1](#n-o1) · Comparison — Compare the evidence in an inference scaling report with a published multistage training recipe.

**Later work**

- [RLVR](#n-rlvr) · Comparison — Distinguish one-shot accuracy from coverage across many samples in reasoning RL.
- [Curriculum RL](#n-curriculum) · Comparison — Compare cold-start demonstrations with teacher examples chosen for current ability.

<a id="n-robot"></a>

### 2025-03-12 · Gemini Robotics — From visual understanding to physical tasks

**Problem**  How can a model carry out a command in a changing environment?

**Contribution**  Google DeepMind presented models combining visual input, language and robot actions.

Gemini Robotics focuses on action. Robotics-ER emphasizes spatial and embodied reasoning. Separate evaluations can locate where the system fails.

- **Strength**  Separating perception and control helps diagnose failures.
- **Limitation**  Sensor and execution errors can compound.
- **Use case**  Evaluate spatial reasoning and embodied interaction.

**Sources**

- Release · [Introducing Gemini Robotics and Gemini Robotics-ER](https://deepmind.google/blog/gemini-robotics-brings-ai-into-the-physical-world/) · Google DeepMind · 2025-03-12
- **Primary** · Paper · [Gemini Robotics: Bringing AI into the Physical World](https://arxiv.org/abs/2503.20020) · Gemini Robotics Team · 2025-03-25

<details><summary>Quick check · What might distinguish choosing the wrong object from dropping the right one?</summary>

The first may reflect interpretation or localization. The second may reflect execution. Inspect the trajectory to determine the cause.

</details>

**Earlier work**

- [RT-2](#n-rt) · Extends — Extend vision-language-action modeling to manipulation in real environments.

Further reading · [OSWorld](#n-os)

<a id="n-metr"></a>

### 2025-03-18 · METR time horizon — Measuring difficulty in human time

**Problem**  How can identical pass rates distinguish short tasks from complex projects?

**Contribution**  Estimate the typical human duration of tasks that an AI system can complete at a specified success rate.

A 50% horizon is an estimate over a task distribution. It depends on expert timing, the agent configuration and what counts as success.

- **Strength**  A human-time scale helps interpret task difficulty.
- **Limitation**  Task selection and human timing affect the estimate.
- **Use case**  Study long-task reliability and handoff needs.

**Sources**

- **Primary** · Paper · [Measuring AI Ability to Complete Long Software Tasks](https://arxiv.org/abs/2503.14499) · Thomas Kwa et al. · 2025-03-18
- Blog · [Measuring AI Ability to Complete Long Software Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/) · METR · 2025-03-19

<details><summary>Quick check · Does a two-hour horizon mean an agent can reliably run unattended for two hours?</summary>

No. The duration refers to human effort. It neither measures the agent’s runtime nor guarantees a particular success.

</details>

**Earlier work**

- [Lighthill report](#n-light) · Comparison — Move beyond small demonstrations by measuring performance across tasks of varying difficulty.
- [SWE-bench](#n-swe) · Comparison — Relate task success to difficulty measured by human completion time.

**Later work**

- [SWE-Bench Pro](#n-pro) · Comparison — Use human time to estimate task difficulty separately from model runtime.
- [Long-running agents](#n-long) · Comparison — Lower success on longer tasks motivates progress logs and explicit handoffs.

<a id="n-rlvr"></a>

### 2025-04-18 · RLVR — Checking what a better first attempt means

**Problem**  Does reward-based training enable new solutions or change which solutions appear often?

**Contribution**  Compare single-attempt accuracy with coverage over many samples before and after training with verifiable rewards.

Yue and colleagues found gains at small sample budgets in the tested settings. With many samples, some base models covered more questions. These results depend on the training setup.

- **Strength**  Distinguishes sampling efficiency from broader coverage.
- **Limitation**  Large sample budgets are expensive and remain finite.
- **Use case**  Evaluate math or code models using multiple sampling budgets.

**Sources**

- **Primary** · Paper · [Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?](https://arxiv.org/abs/2504.13837) · Yang Yue et al. · 2025-04-18

<details><summary>Quick check · Why can pass@1 rise without expanding coverage?</summary>

Training can make an existing solution easier to sample. Compare several budgets and inspect solution diversity.

</details>

**Earlier work**

- [HumanEval](#n-humaneval) · Comparison — Unit tests can score solutions and supply verifiable training rewards.
- [GRPO](#n-grpo) · Comparison — Separate the optimizer from the reward source. Group scores can come from automatic checks.
- [AlphaProof](#n-proof) · Comparison — A proof checker supplies verifiable feedback. Updating the policy is a separate step.
- [Test-time compute](#n-ttc) · Comparison — More samples change coverage. Match inference budgets when comparing training methods.
- [DeepSeek-R1](#n-r1) · Comparison — Distinguish one-shot accuracy from coverage across many samples in reasoning RL.

**Later work**

- [Curriculum RL](#n-curriculum) · Extends — Use repeated samples to locate capability limits, then target guidance and RL.

<a id="n-qwen"></a>

### 2025-04-29 · Qwen3 — Adapting effort to the task

**Problem**  How can one service handle both quick requests and difficult questions?

**Contribution**  Qwen3 offers thinking and non-thinking modes within the same model family.

Extraction tasks may favor low latency, while harder problems may benefit from additional reasoning. Keep templates, questions and tools consistent when comparing modes.

- **Strength**  Supports explicit control of reasoning effort.
- **Limitation**  More reasoning does not guarantee a correct answer.
- **Use case**  Serve a mix of extraction and reasoning tasks.

**Sources**

- Blog · [Qwen3: Think Deeper, Act Faster](https://qwenlm.github.io/blog/qwen3/) · Qwen Team · 2025-04-29
- **Primary** · Report · [Qwen3 Technical Report](https://arxiv.org/abs/2505.09388) · An Yang et al. · 2025-05-14

<details><summary>Quick check · Why compare both fixed time and fixed tokens?</summary>

The same token count can take different amounts of time under different hardware and concurrency.

</details>

**Earlier work**

- [LLaMA](#n-llama) · Comparison — Compare training scale, adaptation and licenses across open-weight models.
- [Test-time compute](#n-ttc) · Comparison — Thinking and non-thinking modes illustrate different inference budgets.
- [OpenAI o1](#n-o1) · Comparison — Move from measuring deeper reasoning to choosing a reasoning mode for a task.

**Later work**

- [Qwen3.5](#n-q35) · Extends — Trace Qwen3 reasoning modes into joint image, text and video modeling in Qwen3.5.
- [GPT-5](#n-five) · Comparison — Compare manual mode selection with automatic request routing.

<a id="n-alphae"></a>

### 2025-05-14 · AlphaEvolve — Evaluating candidate algorithms automatically

**Problem**  How can search explore many programs while discarding invalid ones?

**Contribution**  A language model proposes programs and automated evaluators select promising variants for further search.

The system combines code generation, verification and evolutionary search. The evaluator needs to check both correctness and the intended objective.

- **Strength**  Automated scores can guide repeated improvement.
- **Limitation**  A flawed objective rewards the wrong behavior.
- **Use case**  Search for algorithms with reliable correctness and performance tests.

**Sources**

- Blog · [AlphaEvolve: A Gemini-Powered Coding Agent for Designing Advanced Algorithms](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) · Google DeepMind · 2025-05-14
- **Primary** · Report · [AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery](https://arxiv.org/abs/2506.13131) · Alexander Novikov et al. · 2025-06-16

<details><summary>Quick check · What can go wrong if the only score is speed?</summary>

An empty result may be fast. Verify behavior before measuring performance.

</details>

**Earlier work**

- [AlphaZero](#n-zero) · Comparison — Compare how self-play and program search use automatic scoring.

**Later work**

- [Agent evaluations](#n-evals) · Comparison — Automated program evaluation illustrates the limits of agent graders.

Further reading · [ReAct](#n-react)

<a id="n-codex"></a>

### 2025-05-16 · Codex agent — Running software tasks in separate environments

**Problem**  How can multiple coding tasks proceed without disrupting each other?

**Contribution**  The 2025 Codex preview delegated repository tasks to isolated environments for editing, testing and review.

The 2021 Codex paper concerned a code model. The later product also included a working environment, tools and a review process. Parallel tasks can return separate patches and logs.

- **Strength**  Isolated runs leave artifacts that reviewers can inspect.
- **Limitation**  Missing dependencies and incomplete tests weaken verification.
- **Use case**  Handle independent issues and review candidate patches.

**Sources**

- Release · [Introducing Codex](https://openai.com/index/introducing-codex/) · OpenAI · 2025-05-16
- **Primary** · Report · [Addendum to o3 and o4-mini System Card: Codex](https://openai.com/index/o3-o4-mini-codex-system-card-addendum/) · OpenAI · 2025-05-16

<details><summary>Quick check · If two patches pass independently, should the merged version be tested?</summary>

Yes. Their interaction can change interfaces and dependencies.

</details>

**Earlier work**

- [HumanEval](#n-humaneval) · Comparison — Compare the original Codex code model with a later system that works in an environment.
- [SWE-agent](#n-sweagent) · Comparison — Compare a research agent’s tools with an isolated cloud coding workflow.
- [SWE-bench Verified](#n-ver) · Evaluation — The Codex announcement reports Verified scores and explains which runs were excluded.

**Later work**

- [Harness engineering](#n-harness) · Uses — Codex development practice incorporates repository constraints and executable feedback.
- [Multi-agent teams](#n-roles) · Comparison — Compare independent parallel tasks with roles that review each other’s work.

<a id="n-five"></a>

### 2025-08-07 · GPT-5 — Choosing a response strategy

**Problem**  How can a service handle requests with different tool and reasoning requirements?

**Contribution**  The initial GPT-5 system routed requests between faster responses and more intensive reasoning.

System routing influences quality, time and cost. It operates at the request level, while MoE routing assigns computations within a network.

- **Strength**  Avoids some unnecessary computation on simple requests.
- **Limitation**  Misrouting can waste time or underestimate difficulty.
- **Use case**  Compare response strategies on mixed workloads.

**Sources**

- Release · [Introducing GPT-5](https://openai.com/index/introducing-gpt-5/) · OpenAI · 2025-08-07
- **Primary** · Report · [GPT-5 System Card](https://openai.com/index/gpt-5-system-card/) · OpenAI · 2025-08-07

<details><summary>Quick check · Why record whether routing is automatic?</summary>

Different requests may reach different components. The resulting score describes the full system.

</details>

**Earlier work**

- [Sparse MoE](#n-moe) · Comparison — Compare token routing inside a layer with routing requests across a system.
- [Qwen3](#n-qwen) · Comparison — Compare manual mode selection with automatic request routing.

**Later work**

- [GPT-6 Astra](#n-six) · Extends — Compare reports on model and system capabilities across releases in the same family.

<a id="n-pro"></a>

### 2025-09-21 · SWE-Bench Pro — Testing larger engineering changes

**Problem**  How can benchmarks test work beyond short patches?

**Contribution**  A new repository benchmark includes complex changes and separates public, held-out and commercial sets.

Deng and colleagues study tasks that may take professional engineers hours or days. Repository composition and visibility differ between subsets.

- **Strength**  Exposes failures in dependency management and sustained execution.
- **Limitation**  Reproduction costs more and different splits are not interchangeable.
- **Use case**  Evaluate multi-file repairs and extended tool use.

**Sources**

- **Primary** · Paper · [SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?](https://arxiv.org/abs/2509.16941) · Xiang Deng et al. · 2025-09-21

<details><summary>Quick check · Can a score on Pro be subtracted from one on Verified to estimate progress?</summary>

No. Match task set, version, tools, attempts and budget.

</details>

**Earlier work**

- [SWE-bench](#n-swe) · Extends — A new collection of repository tasks tests longer engineering work.
- [SWE-bench Verified](#n-ver) · Comparison — Verified is a subset of the original. Pro collects a separate set of longer tasks.
- [METR time horizon](#n-metr) · Comparison — Use human time to estimate task difficulty separately from model runtime.

**Later work**

- [SWE-Bench Pro V2](#n-v2) · Extends — Revise public Pro tasks and revalidate patches in clean environments.
- [Senior SWE-bench](#n-senior) · Comparison — Compare scoring goals under detailed Pro specifications and open-ended Senior requirements.

Further reading · [Verified audit](#n-audit)

<a id="n-ctx"></a>

### 2025-09-29 · Context engineering — Deciding what the model should see

**Problem**  How can an agent avoid losing important evidence in a large history?

**Contribution**  Select relevant instructions, retrieved evidence and execution history for each call.

Anthropic discusses on-demand retrieval, history compression and delegation. Preserve the goal, constraints, evidence and unresolved questions for the next step.

- **Strength**  Reduces distraction from repeated data.
- **Limitation**  Summaries may omit constraints and retrieval costs time.
- **Use case**  Manage long investigations across files and logs.

**Sources**

- **Primary** · Blog · [Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · Anthropic · 2025-09-29

<details><summary>Quick check · How should thousands of repeated log lines be passed on?</summary>

Keep a reference to the raw log, the first relevant error and the conditions needed to reproduce it.

</details>

**Earlier work**

- [RAG](#n-rag) · Uses — Retrieve information on demand to make better use of a limited context window.
- [Agent workflows](#n-agent) · Extends — Specify which instructions, tools and evidence to retain at each model call.
- [Reflexion](#n-reflex) · Comparison — Treat written reflections as history and decide what to retain for the next attempt.

**Later work**

- [Long-running agents](#n-long) · Uses — Turn context management into progress files, feature lists and cross-session handoffs.
- [Parallel tool calls](#n-ds41) · Comparison — Parallel tools return multiple results. Select which evidence the next call should see.

<a id="n-gem"></a>

### 2025-11-18 · Gemini 3 — Connecting multimodal reasoning to development tools

**Problem**  How can a design become working software with evidence that it behaves correctly?

**Contribution**  Google’s developer article connects visual understanding, code generation and tool use in development environments.

A system can inspect a design, create an interface and check the running result. Evaluate the model and supporting tools separately when attributing improvements.

- **Strength**  Connects visual input with testable output.
- **Limitation**  Both the tools and the model affect quality.
- **Use case**  Generate and verify interfaces from designs.

**Sources**

- Blog · [Gemini 3 for Developers](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-3-developers/) · Google · 2025-11-18
- **Primary** · Report · [Gemini 3 Pro Model Card](https://deepmind.google/models/model-cards/gemini-3-pro/) · Google DeepMind · 2026-05

<details><summary>Quick check · Is visual similarity enough for a generated interface?</summary>

Check behavior, responsive layout and accessibility as well.

</details>

**Earlier work**

- [GPT-4](#n-gpt4) · Comparison — Trace the move from visual question answering to multimodal input and developer tools.

**Later work**

- [Gemini Helium](#n-helium) · Comparison — Compare multimodal capabilities and inference throughput across generations.

Further reading · [LLaVA](#n-llava) · [Agent workflows](#n-agent)

<a id="n-long"></a>

### 2025-11-26 · Long-running agents — Resuming work after a context reset

**Problem**  How can an agent resume without repeating work or accepting an unverified result?

**Contribution**  Progress records, feature lists and incremental checks help a new session take over a task.

Anthropic describes separating initialization from later work. A session checks the environment, completes a bounded change and records the verified state.

- **Strength**  Persistent records preserve progress across sessions.
- **Limitation**  Records can be stale and need independent checks.
- **Use case**  Coordinate migrations and feature development over multiple sessions.

**Sources**

- **Primary** · Blog · [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) · Anthropic · 2025-11-26

<details><summary>Quick check · Should a new session trust a completed checkbox?</summary>

Use the record to locate the work, then rerun critical checks against the current state.

</details>

**Earlier work**

- [Context engineering](#n-ctx) · Uses — Turn context management into progress files, feature lists and cross-session handoffs.
- [Reflexion](#n-reflex) · Comparison — Extend a failure log into progress records and reproducible handoffs across sessions.
- [METR time horizon](#n-metr) · Comparison — Lower success on longer tasks motivates progress logs and explicit handoffs.

**Later work**

- [Multi-agent teams](#n-roles) · Extends — Divide long-running work between a generator and an evaluator.
- [Harness engineering](#n-harness) · Comparison — Extend handoff practices to a repository designed to support ongoing agent work.
- [GPT-6.3 Astra](#n-astra) · Comparison — Compare external work records with persistent task modes for continuity.

<a id="era-7"></a>

## 2026 · Efficiency and evaluation

Long context, parallel tools and local inference address different costs. Comparing capabilities also requires auditing tasks and graders.

<a id="n-evals"></a>

### 2026-01-09 · Agent evaluations — Inspecting what actually happened

**Problem**  How can an evaluator distinguish good prose from a completed task?

**Contribution**  Record tasks, tool traces, final states and grader decisions separately to diagnose failures.

Deterministic tests, model judgments and human review serve different purposes. Repeat stochastic runs and distinguish success at least once from success every time.

- **Strength**  Separates planning, execution and grading failures.
- **Limitation**  Graders require calibration and repeated trials cost resources.
- **Use case**  Build acceptance and regression tests for agents.

**Sources**

- **Primary** · Blog · [Demystifying Evals for AI Agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · Anthropic · 2026-01-09

<details><summary>Quick check · For three independent attempts with 80% success each, what are those probabilities?</summary>

At least once is 1 − 0.2³ = 99.2%. All three is 0.8³ = 51.2%. Real attempts may be correlated.

</details>

**Earlier work**

- [Constitutional AI](#n-cai) · Comparison — Model-based graders require independent checks of criteria, bias and consistency.
- [OSWorld](#n-os) · Comparison — Files and application state provide concrete grading criteria for desktop tasks.
- [Agent workflows](#n-agent) · Evaluation — Check both execution traces and final outcomes for workflows and dynamic agents.
- [AlphaEvolve](#n-alphae) · Comparison — Automated program evaluation illustrates the limits of agent graders.

**Later work**

- [Terminal-Bench 2.0](#n-terminal) · Comparison — Terminal tasks illustrate environment resets, grader design and timeouts.
- [Senior SWE-bench](#n-senior) · Comparison — Combine execution tests and model grading to examine correctness and engineering quality.

Further reading · [HumanEval](#n-humaneval)

<a id="n-terminal"></a>

### 2026-01-17 · Terminal-Bench 2.0 — Testing command-line work

**Problem**  How can a benchmark verify complex terminal tasks consistently?

**Contribution**  The 2026 paper describes 89 curated terminal tasks and verification mechanisms.

Tasks cover multiple operations and environmental changes beyond repository patches. Record the model, harness, timeouts and dataset version when reading a leaderboard.

- **Strength**  Measures outcomes across real software environments.
- **Limitation**  Image, timeout and tool differences affect comparability.
- **Use case**  Compare agents on terminal and build tasks.

**Sources**

- **Primary** · Paper · [Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces](https://arxiv.org/abs/2601.11868) · Mike A. Merrill et al. · 2026-01-17

<details><summary>Quick check · Does a successful final command prove task completion?</summary>

No. Check the required files, program behavior and other acceptance criteria.

</details>

**Earlier work**

- [OSWorld](#n-os) · Comparison — Both desktop and terminal tasks can be graded by inspecting the resulting environment.
- [Agent evaluations](#n-evals) · Comparison — Terminal tasks illustrate environment resets, grader design and timeouts.

**Later work**

- [GPT-6.3 Astra](#n-astra) · Comparison — Check the exact terminal benchmark version used on the release page.

Further reading · [SWE-bench](#n-swe)

<a id="n-harness"></a>

### 2026-02-11 · Harness engineering — Making project rules executable

**Problem**  What helps an agent discover project constraints and verify changes?

**Contribution**  An OpenAI team describes how documentation, tools, checks and feedback support coding agents.

A harness surrounds the model with an execution environment and control logic. Treat this report as one team’s experience and test transfer on your own projects.

- **Strength**  Checks turn recurring errors into actionable feedback.
- **Limitation**  Rules and environments require maintenance.
- **Use case**  Support long-lived repositories and repeatable development work.

**Sources**

- **Primary** · Blog · [Harness Engineering: Leveraging Codex in an Agent-First World](https://openai.com/index/harness-engineering/) · OpenAI · 2026-02-11

<details><summary>Quick check · How could you separate a model upgrade from a harness improvement?</summary>

Test all four combinations of the old and new model and environment on fixed tasks.

</details>

**Earlier work**

- [Codex agent](#n-codex) · Uses — Codex development practice incorporates repository constraints and executable feedback.
- [SWE-agent](#n-sweagent) · Comparison — Extend code editing tools to repository documentation, automated checks and reviews.
- [Long-running agents](#n-long) · Comparison — Extend handoff practices to a repository designed to support ongoing agent work.

**Later work**

- [Multi-agent teams](#n-roles) · Comparison — Compare immediate feedback from the environment with independent review.

<a id="n-q35"></a>

### 2026-02-16 · Qwen3.5 — Learning across modalities from pretraining

**Problem**  How can a single foundation model cover several input types efficiently?

**Contribution**  The release describes joint training on multilingual text, images and video.

The first 397B-A17B release accepts text, images and video and produces text. Separate input support, output support and training methods.

- **Strength**  One model can handle mixed inputs.
- **Limitation**  Long video increases resource use and output capabilities need separate checks.
- **Use case**  Read and answer questions about text, images and video together.

**Sources**

- **Primary** · Release · [Qwen3.5, a Natively Multimodal Model Built for High-Efficiency Inference](https://home.alibabagroup.com/en-US/document-1960233590314762240) · Alibaba · 2026-02-16

<details><summary>Quick check · Does accepting video imply video generation?</summary>

No. Video understanding may produce text. Video generation requires an output model for video.

</details>

**Earlier work**

- [Qwen3](#n-qwen) · Extends — Trace Qwen3 reasoning modes into joint image, text and video modeling in Qwen3.5.
- [LLaVA](#n-llava) · Comparison — Compare connecting existing modules with starting joint multimodal training earlier.

**Later work**

- [Full-duplex video](#n-live) · Comparison — Separate understanding recorded video from receiving new frames while speaking.

<a id="n-audit"></a>

### 2026-02-23 · Verified audit — Reviewing high benchmark scores

**Problem**  What explains the remaining failures on a high-scoring benchmark?

**Contribution**  OpenAI investigated tests that reject valid repairs and risks from public answers appearing in training.

The audit targeted a subset that models often failed. Its defect rate cannot be generalized to all 500 tasks or every model.

- **Strength**  Identifies score changes unrelated to model ability.
- **Limitation**  Targeted samples limit general conclusions.
- **Use case**  Audit failure cases and reassess a benchmark.

**Sources**

- **Primary** · Report · [Why SWE-bench Verified No Longer Measures Frontier Coding Capabilities](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) · OpenAI · 2026-02-23
- Report · [AI Index Report 2026 · Technical Performance](https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance) · Stanford HAI · 2026

<details><summary>Quick check · Why is the difficult subset a poor estimate of the whole benchmark?</summary>

Selection favors difficult or flawed tasks. Estimating the population needs representative sampling or weighting.

</details>

**Earlier work**

- [SWE-bench Verified](#n-ver) · Evaluation — A later audit examines faulty tests and possible overlap with training data.

**Later work**

- [SWE-Bench Pro V2](#n-v2) · Comparison — Faulty tests and solution leakage motivate independent benchmark review.

Further reading · [SWE-Bench Pro](#n-pro)

<a id="n-roles"></a>

### 2026-03-24 · Multi-agent teams — Splitting generation and evaluation

**Problem**  How can a system identify mistakes its own generator overlooks?

**Contribution**  Anthropic studied workflows where one agent creates an artifact and another reviews it against explicit criteria.

Break subjective goals into observable criteria. Independent roles can provide actionable feedback, although models can still repeat the same biases.

- **Strength**  A separate reviewer can guide revisions.
- **Limitation**  More calls increase cost and can share systematic errors.
- **Use case**  Create and review complex artifacts in stages.

**Sources**

- **Primary** · Blog · [Harness Design for Long-Running Apps](https://www.anthropic.com/research/harness-design-long-running-apps) · Anthropic · 2026-03-24

<details><summary>Quick check · How should a team compare several agents with one?</summary>

Match total cost or time and use acceptance criteria independent of the internal evaluator.

</details>

**Earlier work**

- [Agent workflows](#n-agent) · Uses — Assign generation and evaluation to separate agents in an iterative workflow.
- [Long-running agents](#n-long) · Extends — Divide long-running work between a generator and an evaluator.
- [GAN](#n-gan) · Comparison — Both separate generation from evaluation, but agent iteration has a different training setup.
- [Codex agent](#n-codex) · Comparison — Compare independent parallel tasks with roles that review each other’s work.
- [Harness engineering](#n-harness) · Comparison — Compare immediate feedback from the environment with independent review.

**Later work**

- [Parallel tool calls](#n-ds41) · Comparison — Distinguish multiple agents with separate roles from one agent calling tools in parallel.

Further reading · [Agent evaluations](#n-evals)

<a id="n-ds4"></a>

### 2026-04-24 · DeepSeek-V4 — Reducing attention costs on long inputs

**Problem**  How can a model reduce memory and computation as history grows?

**Contribution**  The preview describes token compression and sparse attention for processing larger contexts.

Compression reduces historical representation size and sparse selection limits which positions receive direct attention. Window capacity alone does not measure evidence retrieval.

- **Strength**  Fewer historical representations need direct processing.
- **Limitation**  Compression may lose details from earlier positions.
- **Use case**  Study retrieval and reasoning over long documents and repositories.

**Sources**

- Release · [DeepSeek V4 Preview Release](https://api-docs.deepseek.com/news/news260424/) · DeepSeek · 2026-04-24
- **Primary** · Report · [DeepSeek-V4 · Technical Report](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash/blob/553034d7dd9e06c2eeaee68cf85a17d6d4754cf0/DeepSeek_V4.pdf) · DeepSeek · 2026

<details><summary>Quick check · How would you test actual use of a long context?</summary>

Move identical evidence between the beginning, middle and end. Add distractors and measure recall, accuracy, time and memory.

</details>

**Earlier work**

- [DeepSeek-V3](#n-v3) · Extends — Trace latent attention in V3 to compressed and sparse attention in V4.
- [FlashAttention](#n-flash) · Comparison — Compare efficient memory access for exact attention with compression and sparse selection.
- [Mamba](#n-mamba) · Comparison — Compare selective state with compressed attention for long sequences.

**Later work**

- [Parallel tool calls](#n-ds41) · Extends — The later version also targets tool scheduling and end-to-end latency.

<a id="n-curriculum"></a>

### 2026-06-21 · Curriculum RL — Testing whether reasoning coverage expands

**Problem**  Can training address questions near the boundary of existing ability?

**Contribution**  Use repeated sampling to locate weak areas, provide targeted teacher guidance and reinforce the new patterns.

Cai and colleagues report improvements at pass@1 and pass@256 in tested models. Compare the additional teacher signal and task selection with the earlier RLVR study.

- **Strength**  Directs examples toward observed weaknesses.
- **Limitation**  Teacher data and repeated sampling add costs.
- **Use case**  Compare curricula for reasoning coverage.

**Sources**

- **Primary** · Paper · [Curriculum Reinforcement Learning Can Incentivize Reasoning Capacity in LLMs Beyond the Base Model](https://arxiv.org/abs/2606.22317) · Pengxiang Cai et al. · 2026-06-21

<details><summary>Quick check · Does this establish that rewards alone produced new solutions?</summary>

No. Teacher guidance adds information. Ablation experiments are needed to attribute gains.

</details>

**Earlier work**

- [RLVR](#n-rlvr) · Extends — Use repeated samples to locate capability limits, then target guidance and RL.
- [DeepSeek-R1](#n-r1) · Comparison — Compare cold-start demonstrations with teacher examples chosen for current ability.

<a id="n-six"></a>

### 2026-09 · GPT-6 Astra — Reading the limits of a benchmark

**Problem**  How can a team evaluate progress when a benchmark is nearly saturated?

**Contribution**  The release combines reports on complex tool use, scientific tasks and several benchmarks.

Read the announcement alongside the system card. When scores approach the ceiling, check whether a test can still distinguish systems.

- **Strength**  Paired reports reveal some testing assumptions.
- **Limitation**  Public results remain tied to specific settings.
- **Use case**  Review capability reports and design new evaluations.

**Sources**

- Release · [GPT-6 Astra: A New Generation of Intelligence](https://openai.com/index/gpt-6-astra/) · OpenAI · 2026-09
- **Primary** · Report · [GPT-6 Astra System Card](https://deploymentsafety.openai.com/gpt-6-astra) · OpenAI · 2026-09

<details><summary>Quick check · Do identical perfect scores prove equal capabilities?</summary>

No. Try harder held-out tasks and compare cost and reliability.

</details>

**Earlier work**

- [GPT-5](#n-five) · Extends — Compare reports on model and system capabilities across releases in the same family.

**Later work**

- [GPT-6.3 Astra](#n-astra) · Extends — A later family release focuses more on multimodal input and sustained execution.

Further reading · [Verified audit](#n-audit)

<a id="n-v2"></a>

### 2026-10-16 · SWE-Bench Pro V2 — Repairing tasks and isolating evaluation

**Problem**  How can a benchmark reduce ambiguity and contamination from the execution environment?

**Contribution**  The authors revised the public task set and regraded patches in clean environments.

The paper reports 642 tasks and a 51-task Hard subset. Independent reimplementation and human review were used to check whether instructions were adequate.

- **Strength**  Independent checks and clean reruns help isolate patch behavior.
- **Limitation**  Revised tasks require version-matched comparisons.
- **Use case**  Audit a coding benchmark and retest competing systems.

**Sources**

- **Primary** · Paper · [SWE-Bench Pro V2: A Cleaner, Harder-to-Game Coding Benchmark](https://arxiv.org/abs/2610.24206) · Soham Dan et al. · 2026-10-16

<details><summary>Quick check · Does a score change on V2 imply the model changed?</summary>

No. Task selection, wording and grading procedures may have changed.

</details>

**Earlier work**

- [SWE-Bench Pro](#n-pro) · Extends — Revise public Pro tasks and revalidate patches in clean environments.
- [Verified audit](#n-audit) · Comparison — Faulty tests and solution leakage motivate independent benchmark review.

**Later work**

- [Senior SWE-bench](#n-senior) · Comparison — Compare revised fixed tests with tests generated for different solutions.

<a id="n-astra"></a>

### 2026-12-11 · GPT-6.3 Astra — Evaluating multimodal work over time

**Problem**  What measures matter when a system must sustain a complex task?

**Contribution**  OpenAI’s release discusses programming, visual and audio understanding and work across multiple steps.

Read scores and cost per task alongside the system card. Time and verification budgets can change results substantially.

- **Strength**  Brings several work modalities into one evaluation setting.
- **Limitation**  Extra tool calls or time can confound model comparisons.
- **Use case**  Assess end-to-end delivery under a fixed budget.

**Sources**

- **Primary** · Release · [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) · OpenAI · 2026-12-11
- Report · [GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra) · OpenAI · 2026-12-11

<details><summary>Quick check · How can persistent execution modes be compared fairly?</summary>

Fix tasks, data, tools and stop conditions. Report success, total cost, latency and human interventions.

</details>

**Earlier work**

- [GPT-6 Astra](#n-six) · Extends — A later family release focuses more on multimodal input and sustained execution.
- [Long-running agents](#n-long) · Comparison — Compare external work records with persistent task modes for continuity.
- [Terminal-Bench 2.0](#n-terminal) · Comparison — Check the exact terminal benchmark version used on the release page.

**Later work**

- [Claude 5.6](#n-opus) · Comparison — Evaluate these same-month releases using identical deliverables, tools and budgets.

<a id="n-ds41"></a>

### 2026-12-14 · Parallel tool calls — Reducing elapsed time with independent work

**Problem**  Why wait for several independent calls in sequence?

**Contribution**  DeepSeek reported parallel tool calls in the December 14 update to V4.1 Flash.

Independent searches can run together. A dependent step still has to wait for its inputs. Track elapsed time separately from total request volume.

- **Strength**  Parallelism can lower wall-clock time.
- **Limitation**  Coordination costs and dependencies limit gains.
- **Use case**  Query independent documents or logs.

**Sources**

- **Primary** · Release · [DeepSeek-V4.1-Flash-1214: More Autonomy, Less Effort](https://api-docs.deepseek.com/news/news261214/) · DeepSeek · 2026-12-14

<details><summary>Quick check · Can documentation lookup, reading a log and locating code from that log all run at once?</summary>

The first two may be independent. Locating code from the log must wait for its contents.

</details>

**Earlier work**

- [DeepSeek-V4](#n-ds4) · Extends — The later version also targets tool scheduling and end-to-end latency.
- [MCP](#n-mcp) · Comparison — Compare a connection protocol with scheduling independent calls in parallel.
- [Context engineering](#n-ctx) · Comparison — Parallel tools return multiple results. Select which evidence the next call should see.
- [Multi-agent teams](#n-roles) · Comparison — Distinguish multiple agents with separate roles from one agent calling tools in parallel.

<a id="n-live"></a>

### 2026-12-18 · Full-duplex video — Updating speech as a scene changes

**Problem**  How can a voice assistant notice changes while it is talking?

**Contribution**  The GPT-Live-1.2 system card describes processing live audio and video while speaking.

Continuous perception lets a response adjust to changes. Static visual question answering does not measure this ability. The card distinguishes the audio-only Quip variant.

- **Strength**  Shortens the gap between perception and a revised response.
- **Limitation**  Timing, device and network conditions influence behavior.
- **Use case**  Evaluate live demonstrations and dynamic screen questions.

**Sources**

- **Primary** · Report · [GPT-Live-1.2 System Card](https://deploymentsafety.openai.com/gpt-live-1-2) · OpenAI · 2026-12-18

<details><summary>Quick check · What would test simultaneous speech and vision?</summary>

Change a key number on screen after the response starts and measure detection, correction time and accuracy.

</details>

**Earlier work**

- [Sora](#n-sora) · Comparison — Compare producing a coherent clip with perceiving a changing video stream in real time.
- [OSWorld](#n-os) · Comparison — Contrast discrete screen observations with continuous screen input while speaking.
- [Qwen3.5](#n-q35) · Comparison — Separate understanding recorded video from receiving new frames while speaking.

<a id="n-helium"></a>

### 2026-12-18 · Gemini Helium — Reading a model card for serving costs

**Problem**  Which metrics describe the cost of a large batch of tasks?

**Contribution**  Google DeepMind describes adjustable reasoning levels and high-volume parallel workloads.

The model card explains the relationship to Gemini Hydrogen and supported modalities. Measure single-request latency, completed tasks per second and cost per successful task separately.

- **Strength**  Exposes several dimensions of serving efficiency.
- **Limitation**  A single benchmark cannot predict system throughput.
- **Use case**  Plan concurrent inference and parallel subtasks.

**Sources**

- **Primary** · Report · [Gemini Helium · Model Card](https://deepmind.google/models/model-cards/gemini-helium/) · Google DeepMind · 2026-12-18

<details><summary>Quick check · Does lower latency always mean higher throughput?</summary>

No. Scheduling, rate limits and retries affect the batch.

</details>

**Earlier work**

- [Gemini 3](#n-gem) · Comparison — Compare multimodal capabilities and inference throughput across generations.

Further reading · [Test-time compute](#n-ttc) · [Parallel tool calls](#n-ds41)

<a id="n-opus"></a>

### 2026-12-21 · Claude 5.6 — Testing analysis and design with real outputs

**Problem**  How can a model turn visual evidence into a usable, verifiable artifact?

**Contribution**  Anthropic’s Opus 5.6 and Sonnet 5.6 release presents chart reading, design and programming examples.

Use vendor examples to design controlled tests of your own. They do not establish equal improvements across all projects.

- **Strength**  Concrete outputs make it possible to test delivery quality.
- **Limitation**  Selected demonstrations can overstate generality.
- **Use case**  Compare design, chart analysis and front-end work under identical criteria.

**Sources**

- **Primary** · Release · [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) · Anthropic · 2026-12-21

<details><summary>Quick check · How should a report with charts be checked?</summary>

Verify the source data, calculations, visual encoding, conclusions and references separately.

</details>

**Earlier work**

- [GPT-6.3 Astra](#n-astra) · Comparison — Evaluate these same-month releases using identical deliverables, tools and budgets.

Further reading · [Gemini 3](#n-gem) · [Agent evaluations](#n-evals)

<a id="n-senior"></a>

### 2026-12-21 · Senior SWE-bench — Testing engineering judgment

**Problem**  How can an evaluator allow multiple valid implementations while assessing quality?

**Contribution**  The preprint proposes 100 tasks that assess behavior and code quality under incomplete requirements.

Fifty tasks are public and fifty held out. A verification agent adapts tests to each candidate, while a separate judge evaluates code quality. The result is an independent benchmark.

- **Strength**  Separates correctness from engineering quality.
- **Limitation**  Model-based grading requires calibration and human checks.
- **Use case**  Study software tasks with several plausible solutions.

**Sources**

- **Primary** · Paper · [Senior SWE-bench: Evaluating Coding Agents as Senior Software Engineers](https://arxiv.org/abs/2612.35119) · Henry R. Ehrenberg et al. · 2026-12-21

<details><summary>Quick check · Why can two patches that pass tests receive different scores?</summary>

One may respect abstractions and handle edge cases while the other hard-codes examples. Human review can check the rubric.

</details>

**Earlier work**

- [SWE-bench](#n-swe) · Comparison — Move from well-specified fixes to design and quality under incomplete requirements.
- [SWE-Bench Pro](#n-pro) · Comparison — Compare scoring goals under detailed Pro specifications and open-ended Senior requirements.
- [Agent evaluations](#n-evals) · Comparison — Combine execution tests and model grading to examine correctness and engineering quality.
- [SWE-Bench Pro V2](#n-v2) · Comparison — Compare revised fixed tests with tests generated for different solutions.

<a id="n-epoch"></a>

### 2026-12-22 · On-device models — Measuring a gap in benchmark performance

**Problem**  How long did small models take to match earlier benchmark results?

**Contribution**  Epoch AI used the ECI composite to compare laptop-sized open-weight models with frontier models.

The study reported an average gap of about 11.2 months under its chosen hardware, size and time assumptions. Treat it as a historical aggregate, not a forecast.

- **Strength**  Makes a historical trend measurable under stated conditions.
- **Limitation**  An aggregate hides variation across tasks.
- **Use case**  Track models for hardware-constrained deployments.

**Sources**

- **Primary** · Report · [Laptop-Sized Open Models Match Frontier 11 Months Later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) · Epoch AI · 2026-12-22
- Report · [AI Index Report 2026 · Technical Performance](https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance) · Stanford HAI · 2026

<details><summary>Quick check · Will equal composite scores imply equal suitability for a project?</summary>

Test your workload, input length, latency, memory limits and cost of failure.

</details>

**Later work**

- [Local inference](#n-tiny) · Comparison — Connect trends in on-device models to the requirements of one compressed model.

Further reading · [Scaling laws](#n-scale)

<a id="n-tiny"></a>

### 2026-12-28 · Local inference — Separating model size from runtime memory

**Problem**  How can a compressed model fit under real device limits?

**Contribution**  Fermion Research reports compressing a 26.4-billion-parameter model to 4.8 GB and updating low-memory execution on December 28.

This date refers to release 0.3.45. Model files, compute buffers and context caches have different memory costs. Device, software and input length affect reported performance.

- **Strength**  Separates disk usage from runtime requirements.
- **Limitation**  Quality and speed need hardware-specific validation.
- **Use case**  Plan offline inference on devices with limited memory.

**Sources**

- Release · [Release Notes · 0.3.45 · 12 GB NVIDIA Cards](https://www.fermionresearch.com/changelog/) · Fermion Research · 2026-12-28
- **Primary** · Report · [Neutrino-2: Frontier 26B Reasoning in 4.8 GB](https://www.fermionresearch.com/research/neutrino-2/) · Fermion Research · 2026-12

<details><summary>Quick check · Will a 4.8 GB file necessarily run in 5 GB of memory?</summary>

No. Measure peak memory, cache growth, concurrency and speed on your target device.

</details>

**Earlier work**

- [QLoRA](#n-qlora) · Comparison — Distinguish lower memory use during tuning from smaller model files at deployment.
- [PagedAttention](#n-paged) · Comparison — Block allocation helps explain why local memory needs grow with context length.
- [On-device models](#n-epoch) · Comparison — Connect trends in on-device models to the requirements of one compressed model.
