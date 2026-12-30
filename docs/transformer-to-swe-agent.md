# Transformer to SWE-agent · Study path

Technical path ｜ 7 milestones

Solid links indicate use or extension. Dates refer to the first public record of the paper or event.

[Transformer](#n-tr) / [GPT](#n-gpt) / [GPT-2](#n-gpt2) / [GPT-3](#n-gpt3) / [CoT](#n-cot) / [ReAct](#n-react) / [SWE-agent](#n-sweagent)

<a id="n-tr"></a>

## 1 Transformer · 2017

**Problem**  Recurrent networks train sequentially and pass distant information through many steps.

**Contribution**  Multi-head attention lets each position read relevant information from other visible positions.

**Paper** [Attention Is All You Need](https://arxiv.org/abs/1706.03762) Ashish Vaswani et al. · 2017-06-12

**Quick check**  Why does GPT use a causal mask?

<details><summary>Reveal answer</summary>

It hides future tokens during training so prediction uses only information available at generation time.

</details>

<a id="n-gpt"></a>

## 2 GPT · 2018

**Uses** Transformer → GPT Use a causally masked decoder for autoregressive pretraining on general text.

**Problem**  How can tasks with limited labels benefit from abundant text?

**Contribution**  Pretrain a causal Transformer decoder on unlabeled text, then fine-tune it with labeled examples.

**Paper** [Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf) Alec Radford et al. · 2018-06

**Quick check**  Where do pretraining labels come from?

<details><summary>Reveal answer</summary>

The next token in the original sequence is the target for the current prefix.

</details>

<a id="n-gpt2"></a>

## 3 GPT-2 · 2019

**Extends** GPT → GPT-2 Scale autoregressive pretraining and test zero-shot transfer across tasks.

**Problem**  Can a model attempt a new task without another round of fine-tuning?

**Contribution**  A larger language model can attempt some new tasks by continuing a carefully chosen text prefix.

**Paper** [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf) Alec Radford et al. · 2019-02

**Quick check**  Does zero-shot mean the model has never seen relevant knowledge?

<details><summary>Reveal answer</summary>

No. It means the evaluation prompt gives no worked examples of the task.

</details>

<a id="n-gpt3"></a>

## 4 GPT-3 · 2020

**Extends** GPT-2 → GPT-3 Scale generative pretraining and supply examples in the prompt.

**Problem**  How can examples clarify the task when a zero-shot prompt is ambiguous?

**Contribution**  Supply instructions, a few input-output examples and a new question without updating weights at inference time.

**Paper** [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) Tom B. Brown et al. · 2020-05-28

**Quick check**  Is giving three examples in a conversation fine-tuning?

<details><summary>Reveal answer</summary>

No. Demonstrations change the input. Fine-tuning changes parameters through training.

</details>

<a id="n-cot"></a>

## 5 CoT · 2022

**Uses** GPT-3 → CoT Add intermediate steps to few-shot examples to test multistep reasoning.

**Problem**  Answer-only examples can leave a model guessing how to solve a multistep task.

**Contribution**  Few-shot examples include intermediate reasoning, showing how to decompose a multistep problem.

**Paper** [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903) Jason Wei et al. · 2022-01-28

**Quick check**  How does CoT differ from ReAct?

<details><summary>Reveal answer</summary>

CoT demonstrates intermediate reasoning. ReAct also takes actions and changes course after new observations.

</details>

<a id="n-react"></a>

## 6 ReAct · 2022

**Extends** CoT → ReAct Interleave reasoning with actions and let the resulting observations guide the next step.

**Problem**  Static reasoning cannot obtain fresh evidence or react to unexpected results.

**Contribution**  An agent chooses an action, observes the result and uses that evidence to decide what to do next.

**Paper** [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) Shunyu Yao et al. · 2022-10-06

**Quick check**  Does receiving tool output mean the agent is doing reinforcement learning?

<details><summary>Reveal answer</summary>

No. ReAct describes an execution loop. Observations can update context without changing any weights.

</details>

<a id="n-sweagent"></a>

## 7 SWE-agent · 2024

**Uses** ReAct → SWE-agent Alternate reasoning, commands and observations in a repository using a dedicated editing interface.

**Problem**  How can an agent avoid losing context while fixing issues across a repository?

**Contribution**  Give an agent tools to find files, read focused excerpts, edit code and inspect test feedback.

**Paper** [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) John Yang et al. · 2024-05-06

**Quick check**  How would you isolate the effect of a new editor?

<details><summary>Reveal answer</summary>

Hold the model, tasks, environment and budget fixed. Compare solve rates, failure types and time with only the editor changed.

</details>
