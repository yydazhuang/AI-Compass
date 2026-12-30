# Transformer 至 SWE-agent · 学习路线

技术传承　｜　7 个节点

实线表示采用或演进。节点年份取所列事件或论文首次公开时间。

[Transformer](#n-tr)　/　[GPT](#n-gpt)　/　[GPT-2](#n-gpt2)　/　[GPT-3](#n-gpt3)　/　[思维链 CoT](#n-cot)　/　[ReAct](#n-react)　/　[SWE-agent](#n-sweagent)

<a id="n-tr"></a>

## 1　Transformer · 2017

**要解决的问题**　循环网络按顺序读句子，训练难并行。相距很远的两个词还要经过多步传递才能交换信息。

**改进与贡献**　用多头自注意力让每个位置直接读取相关位置，再加入位置信息。训练时可以并行处理多个词元，缩短远距离信息的传递路径。

**论文**　[Attention Is All You Need](https://arxiv.org/abs/1706.03762)　Ashish Vaswani 等 · 2017-06-12

**自测**　为什么 GPT 训练时需要因果掩码？

<details><summary>展开参考答案</summary>

预测下一个词时不能看见未来的正确答案。掩码挡住右侧位置，让并行训练符合实际生成时的信息条件。

</details>

<a id="n-gpt"></a>

## 2　GPT · 2018

**采用**　Transformer → GPT　保留解码器和因果掩码，改用通用文本做自回归预训练。

**要解决的问题**　文本很多，但问答、分类、推断等任务各自的标注样本有限。如何让不同任务共享语言知识？

**改进与贡献**　保留 Transformer 的解码器结构，先在未标注文本上预测下一个词元，再用少量任务数据微调，让一套预训练参数服务多种任务。

**论文**　[Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)　Alec Radford 等 · 2018-06

**自测**　预训练没有人工标签，学习信号从哪里来？

<details><summary>展开参考答案</summary>

将原文错开一位，就得到每段前缀对应的下一词元。这属于自监督学习。

</details>

<a id="n-gpt2"></a>

## 3　GPT-2 · 2019

**演进**　GPT → GPT-2　扩大自回归预训练，检验同一模型的零样本任务迁移。

**要解决的问题**　如果每换一个任务都要再准备标签和微调模型，部署新任务仍然很慢。

**改进与贡献**　扩大模型和训练语料，把摘要、翻译等任务写成自然的文本前缀，检验只靠续写能否在部分新任务上实现零样本迁移。

**论文**　[Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)　Alec Radford 等 · 2019-02

**自测**　零样本测试意味着模型从未接触过相关知识吗？

<details><summary>展开参考答案</summary>

它通常只表示评测时没有提供该任务的示例。预训练语料可能已经包含相关知识。

</details>

<a id="n-gpt3"></a>

## 4　GPT-3 · 2020

**演进**　GPT-2 → GPT-3　扩大生成式预训练，在提示中加入少量任务示例。

**要解决的问题**　零样本提示未必能说清题意和输出格式，能否只给几个例子，便让模型适应新任务？

**改进与贡献**　在同一段提示里放入任务说明、少量输入输出示例和待答问题。模型通过上下文学习完成任务，推理时无需更新权重。

**论文**　[Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)　Tom B. Brown 等 · 2020-05-28

**自测**　在对话里放三条例子算不算微调？

<details><summary>展开参考答案</summary>

一般不算。示例改变了当前输入，微调则通过训练改变参数。

</details>

<a id="n-cot"></a>

## 5　思维链 CoT · 2022

**采用**　GPT-3 → 思维链 CoT　在少样本示范里写出中间推导，观察多步问题的表现。

**要解决的问题**　普通少样本示例只给出问题和答案。遇到要先算中间量的题，模型容易直接猜结论。

**改进与贡献**　在少量示例中加入中间推导，示范如何分解多步问题。论文在部分大模型的算术、常识和符号任务上观察到改善。

**论文**　[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903)　Jason Wei 等 · 2022-01-28

**自测**　CoT 与 ReAct 的关键区别是什么？

<details><summary>展开参考答案</summary>

CoT 示例展示中间推导。ReAct 还允许采取外部动作，并根据新的观察改变下一步。

</details>

<a id="n-react"></a>

## 6　ReAct · 2022

**演进**　思维链 CoT → ReAct　在中间推理步骤之间插入外部行动，并让观察结果影响下一步。

**要解决的问题**　只在提示里推导时，模型缺少新证据来纠正错误。单独调用工具又难以根据结果调整计划。

**改进与贡献**　把中间推理、外部行动和环境观察交替组织起来。模型可以先检索或执行命令，再用新证据决定下一步。

**论文**　[ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)　Shunyu Yao 等 · 2022-10-06

**自测**　每次收到工具返回值都在做强化学习吗？

<details><summary>展开参考答案</summary>

不一定。ReAct 描述执行时如何交替推理与行动。工具返回的信息可以只更新上下文，强化学习则用奖励信号改进策略。

</details>

<a id="n-sweagent"></a>

## 7　SWE-agent · 2024

**采用**　ReAct → SWE-agent　在代码仓库里交替推理、执行命令、读取结果，并设计专用编辑界面。

**要解决的问题**　真实缺陷可能跨越多个文件。通用命令行常返回大量无关文本，智能体容易丢失位置或改错代码。

**改进与贡献**　为智能体设计搜索、按行阅读、编辑和检查工具。它反复执行操作、读取反馈、修正补丁，再用 SWE-bench 等基准检验结果。

**论文**　[SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793)　John Yang 等 · 2024-05-06

**自测**　要证明新编辑工具有用，怎样做对照？

<details><summary>展开参考答案</summary>

固定模型、题集、运行环境和预算，只替换编辑工具，比较解题率、失败类型和耗时。

</details>
