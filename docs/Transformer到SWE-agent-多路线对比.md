# Transformer 到 SWE-agent · 多路线对比

3 条路线，合并为 11 个节点，其中 6 个由多条路线共用。

按所选起点到终点的顺序阅读。箭头保留时间方向，虚线表示评测或对读关系。

## A　思维链 CoT　·　6 步

[Transformer](#step-tr) → [GPT](#step-gpt) → [GPT-2](#step-gpt2) → [GPT-3](#step-gpt3) → [思维链 CoT](#step-cot) → [ReAct](#step-react) → [SWE-agent](#step-sweagent)

- Transformer → GPT（采用）　保留解码器和因果掩码，改用通用文本做自回归预训练。
- GPT → GPT-2（演进）　扩大自回归预训练，检验同一模型的零样本任务迁移。
- GPT-2 → GPT-3（演进）　扩大生成式预训练，在提示中加入少量任务示例。
- GPT-3 → 思维链 CoT（采用）　在少样本示范里写出中间推导，观察多步问题的表现。
- 思维链 CoT → ReAct（演进）　在中间推理步骤之间插入外部行动，并让观察结果影响下一步。
- ReAct → SWE-agent（采用）　在代码仓库里交替推理、执行命令、读取结果，并设计专用编辑界面。

## B　BERT / RAG　·　4 步

[Transformer](#step-tr) → [BERT](#step-bert) → [RAG](#step-rag) ⇢ [ReAct](#step-react) → [SWE-agent](#step-sweagent)

- Transformer → BERT（采用）　以双向 Transformer 编码器学习上下文表示。
- BERT → RAG（采用）　原始 RAG 的稠密检索组件使用基于 BERT 的问题与文档编码器。
- RAG → ReAct（对读）　RAG 提供检索证据，ReAct 还要决定何时行动及怎样利用返回结果。
- ReAct → SWE-agent（采用）　在代码仓库里交替推理、执行命令、读取结果，并设计专用编辑界面。

## C　HumanEval / SWE-bench　·　6 步

[Transformer](#step-tr) → [GPT](#step-gpt) → [GPT-2](#step-gpt2) → [GPT-3](#step-gpt3) ⇢ [HumanEval](#step-humaneval) ⇢ [SWE-bench](#step-swe) ⇢ [SWE-agent](#step-sweagent)

- Transformer → GPT（采用）　保留解码器和因果掩码，改用通用文本做自回归预训练。
- GPT → GPT-2（演进）　扩大自回归预训练，检验同一模型的零样本任务迁移。
- GPT-2 → GPT-3（演进）　扩大生成式预训练，在提示中加入少量任务示例。
- GPT-3 → HumanEval（对读）　代码模型的能力从文本续写扩展到用单元测试判定函数行为。
- HumanEval → SWE-bench（对读）　从补全一个函数转向理解真实仓库并提交跨文件修复。
- SWE-bench → SWE-agent（评测）　SWE-bench 提供仓库任务与测试，SWE-agent 提交补丁接受评分。

## 分叉与汇合

按技术箭头的原方向划分。多条路线共用同一条边时只计一支。优势、局限和适用场景是结合原文整理的学习建议。

### Transformer · 分叉点

Transformer → SWE-agent　｜　2 个去向　｜　3 条路线

GPT 用左侧上下文预测下一词元，BERT 借两侧上下文理解文本。比较这两支时，先看任务需要生成新内容，还是识别和检索已有证据。

- A、C　Transformer → GPT（采用）　保留解码器和因果掩码，改用通用文本做自回归预训练。
- B　Transformer → BERT（采用）　以双向 Transformer 编码器学习上下文表示。

| 对比维度 | A · 推理与行动 | B · 检索与证据 | C · 代码验证与评测 |
| --- | --- | --- | --- |
| 路径 | Transformer → GPT → GPT-2 → GPT-3 → 思维链 CoT → ReAct → SWE-agent | Transformer → BERT → RAG ⇢ ReAct → SWE-agent | Transformer → GPT → GPT-2 → GPT-3 ⇢ HumanEval ⇢ SWE-bench ⇢ SWE-agent |
| 要解决的问题 | 只靠已有信息分解问题，推错后怎样获取新证据来纠正？ | 回答依赖最新文档或项目内部事实，模型从哪里取得可靠依据？ | 生成的函数或补丁真的满足需求吗？修改后原有功能还正常吗？ |
| 技术做法 | 用 CoT 示范问题分解，再用 ReAct 交替组织推理、工具操作和观察。 | 用双向编码器表示问题和文档，按相似度检索，再让 RAG 结合相关段落作答。 | 从 HumanEval 的函数单测延伸到 SWE-bench 的仓库级任务，用修复测试与回归测试检查行为。 |
| 优势 | 拿到新结果就能调整计划，适合边做边查的任务。 | 文档可以独立更新，读者能回到原文核查答案。 | 可重复执行相同测试，允许不同的正确实现，也能发现部分回归。 |
| 局限 | 每轮调用增加延迟，错误反馈可能诱发重复尝试。还要限制步数并核验结果。 | 漏检、过时资料或相似但不相关的片段都会误导生成，检索本身也不能验证代码。 | 测试覆盖可能不全，也可能排斥合理实现。分数受环境和尝试次数影响。 |
| 适用场景 | 修复可复现的缺陷。先读失败用例，定位代码，修改后重跑测试。 | 核对某个版本的 API、查找仓库规范，或回答需要引用依据的问题。 | 在相同题集、模型预算和环境下比较编程智能体，复核失败补丁。 |
| 重点原文 | [思维链 CoT](https://arxiv.org/abs/2201.11903)、[ReAct](https://arxiv.org/abs/2210.03629) | [BERT](https://arxiv.org/abs/1810.04805)、[RAG](https://arxiv.org/abs/2005.11401) | [HumanEval](https://arxiv.org/abs/2107.03374)、[SWE-bench](https://arxiv.org/abs/2310.06770) |

### GPT-3 · 分叉点

GPT-3 → SWE-agent　｜　2 个去向　｜　2 条路线

处理代码任务时，既要考虑如何分解难题，也要检查交付的程序是否正确。推导帮助形成答案，执行测试负责检验行为。

- A　GPT-3 → 思维链 CoT（采用）　在少样本示范里写出中间推导，观察多步问题的表现。
- C　GPT-3 → HumanEval（对读）　代码模型的能力从文本续写扩展到用单元测试判定函数行为。

| 对比维度 | A · 推理与行动 | C · 代码验证与评测 |
| --- | --- | --- |
| 路径 | GPT-3 → 思维链 CoT → ReAct → SWE-agent | GPT-3 ⇢ HumanEval ⇢ SWE-bench ⇢ SWE-agent |
| 要解决的问题 | 只靠已有信息分解问题，推错后怎样获取新证据来纠正？ | 生成的函数或补丁真的满足需求吗？修改后原有功能还正常吗？ |
| 技术做法 | 用 CoT 示范问题分解，再用 ReAct 交替组织推理、工具操作和观察。 | 从 HumanEval 的函数单测延伸到 SWE-bench 的仓库级任务，用修复测试与回归测试检查行为。 |
| 优势 | 拿到新结果就能调整计划，适合边做边查的任务。 | 可重复执行相同测试，允许不同的正确实现，也能发现部分回归。 |
| 局限 | 每轮调用增加延迟，错误反馈可能诱发重复尝试。还要限制步数并核验结果。 | 测试覆盖可能不全，也可能排斥合理实现。分数受环境和尝试次数影响。 |
| 适用场景 | 修复可复现的缺陷。先读失败用例，定位代码，修改后重跑测试。 | 在相同题集、模型预算和环境下比较编程智能体，复核失败补丁。 |
| 重点原文 | [思维链 CoT](https://arxiv.org/abs/2201.11903)、[ReAct](https://arxiv.org/abs/2210.03629) | [HumanEval](https://arxiv.org/abs/2107.03374)、[SWE-bench](https://arxiv.org/abs/2310.06770) |

### ReAct · 汇合点

Transformer → ReAct　｜　2 个来源　｜　2 条路线

思维链提供分解问题的思路，检索可以补充外部证据。ReAct 的关键是根据观察调整行动，使用它并不要求部署固定的 RAG 模块。

- A　思维链 CoT → ReAct（演进）　在中间推理步骤之间插入外部行动，并让观察结果影响下一步。
- B　RAG → ReAct（对读）　RAG 提供检索证据，ReAct 还要决定何时行动及怎样利用返回结果。

| 对比维度 | A · 推理与行动 | B · 检索与证据 |
| --- | --- | --- |
| 路径 | Transformer → GPT → GPT-2 → GPT-3 → 思维链 CoT → ReAct | Transformer → BERT → RAG ⇢ ReAct |
| 要解决的问题 | 只靠已有信息分解问题，推错后怎样获取新证据来纠正？ | 回答依赖最新文档或项目内部事实，模型从哪里取得可靠依据？ |
| 技术做法 | 用 CoT 示范问题分解，再用 ReAct 交替组织推理、工具操作和观察。 | 用双向编码器表示问题和文档，按相似度检索，再让 RAG 结合相关段落作答。 |
| 优势 | 拿到新结果就能调整计划，适合边做边查的任务。 | 文档可以独立更新，读者能回到原文核查答案。 |
| 局限 | 每轮调用增加延迟，错误反馈可能诱发重复尝试。还要限制步数并核验结果。 | 漏检、过时资料或相似但不相关的片段都会误导生成，检索本身也不能验证代码。 |
| 适用场景 | 修复可复现的缺陷。先读失败用例，定位代码，修改后重跑测试。 | 核对某个版本的 API、查找仓库规范，或回答需要引用依据的问题。 |
| 重点原文 | [思维链 CoT](https://arxiv.org/abs/2201.11903)、[ReAct](https://arxiv.org/abs/2210.03629) | [BERT](https://arxiv.org/abs/1810.04805)、[RAG](https://arxiv.org/abs/2005.11401) |

### SWE-agent · 汇合点

Transformer → SWE-agent　｜　2 个来源　｜　3 条路线

ReAct 组织智能体怎样行动，SWE-bench 提供任务和验收测试。两者分别参与执行和评测，可以同时使用。

- A、B　ReAct → SWE-agent（采用）　在代码仓库里交替推理、执行命令、读取结果，并设计专用编辑界面。
- C　SWE-bench → SWE-agent（评测）　SWE-bench 提供仓库任务与测试，SWE-agent 提交补丁接受评分。

| 对比维度 | A · 推理与行动 | B · 检索与证据 | C · 代码验证与评测 |
| --- | --- | --- | --- |
| 路径 | Transformer → GPT → GPT-2 → GPT-3 → 思维链 CoT → ReAct → SWE-agent | Transformer → BERT → RAG ⇢ ReAct → SWE-agent | Transformer → GPT → GPT-2 → GPT-3 ⇢ HumanEval ⇢ SWE-bench ⇢ SWE-agent |
| 要解决的问题 | 只靠已有信息分解问题，推错后怎样获取新证据来纠正？ | 回答依赖最新文档或项目内部事实，模型从哪里取得可靠依据？ | 生成的函数或补丁真的满足需求吗？修改后原有功能还正常吗？ |
| 技术做法 | 用 CoT 示范问题分解，再用 ReAct 交替组织推理、工具操作和观察。 | 用双向编码器表示问题和文档，按相似度检索，再让 RAG 结合相关段落作答。 | 从 HumanEval 的函数单测延伸到 SWE-bench 的仓库级任务，用修复测试与回归测试检查行为。 |
| 优势 | 拿到新结果就能调整计划，适合边做边查的任务。 | 文档可以独立更新，读者能回到原文核查答案。 | 可重复执行相同测试，允许不同的正确实现，也能发现部分回归。 |
| 局限 | 每轮调用增加延迟，错误反馈可能诱发重复尝试。还要限制步数并核验结果。 | 漏检、过时资料或相似但不相关的片段都会误导生成，检索本身也不能验证代码。 | 测试覆盖可能不全，也可能排斥合理实现。分数受环境和尝试次数影响。 |
| 适用场景 | 修复可复现的缺陷。先读失败用例，定位代码，修改后重跑测试。 | 核对某个版本的 API、查找仓库规范，或回答需要引用依据的问题。 | 在相同题集、模型预算和环境下比较编程智能体，复核失败补丁。 |
| 重点原文 | [思维链 CoT](https://arxiv.org/abs/2201.11903)、[ReAct](https://arxiv.org/abs/2210.03629) | [BERT](https://arxiv.org/abs/1810.04805)、[RAG](https://arxiv.org/abs/2005.11401) | [HumanEval](https://arxiv.org/abs/2107.03374)、[SWE-bench](https://arxiv.org/abs/2310.06770) |

## 节点与原文

<a id="step-tr"></a>

### 2017　Transformer　·　A / B / C

**问题**　循环网络按顺序读句子，训练难并行。相距很远的两个词还要经过多步传递才能交换信息。

**改进与贡献**　用多头自注意力让每个位置直接读取相关位置，再加入位置信息。训练时可以并行处理多个词元，缩短远距离信息的传递路径。

**论文**　[Attention Is All You Need](https://arxiv.org/abs/1706.03762)　Ashish Vaswani 等 · 2017-06-12

<a id="step-gpt"></a>

### 2018　GPT　·　A / C

**问题**　文本很多，但问答、分类、推断等任务各自的标注样本有限。如何让不同任务共享语言知识？

**改进与贡献**　保留 Transformer 的解码器结构，先在未标注文本上预测下一个词元，再用少量任务数据微调，让一套预训练参数服务多种任务。

**论文**　[Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)　Alec Radford 等 · 2018-06

<a id="step-bert"></a>

### 2018　BERT　·　B

**问题**　只根据左侧文字预测下一个词时，难以同时利用空白两侧的语义。

**改进与贡献**　随机遮住一部分词元，让双向 Transformer 编码器结合左右上下文恢复它们。

**论文**　[BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805)　Jacob Devlin 等 · 2018-10-11

<a id="step-gpt2"></a>

### 2019　GPT-2　·　A / C

**问题**　如果每换一个任务都要再准备标签和微调模型，部署新任务仍然很慢。

**改进与贡献**　扩大模型和训练语料，把摘要、翻译等任务写成自然的文本前缀，检验只靠续写能否在部分新任务上实现零样本迁移。

**论文**　[Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)　Alec Radford 等 · 2019-02

<a id="step-rag"></a>

### 2020　RAG　·　B

**问题**　知识全部存在参数里时，更新事实成本高，回答也很难追溯出处。

**改进与贡献**　先从外部文档索引检索相关段落，再让生成器结合问题和证据组织答案。

**论文**　[Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)　Patrick Lewis 等 · 2020-05-22

<a id="step-gpt3"></a>

### 2020　GPT-3　·　A / C

**问题**　零样本提示未必能说清题意和输出格式，能否只给几个例子，便让模型适应新任务？

**改进与贡献**　在同一段提示里放入任务说明、少量输入输出示例和待答问题。模型通过上下文学习完成任务，推理时无需更新权重。

**论文**　[Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)　Tom B. Brown 等 · 2020-05-28

<a id="step-humaneval"></a>

### 2021　HumanEval　·　C

**问题**　功能相同的程序可能写法完全不同，只比较生成文本与参考代码容易误判。

**改进与贡献**　让模型补全函数并运行单元测试，用 pass@k 衡量多次采样中至少一份通过的概率。

**论文**　[Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374)　Mark Chen 等 · 2021-07-07

<a id="step-cot"></a>

### 2022　思维链 CoT　·　A

**问题**　普通少样本示例只给出问题和答案。遇到要先算中间量的题，模型容易直接猜结论。

**改进与贡献**　在少量示例中加入中间推导，示范如何分解多步问题。论文在部分大模型的算术、常识和符号任务上观察到改善。

**论文**　[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903)　Jason Wei 等 · 2022-01-28

<a id="step-react"></a>

### 2022　ReAct　·　A / B

**问题**　只在提示里推导时，模型缺少新证据来纠正错误。单独调用工具又难以根据结果调整计划。

**改进与贡献**　把中间推理、外部行动和环境观察交替组织起来。模型可以先检索或执行命令，再用新证据决定下一步。

**论文**　[ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)　Shunyu Yao 等 · 2022-10-06

<a id="step-swe"></a>

### 2023　SWE-bench　·　C

**问题**　写对一个函数无法说明系统能读懂大型代码库、定位错误并避免引入回归。

**改进与贡献**　将真实 GitHub 问题和对应仓库版本配对，要求提交补丁。用测试检查原问题是否修复、既有功能是否仍然正常。

**论文**　[SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770)　Carlos E. Jimenez 等 · 2023-10-10

<a id="step-sweagent"></a>

### 2024　SWE-agent　·　A / B / C

**问题**　真实缺陷可能跨越多个文件。通用命令行常返回大量无关文本，智能体容易丢失位置或改错代码。

**改进与贡献**　为智能体设计搜索、按行阅读、编辑和检查工具。它反复执行操作、读取反馈、修正补丁，再用 SWE-bench 等基准检验结果。

**论文**　[SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793)　John Yang 等 · 2024-05-06
