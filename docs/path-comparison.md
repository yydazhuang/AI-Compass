# Transformer to SWE-agent · Path comparison

3 paths combined into 11 nodes, with 6 shared across paths.

Read from start to end. Arrows point forward in time. Dashes mark evaluations or comparisons.

## A CoT · 6 steps

[Transformer](#step-tr) → [GPT](#step-gpt) → [GPT-2](#step-gpt2) → [GPT-3](#step-gpt3) → [CoT](#step-cot) → [ReAct](#step-react) → [SWE-agent](#step-sweagent)

- Transformer → GPT (Uses) Use a causally masked decoder for autoregressive pretraining on general text.
- GPT → GPT-2 (Extends) Scale autoregressive pretraining and test zero-shot transfer across tasks.
- GPT-2 → GPT-3 (Extends) Scale generative pretraining and supply examples in the prompt.
- GPT-3 → CoT (Uses) Add intermediate steps to few-shot examples to test multistep reasoning.
- CoT → ReAct (Extends) Interleave reasoning with actions and let the resulting observations guide the next step.
- ReAct → SWE-agent (Uses) Alternate reasoning, commands and observations in a repository using a dedicated editing interface.

## B BERT / RAG · 4 steps

[Transformer](#step-tr) → [BERT](#step-bert) → [RAG](#step-rag) ⇢ [ReAct](#step-react) → [SWE-agent](#step-sweagent)

- Transformer → BERT (Uses) Use a bidirectional Transformer encoder to learn contextual representations.
- BERT → RAG (Uses) The original dense retriever uses BERT-based question and document encoders.
- RAG → ReAct (Comparison) RAG supplies evidence. ReAct also decides when to act and how to use observations.
- ReAct → SWE-agent (Uses) Alternate reasoning, commands and observations in a repository using a dedicated editing interface.

## C HumanEval / SWE-bench · 6 steps

[Transformer](#step-tr) → [GPT](#step-gpt) → [GPT-2](#step-gpt2) → [GPT-3](#step-gpt3) ⇢ [HumanEval](#step-humaneval) ⇢ [SWE-bench](#step-swe) ⇢ [SWE-agent](#step-sweagent)

- Transformer → GPT (Uses) Use a causally masked decoder for autoregressive pretraining on general text.
- GPT → GPT-2 (Extends) Scale autoregressive pretraining and test zero-shot transfer across tasks.
- GPT-2 → GPT-3 (Extends) Scale generative pretraining and supply examples in the prompt.
- GPT-3 → HumanEval (Comparison) Move from completing text to testing generated functions with unit tests.
- HumanEval → SWE-bench (Comparison) Move from completing one function to fixing real issues across a repository.
- SWE-bench → SWE-agent (Evaluation) SWE-bench supplies repository tasks and tests. SWE-agent submits patches for scoring.

## Forks and merges

Labels follow the original arrows. Paths sharing an edge count as one branch. Trade-offs and applications summarize the cited sources for study.

### Transformer · Fork

Transformer → SWE-agent ｜ 2  destinations ｜ 3 paths

GPT predicts the next token from the left. BERT reads both sides. Does the task require new text or recognizing and retrieving existing evidence?

- A, C Transformer → GPT (Uses) Use a causally masked decoder for autoregressive pretraining on general text.
- B Transformer → BERT (Uses) Use a bidirectional Transformer encoder to learn contextual representations.

| Dimension | A · Reasoning and action | B · Retrieving evidence | C · Testing code |
| --- | --- | --- | --- |
| Path | Transformer → GPT → GPT-2 → GPT-3 → CoT → ReAct → SWE-agent | Transformer → BERT → RAG ⇢ ReAct → SWE-agent | Transformer → GPT → GPT-2 → GPT-3 ⇢ HumanEval ⇢ SWE-bench ⇢ SWE-agent |
| Problem | How can a model correct a mistaken plan when it needs new evidence? | What if an answer depends on a recent or internal document? | Does a generated function or patch meet the requirements and preserve existing behavior? |
| Method | Show intermediate steps with CoT, then alternate reasoning, actions and observations with ReAct. | Encode queries and passages for retrieval, then generate an answer using the retrieved evidence. | Compare function-level unit tests with repository-level issue and regression tests. |
| Strengths | New results can change the plan immediately. | Update the index independently and inspect the retrieved passages. | Executable checks make failures observable. |
| Limitations | Tool calls add latency. Incorrect feedback can cause loops, so bound the steps and check outcomes. | Missing or irrelevant passages can mislead the generator. | Tests may miss equivalent solutions or overlook defects. |
| Use cases | Read a failed test, locate the code, make a change and rerun it. | Answer questions against a versioned technical manual. | Track regressions and inspect failing patches. |
| Key sources | [CoT](https://arxiv.org/abs/2201.11903), [ReAct](https://arxiv.org/abs/2210.03629) | [BERT](https://arxiv.org/abs/1810.04805), [RAG](https://arxiv.org/abs/2005.11401) | [HumanEval](https://arxiv.org/abs/2107.03374), [SWE-bench](https://arxiv.org/abs/2310.06770) |

### GPT-3 · Fork

GPT-3 → SWE-agent ｜ 2  destinations ｜ 2 paths

Decomposition helps produce a solution. Executable tests check whether that solution behaves correctly.

- A GPT-3 → CoT (Uses) Add intermediate steps to few-shot examples to test multistep reasoning.
- C GPT-3 → HumanEval (Comparison) Move from completing text to testing generated functions with unit tests.

| Dimension | A · Reasoning and action | C · Testing code |
| --- | --- | --- |
| Path | GPT-3 → CoT → ReAct → SWE-agent | GPT-3 ⇢ HumanEval ⇢ SWE-bench ⇢ SWE-agent |
| Problem | How can a model correct a mistaken plan when it needs new evidence? | Does a generated function or patch meet the requirements and preserve existing behavior? |
| Method | Show intermediate steps with CoT, then alternate reasoning, actions and observations with ReAct. | Compare function-level unit tests with repository-level issue and regression tests. |
| Strengths | New results can change the plan immediately. | Executable checks make failures observable. |
| Limitations | Tool calls add latency. Incorrect feedback can cause loops, so bound the steps and check outcomes. | Tests may miss equivalent solutions or overlook defects. |
| Use cases | Read a failed test, locate the code, make a change and rerun it. | Track regressions and inspect failing patches. |
| Key sources | [CoT](https://arxiv.org/abs/2201.11903), [ReAct](https://arxiv.org/abs/2210.03629) | [HumanEval](https://arxiv.org/abs/2107.03374), [SWE-bench](https://arxiv.org/abs/2310.06770) |

### ReAct · Merge

Transformer → ReAct ｜ 2  sources ｜ 2 paths

CoT helps decompose a problem. Retrieval adds evidence. ReAct adapts actions to observations and can work without a fixed RAG pipeline.

- A CoT → ReAct (Extends) Interleave reasoning with actions and let the resulting observations guide the next step.
- B RAG → ReAct (Comparison) RAG supplies evidence. ReAct also decides when to act and how to use observations.

| Dimension | A · Reasoning and action | B · Retrieving evidence |
| --- | --- | --- |
| Path | Transformer → GPT → GPT-2 → GPT-3 → CoT → ReAct | Transformer → BERT → RAG ⇢ ReAct |
| Problem | How can a model correct a mistaken plan when it needs new evidence? | What if an answer depends on a recent or internal document? |
| Method | Show intermediate steps with CoT, then alternate reasoning, actions and observations with ReAct. | Encode queries and passages for retrieval, then generate an answer using the retrieved evidence. |
| Strengths | New results can change the plan immediately. | Update the index independently and inspect the retrieved passages. |
| Limitations | Tool calls add latency. Incorrect feedback can cause loops, so bound the steps and check outcomes. | Missing or irrelevant passages can mislead the generator. |
| Use cases | Read a failed test, locate the code, make a change and rerun it. | Answer questions against a versioned technical manual. |
| Key sources | [CoT](https://arxiv.org/abs/2201.11903), [ReAct](https://arxiv.org/abs/2210.03629) | [BERT](https://arxiv.org/abs/1810.04805), [RAG](https://arxiv.org/abs/2005.11401) |

### SWE-agent · Merge

Transformer → SWE-agent ｜ 2  sources ｜ 3 paths

ReAct organizes actions. SWE-bench provides tasks and tests. One guides execution and the other measures outcomes.

- A, B ReAct → SWE-agent (Uses) Alternate reasoning, commands and observations in a repository using a dedicated editing interface.
- C SWE-bench → SWE-agent (Evaluation) SWE-bench supplies repository tasks and tests. SWE-agent submits patches for scoring.

| Dimension | A · Reasoning and action | B · Retrieving evidence | C · Testing code |
| --- | --- | --- | --- |
| Path | Transformer → GPT → GPT-2 → GPT-3 → CoT → ReAct → SWE-agent | Transformer → BERT → RAG ⇢ ReAct → SWE-agent | Transformer → GPT → GPT-2 → GPT-3 ⇢ HumanEval ⇢ SWE-bench ⇢ SWE-agent |
| Problem | How can a model correct a mistaken plan when it needs new evidence? | What if an answer depends on a recent or internal document? | Does a generated function or patch meet the requirements and preserve existing behavior? |
| Method | Show intermediate steps with CoT, then alternate reasoning, actions and observations with ReAct. | Encode queries and passages for retrieval, then generate an answer using the retrieved evidence. | Compare function-level unit tests with repository-level issue and regression tests. |
| Strengths | New results can change the plan immediately. | Update the index independently and inspect the retrieved passages. | Executable checks make failures observable. |
| Limitations | Tool calls add latency. Incorrect feedback can cause loops, so bound the steps and check outcomes. | Missing or irrelevant passages can mislead the generator. | Tests may miss equivalent solutions or overlook defects. |
| Use cases | Read a failed test, locate the code, make a change and rerun it. | Answer questions against a versioned technical manual. | Track regressions and inspect failing patches. |
| Key sources | [CoT](https://arxiv.org/abs/2201.11903), [ReAct](https://arxiv.org/abs/2210.03629) | [BERT](https://arxiv.org/abs/1810.04805), [RAG](https://arxiv.org/abs/2005.11401) | [HumanEval](https://arxiv.org/abs/2107.03374), [SWE-bench](https://arxiv.org/abs/2310.06770) |

## Milestones and sources

<a id="step-tr"></a>

### 2017 Transformer · A / B / C

**Problem**  Recurrent networks train sequentially and pass distant information through many steps.

**Contribution**  Multi-head attention lets each position read relevant information from other visible positions.

**Paper** [Attention Is All You Need](https://arxiv.org/abs/1706.03762) Ashish Vaswani et al. · 2017-06-12

<a id="step-gpt"></a>

### 2018 GPT · A / C

**Problem**  How can tasks with limited labels benefit from abundant text?

**Contribution**  Pretrain a causal Transformer decoder on unlabeled text, then fine-tune it with labeled examples.

**Paper** [Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf) Alec Radford et al. · 2018-06

<a id="step-bert"></a>

### 2018 BERT · B

**Problem**  How can an encoder use the whole sentence to interpret a word?

**Contribution**  Mask some tokens and train a Transformer encoder to reconstruct them from left and right context.

**Paper** [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805) Jacob Devlin et al. · 2018-10-11

<a id="step-gpt2"></a>

### 2019 GPT-2 · A / C

**Problem**  Can a model attempt a new task without another round of fine-tuning?

**Contribution**  A larger language model can attempt some new tasks by continuing a carefully chosen text prefix.

**Paper** [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf) Alec Radford et al. · 2019-02

<a id="step-rag"></a>

### 2020 RAG · B

**Problem**  How can a system update knowledge and make its evidence easier to check?

**Contribution**  Retrieve relevant passages from an external index, then generate an answer conditioned on that evidence.

**Paper** [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) Patrick Lewis et al. · 2020-05-22

<a id="step-gpt3"></a>

### 2020 GPT-3 · A / C

**Problem**  How can examples clarify the task when a zero-shot prompt is ambiguous?

**Contribution**  Supply instructions, a few input-output examples and a new question without updating weights at inference time.

**Paper** [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) Tom B. Brown et al. · 2020-05-28

<a id="step-humaneval"></a>

### 2021 HumanEval · C

**Problem**  How can an evaluator accept different programs that implement the same behavior?

**Contribution**  The Codex paper introduced HumanEval to check generated function implementations with tests.

**Paper** [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374) Mark Chen et al. · 2021-07-07

<a id="step-cot"></a>

### 2022 CoT · A

**Problem**  Answer-only examples can leave a model guessing how to solve a multistep task.

**Contribution**  Few-shot examples include intermediate reasoning, showing how to decompose a multistep problem.

**Paper** [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903) Jason Wei et al. · 2022-01-28

<a id="step-react"></a>

### 2022 ReAct · A / B

**Problem**  Static reasoning cannot obtain fresh evidence or react to unexpected results.

**Contribution**  An agent chooses an action, observes the result and uses that evidence to decide what to do next.

**Paper** [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) Shunyu Yao et al. · 2022-10-06

<a id="step-swe"></a>

### 2023 SWE-bench · C

**Problem**  Can a system diagnose and fix an issue across files without causing regressions?

**Contribution**  A system receives a GitHub issue and a repository snapshot, then submits a patch for testing.

**Paper** [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) Carlos E. Jimenez et al. · 2023-10-10

<a id="step-sweagent"></a>

### 2024 SWE-agent · A / B / C

**Problem**  How can an agent avoid losing context while fixing issues across a repository?

**Contribution**  Give an agent tools to find files, read focused excerpts, edit code and inspect test feedback.

**Paper** [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) John Yang et al. · 2024-05-06
