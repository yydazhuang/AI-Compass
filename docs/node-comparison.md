# CoT, RAG, ReAct, SWE-agent · Comparison

**Shared example**  Fix a failing test. The four techniques illustrate decomposition, finding evidence, deciding what to do and implementing a fix. Combine them as needed.

| Dimension | CoT · 2022 | RAG · 2020 | ReAct · 2022 | SWE-agent · 2024 |
| --- | --- | --- | --- | --- |
| Role | Chain-of-thought prompting | Retrieval-augmented generation | Reasoning and acting | Software engineering agent |
| Core idea | Show intermediate steps in a few examples to guide the model through a complex problem. | Retrieve relevant passages from an external collection and generate an answer conditioned on the question and evidence. | Alternate reasoning, external actions and observations. Use tool results to decide what to do next. | Connect an action loop to a repository interface designed for search, focused reading, editing and test feedback. |
| Problem | Examples with only final answers can leave out essential calculations. | Model knowledge may be missing, stale or difficult to trace, especially for internal documents. | Static reasoning cannot collect new evidence or respond to unexpected results on its own. | Real fixes require investigation across files. Long command output can crowd out useful context. |
| Strengths | Task decomposition can be prompted without parameter updates. | Documents can be updated independently of model weights. | Observations can correct the plan and leave an auditable trace. | Targeted tools make repeated edits and checks easier to follow. |
| Limitations | Reasoning can be wrong and a prompt alone cannot fetch new evidence. | Missing or stale evidence can still yield incorrect answers. | Tool calls cost time and faulty feedback can lead to loops. | Success depends on the environment, model and time budget. Patches still need review. |
| Use cases | Solve multistep tasks with sufficient inputs and checkable answers. | Answer questions about changing documentation. | Search, inspect and verify evidence across multiple steps. | Repair reproducible issues in isolated repositories with working tests. |
| Same task | Break down a failure into input format, boundary conditions and expected output. | Look up the API documentation for the affected version and check parameter changes. | Run the failing test, then use the error to choose a file to inspect. | Locate the function, edit a patch and run regression tests to deliver a reviewable change. |
| Connections | Led to ReAct, SWE-agent · Indirect link, RAG · Complementary | ReAct · Comparison, CoT · Complementary, SWE-agent · Complementary | Used by SWE-agent, Builds on CoT, RAG · Comparison | Uses ReAct, CoT · Indirect link, RAG · Complementary |
| Papers and sources | [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903) Jason Wei et al. · 2022-01-28 (Paper) | [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) Patrick Lewis et al. · 2020-05-22 (Paper) | [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) Shunyu Yao et al. · 2022-10-06 (Paper) | [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) John Yang et al. · 2024-05-06 (Paper) |

## Pairwise relationships

Arrows point forward in time. Dashes show evaluation or comparison. Complementary pairings suggest ways to combine techniques without assuming direct inheritance.

- **Complementary · RAG and CoT** CoT structures reasoning. RAG finds external evidence. You can retrieve documents before working through a decision or use either technique independently.
- **Extends · CoT → ReAct** ReAct inserts actions and observations between reasoning steps. This allows new evidence to inform decisions. CoT alone does not call tools.
- **Indirect link · CoT → ReAct → SWE-agent** Follow CoT through ReAct to SWE-agent to see how decomposition meets tool feedback. SWE-agent also needs an interface to the repository.
- **Comparison · RAG ⇢ ReAct** RAG focuses on the evidence to retrieve and how to use it. ReAct can decide when to search, whether to check again or when to try another tool. Neither requires the other.
- **Complementary · RAG and SWE-agent** Retrieve versioned documentation, then let the agent edit and test code. File search on its own is only one part of a RAG pipeline.
- **Uses · ReAct → SWE-agent** SWE-agent uses a ReAct-style action and observation loop with specialized interfaces for files, error localization and testing.

A milestone and its source may have different dates. Strengths, limitations and applications summarize the sources. Results depend on task and evaluation conditions.
