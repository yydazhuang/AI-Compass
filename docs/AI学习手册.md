# 人工智能发展史 · 学习手册

1943—2026　｜　120 个节点　｜　161 份资料　｜　整理至 2026-12-29

以所列论文、预印本、事件或版本的公开时间为准，同年不详月份的节点仅标年份。资料链接包含后续教程与复查。图中按阶段等宽排列，同阶段同一行按时间先后等距排布，连线表示同一主题，不代表因果或耗时。论文按页面所列首位作者等署名。厂商成绩与预印本请结合实验条件阅读。

## 节点横向对比

在互动时间线开启「勾选对比」，点选节点即可生成表格。也可从「节点对比」按名称搜索，在「两两关系」里查看技术联系和依据。

示例　[CoT、RAG、ReAct 与 SWE-agent 对比表](CoT-RAG-ReAct-SWE-agent-横向对比.svg)　·　[对比笔记和六组关系](CoT-RAG-ReAct-SWE-agent-横向对比.md)

## 先理解三个区别

- **模型如何学习**　监督学习从标签学习，自监督学习从数据构造目标，强化学习用回报评价行动。神经网络可以用于这三种范式。参见[反向传播](https://www.nature.com/articles/323533a0)和[强化学习导论](https://mitpress.mit.edu/9780262039246/reinforcement-learning/)。
- **模型如何使用信息**　[微调](https://arxiv.org/abs/2106.09685)改变一部分参数，[检索增强生成](https://arxiv.org/abs/2005.11401)引入外部证据，[ReAct](https://arxiv.org/abs/2210.03629)让模型根据行动结果调整下一步。
- **系统如何接受检验**　[SWE-agent](https://arxiv.org/abs/2405.15793)能操作代码仓库，[SWE-bench](https://arxiv.org/abs/2310.06770)提供修复任务与评分。比较结果前要对齐题库版本、运行环境、工具和预算。

## 学习路径

### 第一次学 AI

从一个可学习的神经元走到能修改代码的智能体。学完后，试着把训练方法、使用方式和评测工具区分开。

[感知机](#n-per) → [反向传播](#n-bp) → [AlexNet](#n-alex) → [Q-learning](#n-q) → [AlphaGo](#n-go) → [Transformer](#n-tr) → [GPT-3](#n-gpt3) → [InstructGPT](#n-instruct) → [ReAct](#n-react) → [SWE-bench](#n-swe) → [SWE-agent](#n-sweagent) → [Senior SWE-bench](#n-senior)

**练习**　给“修复一个缺陷”画一张图，标出模型、仓库、工具、观察和测试。再指出哪些步骤会更新模型权重。

### 机器学习基础

围绕同一份带标签的数据，比较相似度、分类边界和树模型的假设。

[跳棋学习](#n-sam) → [感知机](#n-per) → [近邻分类](#n-knn) → [决策树](#n-tree) → [SVM](#n-svm) → [随机森林](#n-rf) → [XGBoost](#n-xgb) → [TabPFN](#n-tab)

**练习**　准备一小份表格，先拆出测试集，再分别训练最近邻与决策树。只改变特征量纲，观察两个模型的预测。

### 神经网络与大模型

从梯度如何流动，读到注意力如何组织上下文，再比较预训练、检索和参数微调。

[人工神经元](#n-mp) → [感知机](#n-per) → [反向传播](#n-bp) → [Adam](#n-adam) → [LSTM](#n-lstm) → [Seq2Seq](#n-seq) → [注意力机制](#n-att) → [Transformer](#n-tr) → [BERT](#n-bert) → [GPT](#n-gpt) → [GPT-3](#n-gpt3) → [RAG](#n-rag) → [LoRA](#n-lora) → [FlashAttention](#n-flash)

**练习**　画出同一句话在 BERT 和 GPT 中每个词能看到的位置，再解释 RAG 与 LoRA 需要改变的组件。

### 强化学习与推理

先搞懂状态、动作和回报，再看价值学习、策略梯度、偏好反馈与可验证奖励。

[贝尔曼方程](#n-bell) → [时序差分](#n-td) → [Q-learning](#n-q) → [REINFORCE](#n-rein) → [DQN](#n-dqn) → [AlphaGo](#n-go) → [PPO](#n-ppo) → [人类偏好](#n-pref) → [InstructGPT](#n-instruct) → [DPO](#n-dpo) → [GRPO](#n-grpo) → [DeepSeek-R1](#n-r1) → [RLVR](#n-rlvr) → [课程强化学习](#n-curriculum)

**练习**　写出一次 Q-learning 更新。然后列一张对比表，分别记录 PPO、DPO 和 GRPO 的训练数据、优化目标与反馈来源。

### 从 ReAct 到编程智能体

沿一次任务的执行顺序，区分提示、检索、工具接口、工作记忆和自动验收。

[思维链 CoT](#n-cot) → [RAG](#n-rag) → [ReAct](#n-react) → [Toolformer](#n-tool) → [Reflexion](#n-reflex) → [SWE-agent](#n-sweagent) → [MCP](#n-mcp) → [工作流与智能体](#n-agent) → [上下文工程](#n-ctx) → [长任务交接](#n-long) → [Harness 工程](#n-harness) → [多智能体协作](#n-roles)

**练习**　选一个自己熟悉的问题，写出“获取证据、采取行动、检查结果”的三轮记录，并说明何时停止或交给人。

### 读懂 SWE-bench

追踪代码评测的变化，比较单函数、仓库修复、长任务、测试质量和开放式工程需求。

[HumanEval](#n-humaneval) → [SWE-bench](#n-swe) → [SWE-agent](#n-sweagent) → [SWE-bench Verified](#n-ver) → [METR 时间跨度](#n-metr) → [SWE-Bench Pro](#n-pro) → [智能体评测](#n-evals) → [Terminal-Bench 2.0](#n-terminal) → [Verified 复查](#n-audit) → [Pro V2](#n-v2) → [Senior SWE-bench](#n-senior)

**练习**　设计两个功能等价、写法不同的补丁，检查测试能否接受两者。为一次公平对比写清题集、模型、工具、尝试次数和时限。

### 生成模型与多模态

从图像的局部特征到图文对齐，再比较生成、视频理解和动作控制。

[LeNet-5](#n-lenet) → [ImageNet](#n-img) → [AlexNet](#n-alex) → [ResNet](#n-res) → [VAE](#n-vae) → [GAN](#n-gan) → [扩散模型](#n-ddpm) → [ViT](#n-vit) → [CLIP](#n-clip) → [潜空间扩散](#n-ldm) → [LLaVA](#n-llava) → [Sora](#n-sora) → [RT-2](#n-rt) → [Gemini Robotics](#n-robot) → [全双工视频](#n-live)

**练习**　给同一张照片设计分类、检索、描述和编辑任务。比较每项任务的输入、输出和合适的验证方法。

### 近期研究选读

对读 2025–2026 年的论文、工程博客和系统卡，区分训练变化、运行环境与评测口径。

[DeepSeek-R1](#n-r1) → [RLVR](#n-rlvr) → [Codex 智能体](#n-codex) → [上下文工程](#n-ctx) → [Harness 工程](#n-harness) → [DeepSeek-V4](#n-ds4) → [课程强化学习](#n-curriculum) → [Pro V2](#n-v2) → [GPT-6.3 Astra](#n-astra) → [全双工视频](#n-live) → [Senior SWE-bench](#n-senior) → [端侧模型研究](#n-epoch) → [端侧推理](#n-tiny)

**练习**　选择两篇新闻稿，回到论文或系统卡。记录一个可核对的实验结果、对照条件和一项尚未验证的推论。

## 技术脉络

在互动时间线的「两点路径」中选择起点和终点，可逐步阅读问题、改进与论文。也可打开 [Transformer 到 SWE-agent 的学习图](Transformer到SWE-agent.svg) 或 [配套笔记](Transformer到SWE-agent.md)。

有多条路线时，「合并对比」用不同颜色和字母标记路线。悬停共用节点可查看所有经过它的路线，悬停字母可单独追踪一条。可打开 [三条路径合并图](Transformer到SWE-agent-多路线对比.svg) 或 [对比笔记](Transformer到SWE-agent-多路线对比.md)。

点图中的「分叉点」或「汇合点」，可对比各条路线的做法、优势、局限与应用。标注按所选路线的不同前驱、后继计算，方向与原始箭头一致。遇到虚线，请区分用于学习的比较和实际技术继承。

在下方每个节点中，点「前置与背景」或「后续与应用」下的技术名，即可沿关系继续阅读。图中的实线表示技术采用或演进，虚线表示评测或对读。箭头按收录时间从早指向晚。对读说明两项工作适合放在一起学习，不代表直接继承。

在互动时间线的「多级脉络」中，前置与后续可以独立展开。层数按离中心最近的有向步数计算。同一节点只画一次，不同来源的连线会汇合。

以 ReAct 为中心，打开「仅看技术传承」，前置选 5 层、后续选 1 层，就能读到这条学习路线。

[Transformer](#n-tr) → [GPT](#n-gpt) → [GPT-2](#n-gpt2) → [GPT-3](#n-gpt3) → [思维链 CoT](#n-cot) → [ReAct](#n-react) → [SWE-agent](#n-sweagent)

## 年代索引

- [1943–1979　从逻辑到学习](#era-0)
- [1980–2005　统计学习与神经网络](#era-1)
- [2006–2016　深度学习的突破](#era-2)
- [2017–2020　Transformer 与预训练](#era-3)
- [2021–2022　生成模型与指令对齐](#era-4)
- [2023–2024　工具使用与推理](#era-5)
- [2025　推理与长程任务](#era-6)
- [2026　系统效率与评测](#era-7)

<a id="era-0"></a>

## 1943–1979　从逻辑到学习

机器能否表现出智能？研究者一边把知识写成规则，一边尝试让机器从经验中调整判断。

<a id="n-mp"></a>

### 1943　人工神经元 · 用阈值描述神经元

把输入看作开关，研究简单单元如何组合成逻辑电路。

McCulloch 和 Pitts 把神经元简化成有阈值的二值单元。先固定连接，再看网络能表达什么逻辑。后来感知机把问题推进了一步，让连接可以从样本中学习。

- **优势**　能把简单逻辑写成可分析的计算单元。
- **局限**　连接与阈值由人指定，不能自行适应新样本。
- **适用场景**　搭建与、或等逻辑电路，理解神经网络如何组合判断。

- 论文　[A Logical Calculus of the Ideas Immanent in Nervous Activity](https://doi.org/10.1007/BF02478259)　W. McCulloch、W. Pitts · 1943

<details><summary>自测 · 两个输入各贡献 1，达到 2 才输出 1，得到了什么？</summary>

“与”运算。只有两个输入同时为 1 才达到阈值。把阈值降为 1 就得到“或”。

</details>

**后续与应用**

- [感知机](#n-per)（演进）　在阈值单元的基础上，让权重可以从分类错误中学习。
- [Hopfield 网络](#n-hop)（对读）　从单个开关式神经元，读到多个单元如何通过循环连接形成记忆。

<a id="n-turing"></a>

### 1950　图灵测试 · 模仿游戏与机器智能

图灵用文字问答，把关于智能的争论变成可观察的行为测试。

评判者根据对话区分机器与人。交互形式、参与者和时间限制都会影响结果。今天设计基准也要先说明任务、环境与判分规则。

- **优势**　只看交互行为，允许内部实现完全不同的系统接受同一测试。
- **局限**　结论受评判者、话题和时长影响，流畅对话也可能包含事实错误。
- **适用场景**　研究人机对话中的模仿、辨认与用户感知。

- 论文　[Computing Machinery and Intelligence](https://doi.org/10.1093/mind/LIX.236.433)　Alan Turing · 1950

<details><summary>自测 · 机器能骗过一位评判者，能否说明它给出的事实都正确？</summary>

不能。模仿人的交谈方式和准确回答事实问题是两个独立的测试目标。

</details>

**后续与应用**

- [ELIZA](#n-eliza)（对读）　用一个早期对话程序，检验交谈自然和理解语义的区别。
- [MMLU](#n-mmlu)（对读）　比较两种衡量智能的方式，一种靠交谈判断，一种用标准答案评分。

延伸阅读　[SWE-bench](#n-swe)

<a id="n-dart"></a>

### 1956　达特茅斯会议 · 人工智能成为研究议题

1955 年的提案使用“人工智能”一词，次年研究者在达特茅斯相聚。

研究提案把语言、抽象、神经网络和自我改进放在同一计划下。AI 是研究目标的总称，机器学习是从经验改进系统的一类方法，深度学习则依赖多层表示。

- **优势**　把语言、学习和推理等研究放到共同议程中。
- **局限**　研究愿景很宽泛，没有给出统一的验证标准。
- **适用场景**　梳理 AI 学科起源和符号、学习两条早期路线。

- 史料　[Artificial Intelligence (AI) Coined at Dartmouth](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth)　Dartmouth College · 1956
- 史料　[A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence](https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html)　John McCarthy 等 · 1955

<details><summary>自测 · 手工写出的棋局搜索程序一定用到了机器学习吗？</summary>

不一定。即使规则和评分函数都由人编写，搜索程序也能体现人工智能中的规划思想。

</details>

**后续与应用**

- [跳棋学习](#n-sam)（对读）　跳棋程序把“机器如何学习”变成能通过对局检验的问题。
- [DENDRAL](#n-den)（对读）　达特茅斯提案里的符号推理，在专家系统中有了具体应用场景。

延伸阅读　[反向传播](#n-bp)

<a id="n-bell"></a>

### 1957　贝尔曼方程 · 把长期决策拆成一步

用眼前奖励与未来价值的期望来评价一个行动。

马尔可夫决策过程（MDP）用状态、动作、转移和奖励刻画环境。最优价值满足递推关系。已知转移规律时可用动态规划，未知时可尝试从交互样本估计。

- **优势**　一步决策能纳入长期影响，可复用后续状态的估值。
- **局限**　精确求解需要足够的环境信息，状态过多时计算昂贵。
- **适用场景**　已知转移关系的库存决策、路径规划和小型棋局。

- 论文　[A Markovian Decision Process](https://iumj.org/article/1116/)　Richard Bellman · 1957
- 教程　[Reinforcement Learning: An Introduction · 第 2 版](https://mitpress.mit.edu/9780262039246/reinforcement-learning/)　Sutton、Barto · 2018
- 教程　[Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html)　OpenAI Spinning Up

<details><summary>自测 · 假设下一状态确定，即时奖励为 1、折扣为 0.9、后续价值为 5，合计多少？</summary>

1 + 0.9 × 5 = 5.5。若动作直接结束回合，后续价值通常记为零。

</details>

**后续与应用**

- [时序差分](#n-td)（演进）　用采样到的一步奖励和下一状态估值，逼近价值递推关系。
- [Q-learning](#n-q)（演进）　把最优价值递推用于动作选择，以后续最高 Q 值构造学习目标。

<a id="n-per"></a>

### 1958　感知机 · 从分类错误中学习权重

感知机对输入加权求和，跨过阈值就输出另一类。

Rosenblatt 研究了能通过经验改变连接的模型。看线性感知机时，可以把权重想成分界面的方向。错误样本会推动分界面调整。

- **优势**　按错误逐次更新，算法简单，权重易检查。
- **局限**　单个线性分界面无法表达异或等非线性关系。
- **适用场景**　线性可分的分类练习和在线更新基线。

- 论文　[The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain](https://pubmed.ncbi.nlm.nih.gov/13602029/)　Frank Rosenblatt · 1958

<details><summary>自测 · 单个线性感知机能解决异或（XOR）吗？</summary>

不能。四个角上的同类点位于对角，一条直线无法分开它们。带非线性隐藏层的网络可以组合多条边界。

</details>

**前置与背景**

- [人工神经元](#n-mp)（演进）　在阈值单元的基础上，让权重可以从分类错误中学习。

**后续与应用**

- [SVM](#n-svm)（对读）　同样学习分类边界，SVM 进一步引入最大间隔目标与核方法。
- [反向传播](#n-bp)（演进）　把对单层权重的调整，扩展为计算多层网络中各个参数的梯度。

<a id="n-sam"></a>

### 1959　跳棋学习 · Samuel 的自学习跳棋程序

程序通过对局和经验改善对局面的评价。

搜索决定向前看几步，评估函数判断暂时看不到终局的棋势。Samuel 在论文标题中使用 Machine Learning，展示了记忆经验与调整评价方式的区别。

- **优势**　可从重复对局中积累局面经验，缓解搜不到终局的问题。
- **局限**　棋局表示和评价特征仍依赖设计，跨游戏迁移有限。
- **适用场景**　研究如何同时使用局面估值、搜索和对局记录。

- 论文　[Some Studies in Machine Learning Using the Game of Checkers](https://doi.org/10.1147/rd.33.0210)　Arthur Samuel · 1959

<details><summary>自测 · 为什么会下棋的程序还需要评价函数？</summary>

穷举到终局成本太高。评价函数给中间局面估值，让程序能在有限搜索下选择走法。

</details>

**前置与背景**

- [达特茅斯会议](#n-dart)（对读）　跳棋程序把“机器如何学习”变成能通过对局检验的问题。

**后续与应用**

- [深蓝](#n-blue)（对读）　比较从对局中改进估值与用专用硬件扩大搜索范围的做法。
- [时序差分](#n-td)（对读）　从棋局中间状态的估值，理解为何能用后一步预测来修正前一步。

延伸阅读　[AlphaGo](#n-go)

<a id="n-den"></a>

### 1965　DENDRAL · 专家系统把领域知识写进程序

规则帮助程序从观察中缩小候选解释的范围。

1965 年开始的 DENDRAL 项目把专业知识与搜索结合。专家提供可行性约束，程序据此剪掉不符合条件的候选。系统能做多好取决于规则覆盖了哪些情况。

- **优势**　专家能检查规则，也能追查哪些约束排除了候选。
- **局限**　整理和维护规则成本高，错误约束可能过早排除正确解释。
- **适用场景**　约束明确、候选很多且需要解释筛选过程的专家系统。

- 史料　[Stanford 口述档案 · DENDRAL Original 1965](https://cs.stanford.edu/people/eaf/wordpress/eaf-commentary/)　Edward Feigenbaum · 1965
- 论文　[Heuristic DENDRAL — A Program for Generating Explanatory Hypotheses in Organic Chemistry](https://ntrs.nasa.gov/citations/19680054644)　Bruce Buchanan 等 · 1968

<details><summary>自测 · 如果规则在新情境下失效，增加搜索深度一定有用吗？</summary>

不一定。正确答案可能已被错误规则排除，首先要检查知识和约束。

</details>

**前置与背景**

- [达特茅斯会议](#n-dart)（对读）　达特茅斯提案里的符号推理，在专家系统中有了具体应用场景。

**后续与应用**

- [Watson](#n-watson)（对读）　比较专家编写的约束与从文档中搜集、排序证据的做法。

延伸阅读　[深蓝](#n-blue)

<a id="n-eliza"></a>

### 1966　ELIZA · 模式匹配也能产生对话感

程序匹配关键词、重组句子，让用户感觉它在回应上下文。

Weizenbaum 的脚本把特定表达拆开再换一种方式说出。例如把陈述改为追问。对话是否自然、系统如何生成回答、回答是否可靠，可以分开检验。

- **优势**　少量模板就能构造可预测的对话回应。
- **局限**　超出模板的表达容易失效，难以保持跨轮事实一致。
- **适用场景**　固定脚本的互动演示和对话系统历史教学。

- 论文　[ELIZA — A Computer Program for the Study of Natural Language Communication Between Man and Machine](https://doi.org/10.1145/365153.365168)　Joseph Weizenbaum · 1966

<details><summary>自测 · 怎样区分复述与理解？</summary>

换一种说法保留原意，再追问前文的具体约束。看回答能否保持含义和指代，而非只复用词语。

</details>

**前置与背景**

- [图灵测试](#n-turing)（对读）　用一个早期对话程序，检验交谈自然和理解语义的区别。

**后续与应用**

- [Watson](#n-watson)（对读）　同样回应文字问题，前者重组输入，后者还要寻找支持答案的证据。
- [ChatGPT](#n-chat)（对读）　从模板匹配到生成式对话，比较两者如何利用前文。

延伸阅读　[神经语言模型](#n-bengio)

<a id="n-knn"></a>

### 1967　近邻分类 · 按相似样本预测类别

把新样本与已标注样本比较，从最近的邻居推断标签。

Cover 与 Hart 分析最近邻分类的误差性质。扩展到 k 近邻时可以让多个邻居投票。距离度量决定谁和谁相似，这一思路在向量检索中依然重要。

- **优势**　无需先拟合复杂模型，新样本容易加入。
- **局限**　预测时要查找邻居，对特征缩放、距离度量和高维噪声敏感。
- **适用场景**　样本不大、距离有意义的分类或相似案例检索。

- 论文　[Nearest Neighbor Pattern Classification](https://doi.org/10.1109/TIT.1967.1053964)　Thomas Cover、Peter Hart · 1967

<details><summary>自测 · 把身高从米换成毫米，欧氏距离下的近邻会变吗？</summary>

可能会。身高差的数值放大了一千倍，足以盖过其他特征。可先按训练集统计量做标准化。

</details>

**后续与应用**

- [SVM](#n-svm)（对读）　一种看附近的样本，另一种看靠近分类边界的支持向量。
- [RAG](#n-rag)（对读）　都要找相似对象，RAG 检索到的是可用于回答问题的文档。

延伸阅读　[Word2Vec](#n-word)

<a id="n-light"></a>

### 1973　莱特希尔报告 · 早期 AI 的扩展性争论

英国的评估报告质疑小规模演示能否推广到更复杂的问题。

随着问题变大，搜索空间可能急剧膨胀。这份报告及随后的辩论是理解早期 AI 寒冬的一份史料。不同国家、不同方向的投入变化不能归结为同一个原因。

- **优势**　提醒研究者检查规模增长对计算量的影响。
- **局限**　历史评估受当时硬件、算法与资助背景限制。
- **适用场景**　分析一个小规模原型能否扩展到实际任务。

- 报告　[Artificial Intelligence: A General Survey](https://www.aiai.ed.ac.uk/events/lighthill1973/lighthill.pdf)　James Lighthill · 1973
- 史料　[The Lighthill Controversy Debate](https://www.aiai.ed.ac.uk/events/lighthill1973/)　University of Edinburgh · 1973

<details><summary>自测 · 每一步有 10 个选择，搜索从 3 步延到 6 步，末层候选增加几倍？</summary>

从 1,000 增至 1,000,000，变为原来的 1,000 倍。这就是组合爆炸的一种表现。

</details>

**后续与应用**

- [深蓝](#n-blue)（对读）　面对组合爆炸，观察深蓝如何利用搜索策略与硬件控制成本。
- [METR 时间跨度](#n-metr)（对读）　从小型演示的局限，转向用不同难度任务测量系统能力。

延伸阅读　[AlphaGo](#n-go)

<a id="n-em"></a>

### 1977　EM 算法 · 当数据里有看不见的变量

先估计隐藏变量，再利用估计结果更新模型。

以高斯混合模型为例，E 步计算每个点属于各簇的概率，M 步根据这些软分配更新各簇参数。经典 EM 迭代使观测数据的似然不下降，但可能停在局部解。

- **优势**　可以保留样本归属的不确定性，并将难题拆成两个子问题。
- **局限**　依赖模型假设与初始值，迭代可能停在局部解。
- **适用场景**　高斯混合聚类、部分观测缺失的参数估计。

- 论文　[Maximum Likelihood from Incomplete Data via the EM Algorithm](https://doi.org/10.1111/j.2517-6161.1977.tb01600.x)　A. P. Dempster 等 · 1977

<details><summary>自测 · 一个点能同时对两个簇的均值产生影响吗？</summary>

可以。如果它属于两簇的概率分别是 0.7 和 0.3，就会按这两个权重参与均值更新。

</details>

**后续与应用**

- [VAE](#n-vae)（对读）　都要处理隐变量，比较迭代估计和让网络学习近似后验。

延伸阅读　[稀疏 MoE](#n-moe)

<a id="era-1"></a>

## 1980–2005　统计学习与神经网络

分类器如何从样本中找到边界？从决策树、支持向量机和神经网络入手，再看有延迟回报的决策问题。

<a id="n-hop"></a>

### 1982　Hopfield 网络 · 把记忆存为网络的稳定状态

循环连接让残缺的图样有机会恢复为完整图样。

在经典对称连接、异步更新的条件下，网络沿能量不增的方向演化。把记忆想成低谷，输入图样决定从哪里开始，最终落点决定检索到什么。

- **优势**　能用部分线索召回已存的模式。
- **局限**　记忆容量有限，噪声较大时会收敛到错误的稳定状态。
- **适用场景**　联想记忆、图样补全和能量模型的直观演示。

- 论文　[Neural Networks and Physical Systems with Emergent Collective Computational Abilities](https://pmc.ncbi.nlm.nih.gov/articles/PMC346238/)　John Hopfield · 1982

<details><summary>自测 · 有噪声的输入总能找到想要的记忆吗？</summary>

不能。它可能落入另一个记忆的吸引域，或停在没有刻意存入的稳定状态。

</details>

**前置与背景**

- [人工神经元](#n-mp)（对读）　从单个开关式神经元，读到多个单元如何通过循环连接形成记忆。

**后续与应用**

- [LSTM](#n-lstm)（对读）　比较两种记忆方式，前者靠稳定状态，后者靠可控的信息通路。

延伸阅读　[扩散模型](#n-ddpm)

<a id="n-tree"></a>

### 1986　决策树 · 用信息增益选择问题

ID3 每次选择最能减少类别不确定性的特征进行划分。

树上的一条路径对应一串条件。贪心选择让训练可行，但某个特征在当前样本中表现很好，也可能只是偶然。限制复杂度和集成多棵树可以改善泛化。

- **优势**　判断路径可读，能表达非线性条件组合。
- **局限**　贪心划分可能过拟合，样本微调也可能改变整棵树。
- **适用场景**　需解释分组条件的分类任务和表格基线。

- 论文　[Induction of Decision Trees](https://doi.org/10.1007/BF00116251)　J. Ross Quinlan · 1986

<details><summary>自测 · 为什么不宜直接用唯一的学号分裂数据？</summary>

学号能让训练集的叶子很纯，却难以给从未出现的学号做预测。

</details>

**后续与应用**

- [随机森林](#n-rf)（采用）　对样本和候选特征做随机化，再汇总多棵决策树的预测。
- [XGBoost](#n-xgb)（采用）　以树为基础学习器，逐轮修正已有预测。

<a id="n-bp"></a>

### 1986　反向传播 · 多层网络如何分配误差

用链式法则把损失对输出的导数逐层传回每个参数。

1986 年的工作展示了隐藏层如何学到有用的内部表示。前向传播算预测和损失，反向传播算梯度，优化器再决定各个权重改多少。三者分工不同。

- **优势**　一次反向计算即可复用中间结果，为大量参数计算梯度。
- **局限**　需要保存或重算中间激活，深层梯度也可能衰减或放大。
- **适用场景**　训练具有可微目标的多层网络。

- 论文　[Learning Representations by Back-Propagating Errors](https://www.nature.com/articles/323533a0)　David Rumelhart、Geoffrey Hinton、Ronald Williams · 1986
- 教程　[前向传播、反向传播和计算图](https://zh.d2l.ai/chapter_multilayer-perceptrons/backprop.html)　动手学深度学习

<details><summary>自测 · 如果连续两层都只是线性变换，叠加后能表示异或吗？</summary>

不能。线性变换的复合仍是线性变换，需要非线性激活才能弯折决策边界。

</details>

**前置与背景**

- [感知机](#n-per)（演进）　把对单层权重的调整，扩展为计算多层网络中各个参数的梯度。

**后续与应用**

- [LeNet-5](#n-lenet)（采用）　把分类误差传回卷积层，联合训练特征提取器和分类器。
- [LSTM](#n-lstm)（采用）　沿时间反向计算梯度，记忆通路帮助信号传得更远。
- [深度信念网络](#n-dbn)（对读）　理解深层优化的困难，再看逐层预训练如何提供初始参数。
- [Adam](#n-adam)（采用）　反向传播提供梯度，Adam 利用梯度的移动统计量更新权重。
- [ResNet](#n-res)（对读）　残差连接给反向传递的梯度提供一条较短的通路。
- [神经语言模型](#n-bengio)（采用）　从下一个词的预测误差出发，一起更新词向量和网络权重。

<a id="n-td"></a>

### 1988　时序差分 · 用下一步预测修正当前估值

TD 学习从相邻时刻的预测差异中获得更新信号。

不必等回合结束，可以把即时奖励加上折扣后的下一状态估值，作为当前学习目标。目标也来自估计值，这种做法称为自举（bootstrapping）。

- **优势**　只看一次转移就能更新，无须等回合结束。
- **局限**　下一状态的估值若有偏差，误差也会进入当前目标。
- **适用场景**　持续交互、回合很长或结束奖励稀疏的价值预测。

- 论文　[Learning to Predict by the Methods of Temporal Differences](https://doi.org/10.1007/BF00115009)　Richard Sutton · 1988
- 教程　[时序差分算法与 Q-learning](https://hrl.boyuai.com/chapter/1/%E6%97%B6%E5%BA%8F%E5%B7%AE%E5%88%86%E7%AE%97%E6%B3%95/)　动手学强化学习

<details><summary>自测 · 当前估值 4、一步目标 5.5、学习率 0.2，更新后是多少？</summary>

4 + 0.2 × (5.5 − 4) = 4.3。更新只走向目标的一部分。

</details>

**前置与背景**

- [跳棋学习](#n-sam)（对读）　从棋局中间状态的估值，理解为何能用后一步预测来修正前一步。
- [贝尔曼方程](#n-bell)（演进）　用采样到的一步奖励和下一状态估值，逼近价值递推关系。

**后续与应用**

- [Q-learning](#n-q)（采用）　沿用一步自举目标，把下一状态的值换成最大动作价值。

延伸阅读　[DQN](#n-dqn)

<a id="n-q"></a>

### 1992　Q-learning · 为每个状态下的动作估值

用下一个状态中最高的动作价值构造学习目标。

这里选用 Watkins 与 Dayan 的 1992 年论文。行为可以带探索，目标却取下一状态的最大 Q 值，这体现了离策略学习。经典收敛结论有表格表示、充分探索和学习率等条件。

- **优势**　可从带探索的行为数据中学习贪心目标策略。
- **局限**　状态动作表随问题规模膨胀，未充分探索的条目估值不可靠。
- **适用场景**　离散动作的小型控制任务和离策略学习实验。

- 论文　[Q-learning](https://www.gatsby.ucl.ac.uk/~dayan/papers/wd92.html)　Christopher Watkins、Peter Dayan · 1992
- 教程　[时序差分算法与 Q-learning](https://hrl.boyuai.com/chapter/1/%E6%97%B6%E5%BA%8F%E5%B7%AE%E5%88%86%E7%AE%97%E6%B3%95/)　动手学强化学习

<details><summary>自测 · 下步可选动作的 Q 值为 2 和 8，实际探索选了 2，目标用哪个？</summary>

标准 Q-learning 用 8。若按实际选到的动作取 2 来更新，就接近 SARSA 的做法。

</details>

**前置与背景**

- [贝尔曼方程](#n-bell)（演进）　把最优价值递推用于动作选择，以后续最高 Q 值构造学习目标。
- [时序差分](#n-td)（采用）　沿用一步自举目标，把下一状态的值换成最大动作价值。

**后续与应用**

- [DQN](#n-dqn)（演进）　用深度网络替代表格，从画面估计各动作的 Q 值。
- [AlphaGo](#n-go)（对读）　比较按动作价值选动作与显式结合策略、价值和搜索的做法。

延伸阅读　[REINFORCE](#n-rein)

<a id="n-rein"></a>

### 1992　REINFORCE · 直接学习行动概率

提高高回报轨迹中所选动作的概率，直接优化策略。

用采样回报加权动作对数概率的梯度，就能估计策略梯度。减去与当前动作无关的基线可以降低方差，后来常用优势估计表达动作相对平均水平的收益。

- **优势**　能直接优化随机策略，适合不便穷举的动作空间。
- **局限**　整段回报的随机性会导致梯度方差大，可能需要很多轨迹。
- **适用场景**　有可采样策略和回合回报的策略梯度基线。

- 论文　[Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning](https://doi.org/10.1007/BF00992696)　Ronald Williams · 1992
- 教程　[Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html)　OpenAI Spinning Up

<details><summary>自测 · 回报是正数，动作概率一定应增大吗？</summary>

有基线时不一定。回报 5 低于基线 7，对应的优势为负。

</details>

**后续与应用**

- [PPO](#n-ppo)（演进）　沿着策略梯度思路，引入新旧策略的概率比与裁剪目标。
- [人类偏好](#n-pref)（对读）　策略梯度需要回报信号。人类偏好给出了构造奖励的一种办法。

延伸阅读　[Q-learning](#n-q) · [GRPO](#n-grpo)

<a id="n-svm"></a>

### 1995　SVM · 寻找间隔更大的分类边界

支持向量机让最靠近边界的关键样本决定分界面。

软间隔允许一些样本违反间隔要求，以权衡误差和边界宽度。核函数可以在不显式展开高维向量的情况下计算内积，从而表达非线性边界。

- **优势**　少数支持向量就能决定边界，核函数能表达非线性。
- **局限**　核与正则化需要调节，核方法在大样本上代价较高。
- **适用场景**　中小规模、高维特征的文本或图像分类。

- 论文　[Support-Vector Networks](https://doi.org/10.1007/BF00994018)　Corinna Cortes、Vladimir Vapnik · 1995

<details><summary>自测 · 为什么移动很远的一个正确分类点，分界面可能不动？</summary>

如果它仍在间隔之外，通常不会成为支持向量，也就不直接决定最优边界。

</details>

**前置与背景**

- [近邻分类](#n-knn)（对读）　一种看附近的样本，另一种看靠近分类边界的支持向量。
- [感知机](#n-per)（对读）　同样学习分类边界，SVM 进一步引入最大间隔目标与核方法。

延伸阅读　[随机森林](#n-rf)

<a id="n-blue"></a>

### 1997　深蓝 · 搜索系统击败国际象棋世界冠军

1997 年，IBM 深蓝在六局对抗中战胜卡斯帕罗夫。

专用硬件、大规模博弈树搜索和棋局评估共同决定棋力。把它和 AlphaGo 对照，可以看出在庞大搜索树中，学习到的策略与价值如何改变搜索顺序。

- **优势**　利用搜索剪枝和专用计算在有限时间内考察大量走法。
- **局限**　强依赖棋规、专用评价和硬件，换任务时复用困难。
- **适用场景**　规则明确、候选可枚举的对抗式搜索。

- 史料　[Deep Blue](https://www.ibm.com/history/deep-blue)　IBM · 1997
- 论文　[Deep Blue](https://doi.org/10.1016/S0004-3702(01)00129-1)　Murray Campbell 等 · 2002

<details><summary>自测 · 固定算力时，除了看得更深还有什么办法？</summary>

优先展开有希望的走法，并更准确地评估尚未搜到结局的局面。

</details>

**前置与背景**

- [跳棋学习](#n-sam)（对读）　比较从对局中改进估值与用专用硬件扩大搜索范围的做法。
- [莱特希尔报告](#n-light)（对读）　面对组合爆炸，观察深蓝如何利用搜索策略与硬件控制成本。

**后续与应用**

- [AlphaGo](#n-go)（对读）　比较传统局面评分与学习出的策略、价值如何引导搜索。

延伸阅读　[AlphaZero](#n-zero)

<a id="n-lstm"></a>

### 1997　LSTM · 让信息跨越更长的序列

长短期记忆网络为循环网络设计了可控的记忆通路。

LSTM 用门调节信息写入和读取，缓解长距离学习时的梯度衰减。常见现代版本另有遗忘门。处理长文本时，循环结构仍需按时间步推进。

- **优势**　门控记忆能有选择地保留跨时间步的信息。
- **局限**　必须沿时间轴逐步更新，长序列并行训练受限。
- **适用场景**　流式信号、传感器序列和需要持续维护状态的预测。

- 论文　[Long Short-Term Memory](https://pubmed.ncbi.nlm.nih.gov/9377276/)　Sepp Hochreiter、Jürgen Schmidhuber · 1997
- 博客　[Understanding LSTM Networks](https://colah.github.io/posts/2015-08-Understanding-LSTMs/)　Christopher Olah · 2015

<details><summary>自测 · 门是人工编写的开关规则吗？</summary>

通常是模型从数据中学到的连续数值，能部分保留或抑制信息。

</details>

**前置与背景**

- [Hopfield 网络](#n-hop)（对读）　比较两种记忆方式，前者靠稳定状态，后者靠可控的信息通路。
- [反向传播](#n-bp)（采用）　沿时间反向计算梯度，记忆通路帮助信号传得更远。

**后续与应用**

- [Seq2Seq](#n-seq)（采用）　用多层 LSTM 分别编码输入和生成输出。
- [注意力机制](#n-att)（对读）　从循环记忆的容量限制，理解为何要动态读取源句多个位置。
- [Mamba](#n-mamba)（对读）　都沿序列更新状态，比较记忆门和选择性状态更新。

<a id="n-lenet"></a>

### 1998　LeNet-5 · 卷积网络识别手写数字

在图像各处复用同一组局部滤波器，逐层组合视觉特征。

LeNet-5 将卷积、下采样和分类连接起来，用梯度共同训练。局部连接和权重共享减少了参数，也把“同一笔画可能出现在不同位置”的先验放入模型。

- **优势**　局部卷积复用同一组参数，减少逐位置学习的开销。
- **局限**　局部感受野要逐层扩展才能整合远处信息。
- **适用场景**　手写数字、票据字符等有稳定局部图案的识别。

- 论文　[Gradient-Based Learning Applied to Document Recognition](https://doi.org/10.1109/5.726791)　Yann LeCun 等 · 1998

<details><summary>自测 · 同一条竖线向右移动几个像素，需要重新学习检测器吗？</summary>

不需要。卷积核会在不同位置复用。响应位置可以随图案移动，最终分类是否不变还取决于后续处理。

</details>

**前置与背景**

- [反向传播](#n-bp)（采用）　把分类误差传回卷积层，联合训练特征提取器和分类器。

**后续与应用**

- [AlexNet](#n-alex)（演进）　保留局部卷积与权重共享，用更深网络和 GPU 扩大训练规模。
- [图卷积网络](#n-gcn)（对读）　把规则像素网格上的局部聚合，换成图上按邻边汇集信息。

延伸阅读　[ViT](#n-vit)

<a id="n-rf"></a>

### 2001　随机森林 · 让多棵不同的树共同预测

抽取不同样本并随机选择候选特征，最后合并多棵树的结果。

分类可以投票，回归可以取均值。单棵深树容易受到样本扰动，若不同树的误差相关性较低，聚合有机会降低方差。

- **优势**　不同树的误差可互相抵消，树之间也容易并行训练。
- **局限**　树多时推理与存储开销上升，整体判断不如单棵树直观。
- **适用场景**　噪声较多的结构化表格、分类与回归的稳健基线。

- 论文　[Random Forests](https://veridicaldatasciencebook.stat.berkeley.edu/~breiman/randomforest2001.pdf)　Leo Breiman · 2001

<details><summary>自测 · 把同一棵树完整复制 100 次再投票有用吗？</summary>

没有。预测完全相同，错误也完全相同。集成的收益依赖成员之间的差异。

</details>

**前置与背景**

- [决策树](#n-tree)（采用）　对样本和候选特征做随机化，再汇总多棵决策树的预测。

**后续与应用**

- [XGBoost](#n-xgb)（对读）　随机森林让树各自投票，提升树让后一棵树修正已有结果。
- [TabPFN](#n-tab)（对读）　把随机森林作为表格预测的传统基线，比较预训练带来的变化。

<a id="n-bengio"></a>

### 2003　神经语言模型 · 把词和上下文映射到连续空间

模型在预测下一个词的同时，学习可以复用的词向量。

不同句子里出现相似上下文时，向量表示让模型有机会共享统计信息，缓解逐个记忆词组带来的数据稀疏。论文的前馈模型仍受固定窗口限制。

- **优势**　相近词可以共享统计信息，缓解未见词组的稀疏问题。
- **局限**　固定窗口看不到更远的上下文，词表增大也会增加训练开销。
- **适用场景**　学习词表示与下一词预测怎样共享参数。

- 论文　[A Neural Probabilistic Language Model](https://www.jmlr.org/papers/v3/bengio03a.html)　Yoshua Bengio 等 · 2003

<details><summary>自测 · 为什么训练集中没出现过的短语也能获得合理概率？</summary>

相近词共享表示，模型可以把已学到的上下文规律迁移过去。

</details>

**前置与背景**

- [反向传播](#n-bp)（采用）　从下一个词的预测误差出发，一起更新词向量和网络权重。

**后续与应用**

- [Word2Vec](#n-word)（演进）　保留从上下文学习分布式词表示的目标，简化训练计算。
- [GPT](#n-gpt)（演进）　保留下一个词元预测任务，改用更长上下文的解码器。

<a id="era-2"></a>

## 2006–2016　深度学习的突破

更大的数据集、并行算力和更易训练的网络共同推进了图像识别、翻译与博弈。

<a id="n-dbn"></a>

### 2006　深度信念网络 · 先逐层学习，再整体微调

逐层无监督预训练为深层网络提供了可行的初始化方式。

深层网络曾经很难直接优化。Hinton 等先在无标签数据上逐层学习结构，再联合调整。这条路线与今天的语言模型共享“先学通用表示，再适配任务”的思路，具体目标和架构不同。

- **优势**　先用无标签数据逐层初始化，能给有限标签的后续训练提供起点。
- **局限**　逐层训练过程较繁琐，局部学习目标未必匹配最终任务。
- **适用场景**　对照早期预训练与现代端到端训练。

- 论文　[A Fast Learning Algorithm for Deep Belief Nets](https://pubmed.ncbi.nlm.nih.gov/16764513/)　Geoffrey Hinton 等 · 2006

<details><summary>自测 · 预训练为什么可能帮助小样本任务？</summary>

大量无标签样本可以提供输入结构的信息，让有限的标签主要用于学习任务特有的映射。

</details>

**前置与背景**

- [反向传播](#n-bp)（对读）　理解深层优化的困难，再看逐层预训练如何提供初始参数。

**后续与应用**

- [GPT](#n-gpt)（对读）　两者都先预训练再适配任务，具体学习目标与模型结构不同。

<a id="n-img"></a>

### 2009　ImageNet · 用共享数据比较图像识别方法

大规模、按语义层次组织的标注图像为视觉研究提供共同参照。

这里记录 2009 年的数据集论文。后来 ILSVRC 竞赛使用其中的子集，在统一划分与指标上比较模型，让算法、数据和算力的组合效果更容易检验。

- **优势**　统一图像和标签体系，便于复现、横向比较和迁移学习。
- **局限**　类别组成与标注偏差会影响结论，分类成绩也不能代表全部视觉能力。
- **适用场景**　大规模视觉分类、预训练与迁移实验。

- 论文　[ImageNet: A Large-Scale Hierarchical Image Database](https://image-net.org/static_files/papers/imagenet_cvpr09.pdf)　Jia Deng 等 · 2009

<details><summary>自测 · 数据集和排行榜上的任务有什么区别？</summary>

前者是样本和标签的集合，后者还要指定划分、输入输出、评价指标与提交规则。

</details>

**后续与应用**

- [AlexNet](#n-alex)（评测）　ImageNet 竞赛给卷积网络提供统一的大规模分类任务。
- [ResNet](#n-res)（评测）　在相同的视觉识别任务上检验更深残差网络的表现。
- [ViT](#n-vit)（评测）　利用图像分类结果，比较视觉 Transformer 与卷积模型。

延伸阅读　[MMLU](#n-mmlu) · [SWE-bench](#n-swe)

<a id="n-watson"></a>

### 2011　Watson · 从大量资料中寻找问答证据

IBM Watson 在 2011 年的 Jeopardy! 问答比赛中获胜。

它先分析线索，生成候选答案，寻找支持证据并给候选打分。置信度还影响何时抢答。可以和后来的检索增强生成对读，比较候选排序与生成答案的不同。

- **优势**　候选答案可结合多类证据评分，并用置信度决定是否回答。
- **局限**　检索、候选生成和评分环节多，缺失候选时排序无能为力。
- **适用场景**　资料范围明确、答案可核验的知识问答。

- 史料　[Watson, Jeopardy! Champion](https://www.ibm.com/history/watson-jeopardy)　IBM · 2011
- 论文　[Building Watson: An Overview of the DeepQA Project](https://doi.org/10.1609/aimag.v31i3.2303)　David Ferrucci 等 · 2010

<details><summary>自测 · 为什么问答系统还需要估计置信度？</summary>

如果答错会扣分，系统必须权衡抢答与放弃，最高分候选也可能缺少证据。

</details>

**前置与背景**

- [DENDRAL](#n-den)（对读）　比较专家编写的约束与从文档中搜集、排序证据的做法。
- [ELIZA](#n-eliza)（对读）　同样回应文字问题，前者重组输入，后者还要寻找支持答案的证据。

**后续与应用**

- [RAG](#n-rag)（对读）　比较从文献找证据后给候选排序，和利用证据生成新答案。

<a id="n-alex"></a>

### 2012　AlexNet · 深度卷积网络在大规模识别中突破

GPU 训练的深层 CNN 在 2012 年 ImageNet 竞赛中显著降低分类错误率。

局部卷积提取纹理，深层特征组合出更复杂的结构。ReLU、数据增强、Dropout 以及 GPU 训练一起发挥作用。论文报告的竞赛结果还使用了模型集成。

- **优势**　深层特征能从像素逐步学习复杂图样，适合并行计算。
- **局限**　需要大量标注与训练资源，分类结果不直接解释图像内容。
- **适用场景**　大规模图像分类和卷积特征迁移。

- 论文　[ImageNet Classification with Deep Convolutional Neural Networks](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)　Alex Krizhevsky、Ilya Sutskever、Geoffrey Hinton · 2012

<details><summary>自测 · Top-5 错误率如何计算？</summary>

正确标签没有出现在模型排名前五的预测中才算错。它通常低于只看首选答案的 Top-1 错误率。

</details>

**前置与背景**

- [LeNet-5](#n-lenet)（演进）　保留局部卷积与权重共享，用更深网络和 GPU 扩大训练规模。
- [ImageNet](#n-img)（评测）　ImageNet 竞赛给卷积网络提供统一的大规模分类任务。

**后续与应用**

- [DQN](#n-dqn)（采用）　把深层卷积提取图像特征的思路用于游戏画面，再预测动作价值。
- [ResNet](#n-res)（演进）　在深层卷积网络中引入捷径，缓解网络加深后的优化难题。
- [ViT](#n-vit)（对读）　比较卷积的局部归纳偏置与图像块之间的全局注意力。

<a id="n-word"></a>

### 2013-01-16　Word2Vec · 从上下文学习词向量

CBOW 与 Skip-gram 让大规模语料上的词向量训练更高效。

CBOW 用周围的词预测中心词，Skip-gram 反过来用中心词预测周围的词。训练完成后可以按向量相似度寻找相关词，但同一个词通常只有一份静态表示。

- **优势**　大规模语料上训练词表示的成本较低，可直接计算词间相似度。
- **局限**　同一词通常共用一个向量，难区分不同语境下的词义。
- **适用场景**　快速词语检索、聚类和静态语义特征。

- 论文　[Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)　Tomas Mikolov 等 · 2013-01-16

<details><summary>自测 · “苹果发布电脑”和“吃苹果”里的苹果会有两套词向量吗？</summary>

经典 Word2Vec 通常只有一套。BERT 一类上下文模型能根据句子给出不同表示。

</details>

**前置与背景**

- [神经语言模型](#n-bengio)（演进）　保留从上下文学习分布式词表示的目标，简化训练计算。

**后续与应用**

- [BERT](#n-bert)（对读）　从每个词一份静态向量，转向根据左右文生成不同表示。
- [RAG](#n-rag)（对读）　先理解向量相似度，再看怎样对问题与文档进行检索匹配。

<a id="n-dqn"></a>

### 2013-12-19　DQN · 用神经网络估计游戏动作价值

模型从游戏画面预测各动作的长期收益，把 Q-learning 扩展到高维输入。

2013 年 Atari 预印本使用卷积网络和经验回放。2015 年 Nature 版还采用周期更新的目标网络，让模型追逐的目标相对稳定。两份资料可对照阅读。

- **优势**　无需列举每个画面状态，卷积网络能在相似画面间共享经验。
- **局限**　训练依赖回放、探索与目标稳定性，连续动作难直接取最大值。
- **适用场景**　输入是图像、动作集合有限的游戏控制。

- 论文　[Playing Atari with Deep Reinforcement Learning](https://arxiv.org/abs/1312.5602)　Volodymyr Mnih 等 · 2013-12-19
- 论文　[Human-Level Control Through Deep Reinforcement Learning](https://www.nature.com/articles/nature14236)　Volodymyr Mnih 等 · 2015

<details><summary>自测 · 为什么训练时不直接按连续帧的顺序学习？</summary>

连续帧很相似，随机抽取过去的经验能减弱样本相关性，也能重复利用稀有经历。

</details>

**前置与背景**

- [Q-learning](#n-q)（演进）　用深度网络替代表格，从画面估计各动作的 Q 值。
- [AlexNet](#n-alex)（采用）　把深层卷积提取图像特征的思路用于游戏画面，再预测动作价值。

**后续与应用**

- [AlphaGo](#n-go)（对读）　两者都从交互中学习，AlphaGo 还在落子时进行树搜索。

<a id="n-vae"></a>

### 2013-12-20　VAE · 用概率分布表示潜在特征

编码器给出隐变量分布，解码器根据样本重建输入。

变分自编码器一边鼓励重建准确，一边让近似后验接近给定先验。重参数化把随机噪声与需要学习的均值、尺度分开，便于反向传播。

- **优势**　能同时编码、重建与采样，潜空间便于插值。
- **局限**　重建精度与分布约束存在取舍，细节可能被平滑。
- **适用场景**　压缩表示、潜空间编辑与生成模型的编码阶段。

- 论文　[Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114)　Diederik P Kingma 等 · 2013-12-20

<details><summary>自测 · 为什么要约束隐变量分布？</summary>

希望生成时从先验抽到的点也落在解码器学过的区域。重建准确本身无法保证这一点。

</details>

**前置与背景**

- [EM 算法](#n-em)（对读）　都要处理隐变量，比较迭代估计和让网络学习近似后验。

**后续与应用**

- [GAN](#n-gan)（对读）　比较用重建和分布约束学习生成，与依靠判别器反馈学习生成。
- [潜空间扩散](#n-ldm)（采用）　以自编码器压缩图像。论文中的一种方案采用 KL 正则化。

<a id="n-gan"></a>

### 2014-06-10　GAN · 让生成器和判别器共同训练

生成器学习产生样本，判别器学习分辨真实数据和合成数据。

两个网络交替改进，判别器的反馈给生成器提供学习信号。它能生成逼真的样本，也可能反复生成少数几种模式，忽视数据中的多样性。

- **优势**　判别器的反馈能推动生成器学习逼真细节。
- **局限**　两个网络相互影响，训练可能振荡或出现模式坍塌。
- **适用场景**　可同步训练判别器、强调视觉质感的合成任务。

- 论文　[Generative Adversarial Networks](https://arxiv.org/abs/1406.2661)　Ian J. Goodfellow 等 · 2014-06-10

<details><summary>自测 · 只展示几张漂亮的样图足以证明模型好吗？</summary>

还需检查生成结果是否多样，能否覆盖不同类别，以及有没有复现训练样本。

</details>

**前置与背景**

- [VAE](#n-vae)（对读）　比较用重建和分布约束学习生成，与依靠判别器反馈学习生成。

**后续与应用**

- [扩散模型](#n-ddpm)（对读）　比较判别器提供的反馈与逐步去噪的预测目标。
- [多智能体协作](#n-roles)（对读）　比较生成与评价的分工。多智能体迭代并不等同于训练 GAN。

<a id="n-att"></a>

### 2014-09-01　注意力机制 · 翻译时动态选择相关输入

解码每个词时，模型可以对源句不同位置分配不同权重。

Bahdanau 等让翻译模型学习软对齐。相比把整句塞进固定向量，每一步都能从编码器的多个位置提取信息。此时模型仍依赖循环网络。

- **优势**　每一步能重新读取最相关的源句位置，减少固定向量的信息瓶颈。
- **局限**　早期翻译结构仍依赖循环计算，注意力权重也不等于因果解释。
- **适用场景**　词语对齐、机器翻译和条件序列生成。

- 论文　[Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473)　Dzmitry Bahdanau 等 · 2014-09-01
- 博客　[Attention and Augmented Recurrent Neural Networks](https://distill.pub/2016/augmented-rnns/)　Chris Olah、Shan Carter · 2016

<details><summary>自测 · 这里的注意力与自注意力有何区别？</summary>

翻译对齐时查询来自解码器，信息来自源句。自注意力的查询、键和值来自同一段表示。

</details>

**前置与背景**

- [LSTM](#n-lstm)（对读）　从循环记忆的容量限制，理解为何要动态读取源句多个位置。

**后续与应用**

- [Transformer](#n-tr)（演进）　从翻译时动态对齐源句，发展到用自注意力连接序列内部位置。

延伸阅读　[Seq2Seq](#n-seq)

<a id="n-seq"></a>

### 2014-09-10　Seq2Seq · 把变长输入转换成变长输出

编码器读入一个序列，解码器逐步生成另一个序列。

这份工作用多层 LSTM 完成翻译，编码器把源句压缩成固定维向量，解码器以它为条件生成目标句。与当月公开的注意力论文对比，能看到信息瓶颈在哪里。

- **优势**　输入输出长度可以不同，编码与解码的分工易于复用。
- **局限**　早期固定维度上下文会压缩长句细节，时间步计算仍串行。
- **适用场景**　短序列翻译、转写和序列转换教学。

- 论文　[Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215)　Ilya Sutskever 等 · 2014-09-10

<details><summary>自测 · 输入和输出必须一样长吗？</summary>

不需要。解码器能持续输出，直到生成结束标记或触发长度限制。

</details>

**前置与背景**

- [LSTM](#n-lstm)（采用）　用多层 LSTM 分别编码输入和生成输出。

**后续与应用**

- [Transformer](#n-tr)（演进）　保留编码器和解码器的分工，用注意力替换循环计算。

延伸阅读　[注意力机制](#n-att)

<a id="n-adam"></a>

### 2014-12-22　Adam · 让不同参数拥有不同的更新尺度

利用梯度和梯度平方的移动平均，自适应调整优化步幅。

一阶估计平滑方向，二阶原始矩估计调节尺度。早期估计从零开始，偏差修正减轻初始化影响。优化器仍需要学习率等超参数。

- **优势**　根据梯度统计量调整各参数的更新尺度，便于处理稀疏梯度。
- **局限**　每个参数要维护额外状态，学习率与预热仍需选择。
- **适用场景**　训练参数规模大、梯度尺度不同的神经网络。

- 论文　[Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980)　Diederik P. Kingma 等 · 2014-12-22

<details><summary>自测 · Adam 会代替反向传播吗？</summary>

不会。反向传播提供梯度，Adam 决定怎样利用这些梯度更新参数。

</details>

**前置与背景**

- [反向传播](#n-bp)（采用）　反向传播提供梯度，Adam 利用梯度的移动统计量更新权重。

**后续与应用**

- [Transformer](#n-tr)（采用）　原始 Transformer 用 Adam 更新参数，并配合学习率预热。

延伸阅读　[ResNet](#n-res)

<a id="n-res"></a>

### 2015-12-10　ResNet · 让网络学习相对输入的改变量

跳跃连接把输入直接加回变换结果，使深层网络更容易优化。

若这一层只需要复制输入，残差分支可以逼近零。短路径也方便信号和梯度传播。Transformer 的注意力与前馈模块同样常配合残差连接。

- **优势**　恒等捷径使新增层可以先保留输入，再学习必要改动。
- **局限**　更容易训练不等于计算更省，维度变化还需对齐捷径。
- **适用场景**　构建深层视觉骨干和带残差的注意力模块。

- 论文　[Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385)　Kaiming He 等 · 2015-12-10

<details><summary>自测 · 如果残差分支输出全零，且捷径是恒等映射，结果是什么？</summary>

输出仍是原输入。这个小例子揭示了为什么增加一个模块不必破坏已有表示。

</details>

**前置与背景**

- [反向传播](#n-bp)（对读）　残差连接给反向传递的梯度提供一条较短的通路。
- [ImageNet](#n-img)（评测）　在相同的视觉识别任务上检验更深残差网络的表现。
- [AlexNet](#n-alex)（演进）　在深层卷积网络中引入捷径，缓解网络加深后的优化难题。

**后续与应用**

- [Transformer](#n-tr)（采用）　在注意力与前馈子层外加入残差连接。
- [CLIP](#n-clip)（采用）　原始 CLIP 的一组图像编码器使用改造后的 ResNet。

<a id="n-go"></a>

### 2016-01　AlphaGo · 把策略网络、价值网络和搜索结合

网络建议下哪些棋、估计局面胜率，搜索再检验候选走法。

2016 年论文中的系统从人类棋谱和自我对弈中学习，并在决策时使用蒙特卡洛树搜索。把训练和对局分开看，就能理解为何推理时多搜索也可能提高表现。

- **优势**　策略缩小候选范围，价值估计与搜索可以互相校验。
- **局限**　需要大量对局与搜索预算，并依赖可模拟的棋局规则。
- **适用场景**　能模拟状态转移、允许决策前搜索的博弈。

- 论文　[Mastering the Game of Go with Deep Neural Networks and Tree Search](https://www.nature.com/articles/nature16961)　David Silver 等 · 2016-01

<details><summary>自测 · 策略网络与价值网络分别回答什么？</summary>

策略给出各走法的偏好，价值预测当前局面最终获胜的可能性。

</details>

**前置与背景**

- [Q-learning](#n-q)（对读）　比较按动作价值选动作与显式结合策略、价值和搜索的做法。
- [深蓝](#n-blue)（对读）　比较传统局面评分与学习出的策略、价值如何引导搜索。
- [DQN](#n-dqn)（对读）　两者都从交互中学习，AlphaGo 还在落子时进行树搜索。

**后续与应用**

- [AlphaZero](#n-zero)（演进）　保留网络与树搜索的配合，改为只用规则和自我对弈学习。
- [推理时计算](#n-ttc)（对读）　落子前多搜索与回答前多验证，都把额外计算用在决策阶段。

<a id="n-xgb"></a>

### 2016-03-09　XGBoost · 用一系列树逐步修正预测

提升树每轮根据已有模型的损失信息构建下一棵树。

XGBoost 把正则化目标、二阶信息、高效分裂搜索与稀疏数据处理结合起来，是结构化表格任务中值得比较的基线。

- **优势**　后续树能针对现有误差继续修正，适合捕捉复杂特征交互。
- **局限**　轮次之间存在依赖，学习率、树深与停止轮次需要验证。
- **适用场景**　结构化数据预测、特征工程实验和竞赛基线。

- 论文　[XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754)　Tianqi Chen 等 · 2016-03-09

<details><summary>自测 · 随机森林和提升树能以相同方式并行训练每一棵树吗？</summary>

随机森林的树大体可以独立训练。提升树后一轮依赖前一轮预测，但一轮内的分裂搜索可以并行。

</details>

**前置与背景**

- [决策树](#n-tree)（采用）　以树为基础学习器，逐轮修正已有预测。
- [随机森林](#n-rf)（对读）　随机森林让树各自投票，提升树让后一棵树修正已有结果。

**后续与应用**

- [TabPFN](#n-tab)（对读）　在同一数据划分上比较逐轮拟合的树与上下文预测模型。

<a id="n-gcn"></a>

### 2016-09-09　图卷积网络 · 沿图的边聚合邻居信息

GCN 将节点自己的特征和邻居特征组合起来，利用少量标签分类。

论文使用带归一化的图结构传播特征。堆叠多层使更远的节点参与表示更新。在图上，谁与谁连接由边决定，这与图像上规则排列的像素不同。

- **优势**　能直接利用邻接结构，把少量标签的信息传播给相邻节点。
- **局限**　边的质量影响传播，层数过多时不同节点的表示可能趋同。
- **适用场景**　引文网络、用户关系和其他有明确边的节点分类。

- 论文　[Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907)　Thomas N. Kipf 等 · 2016-09-09

<details><summary>自测 · 只使用一跳聚合，经过两层后最远能接触多远的节点？</summary>

最多两跳。第一层汇集邻居，第二层再汇集邻居已取得的信息。

</details>

**前置与背景**

- [LeNet-5](#n-lenet)（对读）　把规则像素网格上的局部聚合，换成图上按邻边汇集信息。

**后续与应用**

- [Transformer](#n-tr)（对读）　一个按给定邻边聚合信息，另一个用注意力动态学习位置间权重。

<a id="era-3"></a>

## 2017–2020　Transformer 与预训练

注意力改变了序列处理的方法。预训练、检索与上下文示范逐渐成为可组合的能力。

<a id="n-moe"></a>

### 2017-01-23　稀疏 MoE · 让不同输入调用不同子网络

门控网络只激活少量专家，增加总容量的同时控制单次计算量。

稀疏混合专家层为每个输入选择部分前馈子网络。专家并非按人工职业分工。训练时还要考虑负载均衡，部署时要考虑跨设备通信和权重存储。

- **优势**　只激活部分专家，可以相对独立地增加总容量和单次计算。
- **局限**　路由不均、跨卡通信和全部权重的存储会影响实际收益。
- **适用场景**　模型容量需求大、能承担分布式调度的训练或服务。

- 论文　[Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538)　Noam Shazeer 等 · 2017-01-23

<details><summary>自测 · 模型每次只用两个专家，是否只需存两个专家？</summary>

通常仍要保存全部权重，因为下一次路由可能选中其他专家。激活参数和总参数是两个指标。

</details>

**后续与应用**

- [Switch](#n-switch)（演进）　把稀疏路由简化为每个词元只选一名专家。
- [Mixtral](#n-mix)（采用）　每层按词元选择八个前馈专家中的两个。
- [DeepSeek-V3](#n-v3)（采用）　以稀疏专家扩展总参数量，并控制单个词元激活的计算。
- [GPT-5](#n-five)（对读）　前者在网络层内分配词元，后者在系统层面为请求选处理方式。

<a id="n-tr"></a>

### 2017-06-12　Transformer · 用自注意力连接序列中的位置

每个位置通过查询、键和值，从可见的其他位置提取信息。

原论文面向机器翻译。多头注意力并行建立不同联系，位置编码提供顺序，前馈层分别变换每个位置。训练能并行处理多个位置，自回归模型生成新词时仍要逐步解码。

- **优势**　训练时多个位置可以并行计算，远距离词元能直接交换信息。
- **局限**　标准密集注意力的成对计算随长度平方增长，生成仍可能逐词进行。
- **适用场景**　跨句依赖明显的翻译、预训练和图文序列建模。

- 论文　[Attention Is All You Need](https://arxiv.org/abs/1706.03762)　Ashish Vaswani 等 · 2017-06-12
- 教程　[Transformer 的原理与实现](https://zh.d2l.ai/chapter_attention-mechanisms/transformer.html)　动手学深度学习
- 博客　[The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)　Jay Alammar · 2018
- 博客　[Transformer: A Novel Neural Network Architecture for Language Understanding](https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/)　Google Research · 2017

<details><summary>自测 · 为什么 GPT 训练时需要因果掩码？</summary>

预测下一个词时不能看见未来的正确答案。掩码挡住右侧位置，让并行训练符合实际生成时的信息条件。

</details>

**前置与背景**

- [注意力机制](#n-att)（演进）　从翻译时动态对齐源句，发展到用自注意力连接序列内部位置。
- [Seq2Seq](#n-seq)（演进）　保留编码器和解码器的分工，用注意力替换循环计算。
- [Adam](#n-adam)（采用）　原始 Transformer 用 Adam 更新参数，并配合学习率预热。
- [ResNet](#n-res)（采用）　在注意力与前馈子层外加入残差连接。
- [图卷积网络](#n-gcn)（对读）　一个按给定邻边聚合信息，另一个用注意力动态学习位置间权重。

**后续与应用**

- [GPT](#n-gpt)（采用）　保留解码器和因果掩码，改用通用文本做自回归预训练。
- [BERT](#n-bert)（采用）　以双向 Transformer 编码器学习上下文表示。
- [ViT](#n-vit)（采用）　把图像块当作词元，交给 Transformer 编码器。
- [Switch](#n-switch)（演进）　把 Transformer 的前馈层换成稀疏路由的专家层。
- [FlashAttention](#n-flash)（演进）　重排精确注意力的计算与访存，减少中间结果的显存读写。
- [LoRA](#n-lora)（采用）　冻结预训练层，在注意力投影等权重上加入低秩更新。
- [AlphaFold2](#n-af)（采用）　将注意力模块用于序列和成对关系的表示更新。
- [Mamba](#n-mamba)（对读）　比较显式读取历史词元与用选择性状态保留历史信息。
- [PagedAttention](#n-paged)（采用）　为自回归注意力生成的键值缓存设计按块分配机制。

<a id="n-pref"></a>

### 2017-06-12　人类偏好 · 从成对比较学习奖励

让人选择更好的行为片段，再把偏好学成可用于强化学习的奖励。

有些任务很难手写奖励函数，但人能比较两段行为。研究者用比较数据训练奖励预测器，再优化智能体策略。这是理解后来语言模型 RLHF 的关键一步。

- **优势**　人在难写清奖励函数时仍能提供相对偏好。
- **局限**　偏好样本有标注成本，学到的奖励可能偏离真实意图。
- **适用场景**　能比较两个候选，却难给出精确绝对分数的任务。

- 论文　[Deep reinforcement learning from human preferences](https://arxiv.org/abs/1706.03741)　Paul Christiano 等 · 2017-06-12

<details><summary>自测 · 如果学到的奖励遗漏了关键要求，会发生什么？</summary>

策略可能钻评分规则的空子，拿到高分却偏离人的意图，因此还需要独立评估。

</details>

**前置与背景**

- [REINFORCE](#n-rein)（对读）　策略梯度需要回报信号。人类偏好给出了构造奖励的一种办法。

**后续与应用**

- [InstructGPT](#n-instruct)（采用）　用人类对候选回答的排序训练奖励模型，再优化生成策略。
- [宪法式 AI](#n-cai)（演进）　让模型依据原则产生部分偏好反馈，改变反馈的获取方式。
- [DPO](#n-dpo)（采用）　沿用成对偏好数据，直接学习更偏向优选答案的策略。

延伸阅读　[PPO](#n-ppo)

<a id="n-ppo"></a>

### 2017-07-20　PPO · 限制一次策略更新的幅度

PPO 的裁剪目标削弱过大策略变化带来的额外优化收益。

新旧策略对采样动作给出不同概率。根据优势的正负，裁剪机制限制继续放大某些变化的收益。它提高训练稳定性，但无法保证所有动作概率都在固定范围内。

- **优势**　裁剪目标降低大幅更新带来的风险，便于多轮小步优化。
- **局限**　通常需要持续采样和维护价值模型，裁剪不保证所有策略变化都很小。
- **适用场景**　能持续交互或有奖励模型的策略训练。

- 论文　[Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347)　John Schulman 等 · 2017-07-20
- 教程　[Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html)　OpenAI Spinning Up

<details><summary>自测 · PPO 和 RLHF 是同一个概念吗？</summary>

RLHF 描述反馈来源与训练流程，PPO 是可以放在该流程中的一种策略优化算法。

</details>

**前置与背景**

- [REINFORCE](#n-rein)（演进）　沿着策略梯度思路，引入新旧策略的概率比与裁剪目标。

**后续与应用**

- [InstructGPT](#n-instruct)（采用）　使用 PPO 按奖励模型的评分更新语言模型策略。
- [GRPO](#n-grpo)（演进）　保留裁剪式策略优化，用同题多份回答估计优势，减少价值网络开销。

<a id="n-zero"></a>

### 2017-12-05　AlphaZero · 从规则和自我对弈出发

同一类算法在国际象棋、将棋和围棋上学习决策。

给定游戏规则，用搜索改善当前策略产生的选择，再用对局结果和搜索分布更新网络。相比早期 AlphaGo，这一流程不再需要人类棋谱示范。

- **优势**　同一套搜索和自我对弈框架可以用于多种棋类。
- **局限**　需要明确的规则、胜负反馈和可承担的大量模拟。
- **适用场景**　缺少人类示范但规则完备的游戏。

- 论文　[Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm](https://arxiv.org/abs/1712.01815)　David Silver 等 · 2017-12-05

<details><summary>自测 · “从零开始”是否意味着连游戏规则也不知道？</summary>

不是。合法走法、状态转移和胜负判定等仍由游戏规则提供。

</details>

**前置与背景**

- [AlphaGo](#n-go)（演进）　保留网络与树搜索的配合，改为只用规则和自我对弈学习。

**后续与应用**

- [AlphaProof](#n-proof)（对读）　比较棋局胜负和形式证明检查器怎样提供明确反馈。
- [AlphaEvolve](#n-alphae)（对读）　比较自我对弈和候选程序搜索如何利用自动评分改进选择。

<a id="n-gpt"></a>

### 2018-06-11　GPT · 先预训练，再适配具体任务

用单向 Transformer 做下一词元预测，再用标注样本微调。

一个词元（token）可能是字、词或词的一部分。生成式预训练从原文自动获得目标，具体任务再提供监督信号。这让同一组参数可以服务多种语言任务。

- **优势**　同一个生成式预训练底座能迁移到多项任务，减少从头训练的需要。
- **局限**　从左到右读文本无法直接使用未来词元，早期方法仍需逐任务微调。
- **适用场景**　文本生成、续写以及有少量标注的下游适配。

- 博客　[Improving Language Understanding with Unsupervised Learning](https://openai.com/index/language-unsupervised/)　OpenAI · 2018-06-11
- 论文　[Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)　Alec Radford 等 · 2018-06

<details><summary>自测 · 预训练没有人工标签，学习信号从哪里来？</summary>

将原文错开一位，就得到每段前缀对应的下一词元。这属于自监督学习。

</details>

**前置与背景**

- [神经语言模型](#n-bengio)（演进）　保留下一个词元预测任务，改用更长上下文的解码器。
- [深度信念网络](#n-dbn)（对读）　两者都先预训练再适配任务，具体学习目标与模型结构不同。
- [Transformer](#n-tr)（采用）　保留解码器和因果掩码，改用通用文本做自回归预训练。

**后续与应用**

- [GPT-2](#n-gpt2)（演进）　扩大自回归预训练，检验同一模型的零样本任务迁移。

延伸阅读　[BERT](#n-bert)

<a id="n-bert"></a>

### 2018-10-11　BERT · 从双向上下文理解文本

遮住部分词元，让编码器结合左右上下文恢复它们。

BERT 的预训练还包含下一句预测。双向表示适合分类、句对判断和抽取式问答。和同期 GPT 对照，最重要的差别是预测时能看到哪些位置。

- **优势**　同时利用空白两侧的文字，有利于区分语义和抽取答案。
- **局限**　掩码恢复与逐词生成的目标不同，原始编码器不直接负责长篇续写。
- **适用场景**　文本分类、实体抽取、检索编码和阅读理解。

- 论文　[BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805)　Jacob Devlin 等 · 2018-10-11

<details><summary>自测 · 填补句子中间的空白，右边的词能派上用场吗？</summary>

BERT 可以直接使用空白右侧的信息。标准从左到右的自回归预测只能看前缀。

</details>

**前置与背景**

- [Word2Vec](#n-word)（对读）　从每个词一份静态向量，转向根据左右文生成不同表示。
- [Transformer](#n-tr)（采用）　以双向 Transformer 编码器学习上下文表示。

**后续与应用**

- [RAG](#n-rag)（采用）　原始 RAG 的稠密检索组件使用基于 BERT 的问题与文档编码器。

延伸阅读　[GPT](#n-gpt)

<a id="n-gpt2"></a>

### 2019-02-14　GPT-2 · 把不同任务写成文本续写

更大规模的语言模型在部分任务上表现出零样本迁移能力。

把翻译、摘要或阅读理解转换成文本上下文，让同一个模型接着往下写。效果依赖提示形式和训练数据，促使研究者进一步研究上下文示例的作用。

- **优势**　可通过设计文本前缀尝试新任务，减少专门训练步骤。
- **局限**　零样本表现受提示和数据分布影响，精确格式不易控制。
- **适用场景**　生成原型、续写与零样本任务迁移测试。

- 博客　[Better Language Models and Their Implications](https://openai.com/index/better-language-models/)　OpenAI · 2019-02-14
- 论文　[Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)　Alec Radford 等 · 2019-02

<details><summary>自测 · 零样本测试意味着模型从未接触过相关知识吗？</summary>

它通常只表示评测时没有提供该任务的示例。预训练语料可能已经包含相关知识。

</details>

**前置与背景**

- [GPT](#n-gpt)（演进）　扩大自回归预训练，检验同一模型的零样本任务迁移。

**后续与应用**

- [GPT-3](#n-gpt3)（演进）　扩大生成式预训练，在提示中加入少量任务示例。

<a id="n-scale"></a>

### 2020-01-23　规模定律 · 量化模型、数据与计算量的关系

在一定实验区间内，语言模型损失随规模变化呈现经验规律。

Kaplan 等分别研究参数量、数据量和训练计算量对交叉熵损失的影响。把规律用于资源规划时要看训练配方、数据分布和预算区间。

- **优势**　为模型规模、数据量和计算预算的取舍提供可检验的经验参照。
- **局限**　实验区间外的预测可能失效，损失也不能直接换算为业务通过率。
- **适用场景**　规划预训练规模和小模型外推实验。

- 论文　[Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)　Jared Kaplan 等 · 2020-01-23

<details><summary>自测 · 损失按规律下降，能直接推算出代码任务通过率吗？</summary>

不能。平均预测损失与某个下游任务的离散通过率之间还隔着任务定义、提示和评测方式。

</details>

**后续与应用**

- [Chinchilla](#n-chin)（演进）　重新估算固定算力下，参数规模和训练词元如何分配。
- [GPT-3](#n-gpt3)（对读）　对照损失的规模规律，观察不同大小模型的少样本表现。
- [推理时计算](#n-ttc)（对读）　比较增加训练算力与为当前问题分配更多推理算力。

<a id="n-rag"></a>

### 2020-05-22　RAG · 把外部检索接到文本生成上

先检索相关段落，再让生成器利用这些证据回答问题。

原始 RAG 结合参数化模型与外部文档索引。知识库可以独立更新。评测时要分别检查检索是否找到证据、生成内容是否忠实，以及引用是否真正支持结论。

- **优势**　外部资料可单独更新，能保留回答依据供人核对。
- **局限**　检索漏掉关键证据或取回过期资料时，生成答案仍可能出错。
- **适用场景**　版本变化频繁的文档问答、知识库检索和事实核查。

- 论文　[Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)　Patrick Lewis 等 · 2020-05-22

<details><summary>自测 · 知识库明明有答案，系统仍然答错，先检查什么？</summary>

先看实际检索到的段落。若证据没被召回，优化检索。若证据已经在上下文里，检查生成与引用。

</details>

**前置与背景**

- [近邻分类](#n-knn)（对读）　都要找相似对象，RAG 检索到的是可用于回答问题的文档。
- [Watson](#n-watson)（对读）　比较从文献找证据后给候选排序，和利用证据生成新答案。
- [Word2Vec](#n-word)（对读）　先理解向量相似度，再看怎样对问题与文档进行检索匹配。
- [BERT](#n-bert)（采用）　原始 RAG 的稠密检索组件使用基于 BERT 的问题与文档编码器。

**后续与应用**

- [ReAct](#n-react)（对读）　RAG 提供检索证据，ReAct 还要决定何时行动及怎样利用返回结果。
- [上下文工程](#n-ctx)（采用）　把按需检索作为管理智能体有限上下文的一种手段。

<a id="n-gpt3"></a>

### 2020-05-28　GPT-3 · 在上下文里给出任务示范

给模型几组输入输出示例，它能在不更新权重的情况下模仿任务。

少样本上下文学习把任务说明、示例和待处理输入放进同一个提示。它降低了尝试新任务的门槛，也让示例顺序、提示措辞与模型规模成为实验变量。

- **优势**　用少量示范就能切换任务，通常不必为每次尝试更新模型权重。
- **局限**　示例的表达、顺序和占用的上下文会影响结果与成本。
- **适用场景**　快速验证分类、结构化提取或生成任务的提示设计。

- 论文　[Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)　Tom B. Brown 等 · 2020-05-28

<details><summary>自测 · 在对话里放三条例子算不算微调？</summary>

一般不算。示例改变了当前输入，微调则通过训练改变参数。

</details>

**前置与背景**

- [GPT-2](#n-gpt2)（演进）　扩大生成式预训练，在提示中加入少量任务示例。
- [规模定律](#n-scale)（对读）　对照损失的规模规律，观察不同大小模型的少样本表现。

**后续与应用**

- [思维链 CoT](#n-cot)（采用）　在少样本示范里写出中间推导，观察多步问题的表现。
- [InstructGPT](#n-instruct)（采用）　在 GPT-3 系列底座上加入示范微调和偏好优化。
- [LoRA](#n-lora)（采用）　LoRA 原论文在 GPT-3 等模型上验证了低秩微调。
- [HumanEval](#n-humaneval)（对读）　代码模型的能力从文本续写扩展到用单元测试判定函数行为。
- [基础模型](#n-fm)（对读）　以大规模预训练和少样本适配为例，理解基础模型概念。

<a id="n-ddpm"></a>

### 2020-06-19　扩散模型 · 从逐步去噪中学习生成

训练时向数据逐步加噪，生成时从噪声出发逐步还原结构。

DDPM 把一次性生成分解为许多带噪声等级的预测任务。常见训练方法让网络预测加入的噪声。多次去噪提供可控的过程，也带来采样成本。

- **优势**　把复杂生成分成许多局部去噪任务，训练目标明确。
- **局限**　采样往往要反复运行网络，生成速度受迭代次数影响。
- **适用场景**　允许多步采样、强调质量和多样性的图像生成。

- 论文　[Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239)　Jonathan Ho 等 · 2020-06-19

<details><summary>自测 · 训练中的噪声标签从哪里来？</summary>

加噪过程由程序控制，采样时就知道加了什么噪声，不需要人标注。

</details>

**前置与背景**

- [GAN](#n-gan)（对读）　比较判别器提供的反馈与逐步去噪的预测目标。

**后续与应用**

- [潜空间扩散](#n-ldm)（演进）　把逐步去噪从高维像素空间转移到压缩表示中。

延伸阅读　[VAE](#n-vae)

<a id="n-mmlu"></a>

### 2020-09-07　MMLU · 用多学科选择题测试知识

57 个学科的选择题让同一模型在多个领域接受统一形式的测试。

汇总准确率方便比较，但可能掩盖学科差异。题目采用封闭选项，不能单独测出能否搜索证据、执行代码或持续完成一项复杂任务。

- **优势**　能按统一题型对照多个学科的能力，定位知识薄弱区。
- **局限**　多选题无法验证长任务执行，公开题库也需检查训练重叠。
- **适用场景**　跨学科知识评估和分学科误差分析。

- 论文　[Measuring Massive Multitask Language Understanding](https://arxiv.org/abs/2009.03300)　Dan Hendrycks 等 · 2020-09-07

<details><summary>自测 · 两个模型的总分相同，学科表现会相同吗？</summary>

未必。可以查看逐学科成绩、样本数、提示设置和是否允许使用工具。

</details>

**前置与背景**

- [图灵测试](#n-turing)（对读）　比较两种衡量智能的方式，一种靠交谈判断，一种用标准答案评分。

**后续与应用**

- [HumanEval](#n-humaneval)（对读）　从多学科选择题评分转向执行程序验证功能。
- [GPT-4](#n-gpt4)（评测）　GPT-4 技术报告用 MMLU 检验跨学科的知识表现。

延伸阅读　[SWE-bench](#n-swe)

<a id="n-vit"></a>

### 2020-10-22　ViT · 把图像切成序列交给 Transformer

图像块经过线性投影，变成带位置的视觉词元。

Vision Transformer 将自注意力迁移到图像分类。与卷积逐层扩大感受野不同，全局自注意力可以从一开始连接远处图块，但图块越多，标准注意力计算越贵。

- **优势**　自注意力可以在远距离图块之间直接建立联系。
- **局限**　小图块会迅速增加词元数，训练对数据和算力较敏感。
- **适用场景**　大规模视觉预训练和图文系统的图像编码。

- 论文　[An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929)　Alexey Dosovitskiy 等 · 2020-10-22

<details><summary>自测 · 224 × 224 的图像切成 16 × 16 的不重叠块，有多少块？</summary>

14 × 14 = 196 块，尚未计入分类词元。边长减半的图块会让块数变为四倍。

</details>

**前置与背景**

- [ImageNet](#n-img)（评测）　利用图像分类结果，比较视觉 Transformer 与卷积模型。
- [AlexNet](#n-alex)（对读）　比较卷积的局部归纳偏置与图像块之间的全局注意力。
- [Transformer](#n-tr)（采用）　把图像块当作词元，交给 Transformer 编码器。

**后续与应用**

- [CLIP](#n-clip)（采用）　CLIP 的一类图像编码器采用 ViT，与文本编码器共同训练。
- [Sora](#n-sora)（对读）　从空间图像块延伸到同时带时间维度的视频块。

<a id="era-4"></a>

## 2021–2022　生成模型与指令对齐

模型开始关联图像与语言、跟随意图，再利用环境返回的信息决定下一步。

<a id="n-switch"></a>

### 2021-01-11　Switch · 每个词元选择一个专家

Switch Transformer 简化专家路由，让稀疏模型更容易扩展。

路由器为每个词元选择一个前馈专家。不同词元可以走不同路径。某个专家如果过于热门，就会形成容量瓶颈，所以负载均衡也是训练目标的一部分。

- **优势**　每个词元只选择一个专家，简化稀疏调度。
- **局限**　路由错误时没有第二个专家补充，容量不足还会带来拥塞。
- **适用场景**　需要控制每个词元前馈计算量的大规模稀疏模型。

- 论文　[Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity](https://arxiv.org/abs/2101.03961)　William Fedus 等 · 2021-01-11

<details><summary>自测 · 两个相邻词元一定由同一个专家处理吗？</summary>

不一定。路由根据当前表示计算，同一层也可以分给不同专家。

</details>

**前置与背景**

- [稀疏 MoE](#n-moe)（演进）　把稀疏路由简化为每个词元只选一名专家。
- [Transformer](#n-tr)（演进）　把 Transformer 的前馈层换成稀疏路由的专家层。

**后续与应用**

- [Mixtral](#n-mix)（对读）　比较单专家路由和每个词元选择两个专家的取舍。

<a id="n-clip"></a>

### 2021-02-26　CLIP · 让图像和文本共享表示空间

对比学习拉近匹配的图文对，拉远批次中不匹配的配对。

分别编码一张图片和多条候选类别描述，再比较相似度。用自然语言描述新类别，就有机会进行零样本分类。此处日期取论文预印本。

- **优势**　能用文字定义新类别，也能把图片和文本放到同一空间检索。
- **局限**　相似度容易受提示措辞和背景相关性影响，不能单独完成开放式回答。
- **适用场景**　以文搜图、零样本分类与视觉编码。

- 论文　[Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020)　Alec Radford 等 · 2021-02-26

<details><summary>自测 · CLIP 可以直接写出一段图片说明吗？</summary>

原始 CLIP 主要给出表示和相似度，能给候选说明排序。自由生成文字还需要生成模型。

</details>

**前置与背景**

- [ResNet](#n-res)（采用）　原始 CLIP 的一组图像编码器使用改造后的 ResNet。
- [ViT](#n-vit)（采用）　CLIP 的一类图像编码器采用 ViT，与文本编码器共同训练。

**后续与应用**

- [基础模型](#n-fm)（对读）　从可迁移的图文表示，理解基础模型为什么可以跨任务使用。
- [LLaVA](#n-llava)（采用）　把 CLIP 视觉编码器的图像特征接到语言模型。
- [潜空间扩散](#n-ldm)（对读）　比较图文的相似度表示和在去噪中加入文本条件的做法。

<a id="n-lora"></a>

### 2021-06-17　LoRA · 用低秩增量微调大模型

冻结已有权重，只学习两个小矩阵组成的更新量。

如果任务适配所需的变化集中在少数方向，就可以用低秩分解减少可训练参数和优化器状态。推理时可在兼容的线性层上合并增量。

- **优势**　训练与保存的增量参数较少，多个任务可以共享底座。
- **局限**　底座权重仍需加载，秩太低或注入位置不合适会限制适配。
- **适用场景**　同一基础模型需要服务多种领域的轻量微调。

- 论文　[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)　Edward J. Hu 等 · 2021-06-17

<details><summary>自测 · 在 1,000 × 1,000 的权重上用秩 8 的 LoRA，要训练多少参数？</summary>

忽略偏置时为 1,000 × 8 + 8 × 1,000 = 16,000，约为原矩阵的 1.6%。

</details>

**前置与背景**

- [Transformer](#n-tr)（采用）　冻结预训练层，在注意力投影等权重上加入低秩更新。
- [GPT-3](#n-gpt3)（采用）　LoRA 原论文在 GPT-3 等模型上验证了低秩微调。

**后续与应用**

- [QLoRA](#n-qlora)（演进）　保留低秩适配器，把冻结的底座进一步量化以节省显存。

<a id="n-af"></a>

### 2021-07　AlphaFold2 · 把领域结构纳入深度模型

AlphaFold2 展示了注意力和几何表示如何服务于科学预测。

2021 年 Nature 论文把序列间的关联、成对关系和三维几何信息结合起来。它说明可以把领域约束和学习到的表示放在同一模型里，并对不同部分给出置信信息。

- **优势**　把成对关系与几何约束放入统一预测流程，并给出局部置信信息。
- **局限**　输出依赖输入和训练分布，预测置信度仍需独立验证。
- **适用场景**　理解注意力、几何先验与科学模型验证之间的配合。

- 论文　[Highly Accurate Protein Structure Prediction with AlphaFold](https://www.nature.com/articles/s41586-021-03819-2)　John Jumper 等 · 2021-07

<details><summary>自测 · 一项专门任务上表现突出，能说明系统可以处理所有科学问题吗？</summary>

不能。还要看任务定义、数据分布、置信度校准以及独立验证。

</details>

**前置与背景**

- [Transformer](#n-tr)（采用）　将注意力模块用于序列和成对关系的表示更新。

延伸阅读　[AlphaEvolve](#n-alphae)

<a id="n-humaneval"></a>

### 2021-07-07　HumanEval · 用单元测试检查生成的代码

Codex 论文引入 HumanEval，根据函数运行结果判分。

给定函数签名和说明，模型补全代码，再运行一组测试。pass@k 衡量抽取 k 个候选时至少有一个通过的概率。单函数任务与跨文件修改仓库需要的能力相差很大。

- **优势**　按可执行行为评分，功能等价的不同写法都有机会通过。
- **局限**　单函数和有限测试覆盖不到仓库依赖、长期维护及完整需求。
- **适用场景**　快速比较代码补全模型，控制采样预算后观察 pass@k。

- 论文　[Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374)　Mark Chen 等 · 2021-07-07

<details><summary>自测 · 一个系统报告 pass@10，另一个报告 pass@1，能直接比高低吗？</summary>

不能。尝试次数改变成功机会，应统一采样预算、测试环境和统计方法。

</details>

**前置与背景**

- [GPT-3](#n-gpt3)（对读）　代码模型的能力从文本续写扩展到用单元测试判定函数行为。
- [MMLU](#n-mmlu)（对读）　从多学科选择题评分转向执行程序验证功能。

**后续与应用**

- [SWE-bench](#n-swe)（对读）　从补全一个函数转向理解真实仓库并提交跨文件修复。
- [RLVR](#n-rlvr)（对读）　单元测试既能评估答案，也可在训练中提供可验证奖励。
- [Codex 智能体](#n-codex)（对读）　同名 Codex 从论文中的代码模型，延伸到能在环境里执行任务的系统。

<a id="n-fm"></a>

### 2021-08-16　基础模型 · 同一份预训练能力服务多种任务

斯坦福团队用“基础模型”概括广泛预训练、再适配下游的模式。

通用底座能减少每个任务从头训练的成本。多个应用共享同一底座，也可能共享偏差和薄弱环节。这份报告适合理解模型、数据、适配和应用之间的关系。

- **优势**　用同一框架对照预训练、适配和部署，便于识别共享能力与风险。
- **局限**　分类框架本身不能保证任何具体下游任务的效果。
- **适用场景**　比较通用底座与专用模型的研究设计。

- 论文　[On the Opportunities and Risks of Foundation Models](https://arxiv.org/abs/2108.07258)　Rishi Bommasani 等 · 2021-08-16

<details><summary>自测 · 一个基础模型一定是语言模型吗？</summary>

不一定。视觉、语音和表格等领域也可以训练适配多个任务的通用底座。

</details>

**前置与背景**

- [GPT-3](#n-gpt3)（对读）　以大规模预训练和少样本适配为例，理解基础模型概念。
- [CLIP](#n-clip)（对读）　从可迁移的图文表示，理解基础模型为什么可以跨任务使用。

**后续与应用**

- [TabPFN](#n-tab)（采用）　把先预训练、再适配的思路用于小规模表格预测。

<a id="n-ldm"></a>

### 2021-12-20　潜空间扩散 · 在压缩表示上逐步生成图片

先把图像压缩到潜空间，在较小的表示上做扩散，再解码返回像素。

压缩减少了高分辨率生成的计算负担。交叉注意力可以把文本等条件送入去噪网络。这个架构是理解 Stable Diffusion 工作方式的基础。

- **优势**　把多次去噪放在更小的潜空间里，降低高分辨率生成的计算压力。
- **局限**　压缩丢失的细节难靠后续去噪恢复，仍有多步采样延迟。
- **适用场景**　高分辨率文生图、带条件的图像编辑。

- 论文　[High-Resolution Image Synthesis with Latent Diffusion Models](https://arxiv.org/abs/2112.10752)　Robin Rombach 等 · 2021-12-20

<details><summary>自测 · 压缩比例越高越好吗？</summary>

更小的表示节省计算，但编码器丢失的细节可能无法恢复。需要在保真度与成本间取舍。

</details>

**前置与背景**

- [VAE](#n-vae)（采用）　以自编码器压缩图像。论文中的一种方案采用 KL 正则化。
- [扩散模型](#n-ddpm)（演进）　把逐步去噪从高维像素空间转移到压缩表示中。
- [CLIP](#n-clip)（对读）　比较图文的相似度表示和在去噪中加入文本条件的做法。

**后续与应用**

- [Sora](#n-sora)（演进）　在压缩的时空表示上做扩散，把图像生成扩展到视频。

<a id="n-cot"></a>

### 2022-01-28　思维链 CoT · 用中间步骤示范多步任务

提示中的示例写出中间推导，引导模型逐步解决问题。

论文研究了算术、常识与符号推理等任务。生成可读的中间文本有时能提高正确率，但流畅的解释也可能包含错误，仍需验算或独立证据。

- **优势**　少量示例即可引导任务分解，无须专门微调模型。
- **局限**　中间推导可能自洽却错误，单靠提示不能获取新的外部证据。
- **适用场景**　已给出必要信息、需要多步推断且最终答案可验算的题目。

- 论文　[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903)　Jason Wei 等 · 2022-01-28

<details><summary>自测 · CoT 与 ReAct 的关键区别是什么？</summary>

CoT 示例展示中间推导。ReAct 还允许采取外部动作，并根据新的观察改变下一步。

</details>

**前置与背景**

- [GPT-3](#n-gpt3)（采用）　在少样本示范里写出中间推导，观察多步问题的表现。

**后续与应用**

- [ReAct](#n-react)（演进）　在中间推理步骤之间插入外部行动，并让观察结果影响下一步。
- [推理时计算](#n-ttc)（对读）　从写出一条推导，扩展到给候选生成、验证和修订分配预算。

<a id="n-instruct"></a>

### 2022-03-04　InstructGPT · 用人类反馈对齐指令

示范数据教模型怎样回应，偏好排序帮助训练奖励模型，再用强化学习优化。

经典 InstructGPT 流程先做监督微调（SFT），再学习人类对候选答案的偏好，最后用 PPO 优化策略，并用参考模型约束偏移。偏好数据来自特定人群与标注规范。

- **优势**　能把人工示范和成对偏好结合，用于改善指令遵循。
- **局限**　需要收集人类判断，并维护奖励模型和在线训练流程。
- **适用场景**　需要学习开放式回答偏好、能持续抽检输出的助手。

- 论文　[Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)　Long Ouyang 等 · 2022-03-04

<details><summary>自测 · 奖励模型给出的高分能直接当作事实置信度吗？</summary>

不能。它拟合的是标注者更偏好哪个回答。准确性应使用独立的事实或任务测试检验。

</details>

**前置与背景**

- [人类偏好](#n-pref)（采用）　用人类对候选回答的排序训练奖励模型，再优化生成策略。
- [PPO](#n-ppo)（采用）　使用 PPO 按奖励模型的评分更新语言模型策略。
- [GPT-3](#n-gpt3)（采用）　在 GPT-3 系列底座上加入示范微调和偏好优化。

**后续与应用**

- [ChatGPT](#n-chat)（演进）　沿用人类反馈训练流程，再面向多轮对话调整示范和反馈。
- [DPO](#n-dpo)（对读）　对照显式奖励模型加 PPO 的流程，理解直接偏好优化省去了哪些步骤。
- [宪法式 AI](#n-cai)（对读）　比较人类偏好与依据书面原则生成的 AI 反馈。

<a id="n-chin"></a>

### 2022-03-29　Chinchilla · 固定算力下重新分配模型与数据

同样的训练预算可以投向更大模型，也可以让较小模型读更多文本。

论文重新估算计算最优的训练分配，发现此前一些大模型相对训练不足。论文讨论的经验比例与实验配置有关，还要区分一次性训练成本和长期推理成本。

- **优势**　同等训练预算下，有机会用更小模型和更多数据获得更低损失。
- **局限**　结论依赖语料质量、训练方案和预算区间，还要另估推理成本。
- **适用场景**　确定预训练时模型参数与数据量的分配。

- 论文　[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556)　Jordan Hoffmann 等 · 2022-03-29

<details><summary>自测 · 为什么较小的模型有时能赢过更大的模型？</summary>

如果大模型没有充分训练，较小模型在同样预算下能学习更多词元，可能取得更低损失。

</details>

**前置与背景**

- [规模定律](#n-scale)（演进）　重新估算固定算力下，参数规模和训练词元如何分配。

**后续与应用**

- [LLaMA](#n-llama)（采用）　沿用计算预算与数据量的分析，并把推理成本纳入模型规模选择。
- [推理时计算](#n-ttc)（对读）　分别考虑训练阶段多读数据和回答阶段多做推理的代价。

<a id="n-flash"></a>

### 2022-05-27　FlashAttention · 减少注意力计算中的显存读写

分块计算并在线归一化，避免完整注意力矩阵反复写回显存。

标准密集注意力的结果在数值精度范围内保持一致。通过重排计算和访存，减少显存流量与中间存储。原版算法没有消除所有词元两两交互的计算量。

- **优势**　在保持密集注意力计算目标的同时减少中间读写和显存占用。
- **局限**　并未消除所有位置对的计算，实际收益依赖硬件和内核支持。
- **适用场景**　GPU 上的长序列训练和注意力计算加速。

- 论文　[FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135)　Tri Dao 等 · 2022-05-27

<details><summary>自测 · 注意力变快，就代表计算复杂度变成线性了吗？</summary>

不代表。原版仍计算两两关系，主要收益来自内存访问与硬件利用率。

</details>

**前置与背景**

- [Transformer](#n-tr)（演进）　重排精确注意力的计算与访存，减少中间结果的显存读写。

**后续与应用**

- [PagedAttention](#n-paged)（对读）　一种优化注意力算子读写，另一种管理服务中的键值缓存。
- [DeepSeek-V4](#n-ds4)（对读）　比较优化精确注意力访存与用压缩和稀疏选择减少计算。

延伸阅读　[Mamba](#n-mamba)

<a id="n-react"></a>

### 2022-10-06　ReAct · 让推理、行动和观察交替进行

模型先决定下一步，调用搜索或工具，再用环境返回的观察调整计划。

Yao 等在 2022 年公开预印本，后发表于 ICLR 2023。以修复程序为例，智能体先定位失败测试，再读取相关代码，修改后重跑测试。每次观察都可能改变后续行动。这个循环也可通过提示示例实现。

- **优势**　可以根据新的观察修正下一步，行动过程也留下可核查的记录。
- **局限**　调用工具增加耗时，错误返回、重复操作或停止过早都会影响结果。
- **适用场景**　需要搜索、执行和多次核验的问答或代码修复任务。

- 论文　[ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)　Shunyu Yao 等 · 2022-10-06
- 项目　[ReAct 项目页 · 交互轨迹与代码](https://react-lm.github.io/)　Yao 等
- 教程　[思维机制与 ReAct 方法](https://huggingface.co/learn/agents-course/zh-CN/unit1/thoughts)　Hugging Face 中文课程
- 论文　[ReAct · ICLR 2023 会议版](https://openreview.net/pdf?id=WE_vluYUL-X)　Shunyu Yao 等 · 2023

<details><summary>自测 · 每次收到工具返回值都在做强化学习吗？</summary>

不一定。ReAct 描述执行时如何交替推理与行动。工具返回的信息可以只更新上下文，强化学习则用奖励信号改进策略。

</details>

**前置与背景**

- [RAG](#n-rag)（对读）　RAG 提供检索证据，ReAct 还要决定何时行动及怎样利用返回结果。
- [思维链 CoT](#n-cot)（演进）　在中间推理步骤之间插入外部行动，并让观察结果影响下一步。

**后续与应用**

- [Toolformer](#n-tool)（对读）　对比提示驱动的行动循环与通过训练学习何时调用工具。
- [Reflexion](#n-reflex)（采用）　在 ReAct 轨迹上加入失败反思，把经验带到下一次尝试。
- [SWE-agent](#n-sweagent)（采用）　在代码仓库里交替推理、执行命令、读取结果，并设计专用编辑界面。
- [工作流与智能体](#n-agent)（对读）　用推理与行动交替的例子，理解模型动态选步骤的工作方式。

<a id="n-chat"></a>

### 2022-11-30　ChatGPT · 把指令跟随放进连续对话

2022 年的研究预览让用户能追问、澄清要求并反馈错误。

初版基于 GPT-3.5 系列，沿用并调整了人类反馈训练方法。多轮对话把任务澄清变成产品交互的一部分。理解它时要区分基础模型、对齐训练和聊天界面。

- **优势**　连续追问能把模糊要求逐步说清，用户可以随时纠正。
- **局限**　对话中说得自然不保证内容正确，上下文也有长度限制。
- **适用场景**　交互式答疑、草稿迭代与需求澄清。

- 发布　[Introducing ChatGPT](https://openai.com/index/chatgpt/)　OpenAI · 2022-11-30

<details><summary>自测 · 在同一对话里纠正模型，它下一次记住了，能证明权重改变了吗？</summary>

不能。仅凭对话历史仍在上下文中，就可能解释这种变化。

</details>

**前置与背景**

- [ELIZA](#n-eliza)（对读）　从模板匹配到生成式对话，比较两者如何利用前文。
- [InstructGPT](#n-instruct)（演进）　沿用人类反馈训练流程，再面向多轮对话调整示范和反馈。

**后续与应用**

- [GPT-4](#n-gpt4)（对读）　从多轮文字交互进一步考察图文输入能支持哪些任务。

延伸阅读　[GPT-3](#n-gpt3)

<a id="n-cai"></a>

### 2022-12-15　宪法式 AI · 让原则参与反馈生成

模型依据成文原则批评、修订回答，并生成用于偏好训练的反馈。

Constitutional AI 将自我修订与来自 AI 的反馈结合，减少对某些逐条人工标注的依赖。价值取向依然来自原则制定、评判模型与训练数据。

- **优势**　成文原则便于复用和讨论，可减少部分重复标注。
- **局限**　原则不完整或评判模型存在偏差时，会把问题传递到训练数据。
- **适用场景**　有清晰行为准则且能进行独立人工抽查的偏好训练。

- 论文　[Constitutional AI: Harmlessness from AI Feedback](https://arxiv.org/abs/2212.08073)　Yuntao Bai 等 · 2022-12-15

<details><summary>自测 · 把偏好判断交给另一个模型，会自动消除偏差吗？</summary>

不会。评判模型和原则本身都可能有偏差，应以独立样本和人工抽检验证。

</details>

**前置与背景**

- [人类偏好](#n-pref)（演进）　让模型依据原则产生部分偏好反馈，改变反馈的获取方式。
- [InstructGPT](#n-instruct)（对读）　比较人类偏好与依据书面原则生成的 AI 反馈。

**后续与应用**

- [智能体评测](#n-evals)（对读）　当模型参与评分时，需要独立检查原则、评分偏差和一致性。

<a id="era-5"></a>

## 2023–2024　工具使用与推理

编程任务从写对一个函数，扩展到读懂仓库、修改代码并验证结果。

<a id="n-tool"></a>

### 2023-02-09　Toolformer · 让模型学习何时调用工具

生成候选 API 调用，筛选能帮助预测后续文本的例子，再用它们训练。

论文以少量示范引导模型插入计算器、检索等调用。若工具结果能降低后续文本的预测损失，这次调用就更有可能成为训练样本。

- **优势**　能从候选调用中筛出有助于后续预测的样本，降低逐次人工示范的需求。
- **局限**　降低文本损失并不保证任务成功，工具变化也可能使示例失效。
- **适用场景**　接口稳定、返回值可直接核验的计算、翻译或检索工具。

- 论文　[Toolformer: Language Models Can Teach Themselves to Use Tools](https://arxiv.org/abs/2302.04761)　Timo Schick 等 · 2023-02-09

<details><summary>自测 · Toolformer 与 MCP 分别解决什么问题？</summary>

前者研究模型如何学会调用工具，后者规定应用和工具服务之间如何交换能力与数据。

</details>

**前置与背景**

- [ReAct](#n-react)（对读）　对比提示驱动的行动循环与通过训练学习何时调用工具。

**后续与应用**

- [MCP](#n-mcp)（对读）　一个研究如何学会发出调用，一个规定应用如何连接工具服务。

<a id="n-llama"></a>

### 2023-02-27　LLaMA · 研究者可复用的基础语言模型

LLaMA 探索了更小模型在更多公开可得数据上充分训练的效果。

论文覆盖多个参数规模，后续研究者用这些权重开展指令微调、量化和部署实验。第一代权重采用受限研究许可，获取模型并不等于拥有训练数据与所有使用权。

- **优势**　可在明确的权重许可下研究适配、压缩与本地推理。
- **局限**　可获取权重不等于能复现训练过程，许可和设备条件也会限制部署。
- **适用场景**　比较基础模型规模、微调方案和硬件占用。

- 论文　[LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971)　Hugo Touvron 等 · 2023-02-27

<details><summary>自测 · 阅读开放模型公告时应把哪些信息分开看？</summary>

分别看权重是否可得，代码与数据是否公开，以及许可证允许的用途。

</details>

**前置与背景**

- [Chinchilla](#n-chin)（采用）　沿用计算预算与数据量的分析，并把推理成本纳入模型规模选择。

**后续与应用**

- [QLoRA](#n-qlora)（采用）　在量化的 LLaMA 权重上训练低秩适配器。
- [LLaVA](#n-llava)（采用）　原始 LLaVA 通过 Vicuna 使用 LLaMA 系列语言底座。
- [Qwen3](#n-qwen)（对读）　比较开放权重模型在训练规模、适配方式和许可条件上的差异。

<a id="n-gpt4"></a>

### 2023-03-15　GPT-4 · 图文输入与文本输出进入通用评测

技术报告描述了能处理文本和图像输入的多模态模型。

论文披露了多项评测方法、局限与安全分析，训练细节则有限。比较论文时要留意可复现的部分、厂商自报的部分，以及发布时实际开放的产品能力。

- **优势**　同一输入中可以结合文字要求与图片线索。
- **局限**　小字、精细位置和复杂图表仍需核验，公开报告未给出全部训练细节。
- **适用场景**　图文理解、截图问答与图表解读实验。

- 论文　[GPT-4 Technical Report](https://arxiv.org/abs/2303.08774)　OpenAI · 2023-03-15

<details><summary>自测 · 报告里出现图像输入，等于可以原样复现模型吗？</summary>

不能。知道输入输出形式和部分成绩，仍然缺少完整数据、架构和训练配方。

</details>

**前置与背景**

- [MMLU](#n-mmlu)（评测）　GPT-4 技术报告用 MMLU 检验跨学科的知识表现。
- [ChatGPT](#n-chat)（对读）　从多轮文字交互进一步考察图文输入能支持哪些任务。

**后续与应用**

- [LLaVA](#n-llava)（采用）　原始 LLaVA 用 GPT-4 根据图像的文字信息构造视觉指令数据。
- [Gemini 3](#n-gem)（对读）　从图文问答延伸到多模态输入与开发工具协作。

延伸阅读　[CLIP](#n-clip)

<a id="n-reflex"></a>

### 2023-03-20　Reflexion · 把失败经验写进下一轮上下文

智能体把反馈归纳为文字记忆，在下一次尝试中参考。

Reflexion 把一次任务拆为行动、评估和文字反思。即便不更新模型参数，也能通过记忆调整下一轮行为。反馈不可靠时，错误经验也可能被保留。

- **优势**　可以把失败原因带到下一轮尝试，不需要立即重新训练模型。
- **局限**　错误反思会固化偏见，历史积累还会占用上下文。
- **适用场景**　允许重试、能得到明确反馈的编程和决策任务。

- 论文　[Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366)　Noah Shinn 等 · 2023-03-20

<details><summary>自测 · 如果反思记录很长，是否应该全部保留？</summary>

未必。优先保留可验证的失败原因、环境限制和有效修复，过时记录可能干扰新任务。

</details>

**前置与背景**

- [ReAct](#n-react)（采用）　在 ReAct 轨迹上加入失败反思，把经验带到下一次尝试。

**后续与应用**

- [上下文工程](#n-ctx)（对读）　把文字反思当作一类历史信息，分析哪些内容应带入下一轮。
- [长任务交接](#n-long)（对读）　从记录一次失败，到为跨会话任务保存进度和复现条件。

<a id="n-llava"></a>

### 2023-04-17　LLaVA · 用视觉指令微调连接图像与对话

把视觉编码器的特征接入语言模型，再训练图文指令跟随。

Visual Instruction Tuning 利用图像相关的描述与信息生成指令数据。相比只求图文匹配分数，模型还要根据视觉输入和问题生成自然语言回答。

- **优势**　复用现有视觉和语言模型，让回答能够针对图片内容展开。
- **局限**　视觉编码可能漏掉细节，合成指令数据也会带入生成模型的偏差。
- **适用场景**　图像描述、视觉问答和多模态指令微调。

- 论文　[Visual Instruction Tuning](https://arxiv.org/abs/2304.08485)　Haotian Liu 等 · 2023-04-17

<details><summary>自测 · 怎样检验模型真的用到了图片？</summary>

保持问题不变，替换包含不同关键细节的图片，观察答案是否随视觉证据变化。

</details>

**前置与背景**

- [CLIP](#n-clip)（采用）　把 CLIP 视觉编码器的图像特征接到语言模型。
- [LLaMA](#n-llama)（采用）　原始 LLaVA 通过 Vicuna 使用 LLaMA 系列语言底座。
- [GPT-4](#n-gpt4)（采用）　原始 LLaVA 用 GPT-4 根据图像的文字信息构造视觉指令数据。

**后续与应用**

- [RT-2](#n-rt)（对读）　比较视觉指令问答与把输出换成可执行机器人动作的任务。
- [Qwen3.5](#n-q35)（对读）　比较连接既有视觉和语言模块与更早开展多模态联合训练。

<a id="n-qlora"></a>

### 2023-05-23　QLoRA · 冻结量化底座，训练小型适配器

用低比特保存基础模型权重，让反向传播更新 LoRA 参数。

QLoRA 结合 4 位 NormalFloat、双重量化和分页优化器等方法降低微调显存需求。权重存储精度、运算精度和可训练参数量是不同概念。

- **优势**　进一步降低冻结底座的存储开销，扩展有限显存可微调的模型规模。
- **局限**　量化误差、解量化成本与激活显存仍要实测。
- **适用场景**　单卡或小规模设备上的参数高效适配。

- 论文　[QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314)　Tim Dettmers 等 · 2023-05-23

<details><summary>自测 · 基础权重是 4 位，是否所有梯度也只有 4 位？</summary>

不一定。量化权重可在计算时解量化，适配器和梯度可以使用更高精度。

</details>

**前置与背景**

- [LoRA](#n-lora)（演进）　保留低秩适配器，把冻结的底座进一步量化以节省显存。
- [LLaMA](#n-llama)（采用）　在量化的 LLaMA 权重上训练低秩适配器。

**后续与应用**

- [端侧推理](#n-tiny)（对读）　区分微调阶段降低权重占用与部署阶段压缩模型文件。

<a id="n-dpo"></a>

### 2023-05-29　DPO · 直接从回答偏好更新策略

用优选与落选回答构造训练目标，省去单独拟合奖励模型和在线 PPO 的步骤。

DPO 从带参考策略约束的偏好优化目标出发，学习相对于参考模型提高优选回答的相对概率。尽管和 RLHF 关系密切，常见 DPO 训练可以直接使用离线配对数据。

- **优势**　可直接训练离线偏好对，省去独立奖励模型和在线 PPO 循环。
- **局限**　效果依赖偏好对质量，训练数据未覆盖的新行为难直接获得反馈。
- **适用场景**　已有高质量优选与落选回答、在线采样昂贵的对齐任务。

- 论文　[Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290)　Rafael Rafailov 等 · 2023-05-29

<details><summary>自测 · 只有一个问题的一条标准答案就够做标准 DPO 吗？</summary>

通常还要有同一问题下的落选回答，才能构成偏好对。单条示范更适合监督微调。

</details>

**前置与背景**

- [人类偏好](#n-pref)（采用）　沿用成对偏好数据，直接学习更偏向优选答案的策略。
- [InstructGPT](#n-instruct)（对读）　对照显式奖励模型加 PPO 的流程，理解直接偏好优化省去了哪些步骤。

**后续与应用**

- [GRPO](#n-grpo)（对读）　比较离线偏好对与同一问题多次采样的奖励信号。

<a id="n-rt"></a>

### 2023-07-28　RT-2 · 让视觉语言模型输出机器人动作

把动作表示成词元，与图文数据一起训练视觉语言动作模型（VLA）。

将机器人轨迹和视觉语言任务放在共同的预测框架中，研究语义知识能否迁移到控制。理解物体名称和准确控制机械臂仍是不同能力。

- **优势**　把语义理解与动作预测放在统一表示中，有机会迁移图文知识。
- **局限**　动作精度和闭环控制仍受轨迹数据与具体设备约束。
- **适用场景**　在可控环境中研究语言指令到动作的迁移。

- 论文　[RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/abs/2307.15818)　Anthony Brohan 等 · 2023-07-28

<details><summary>自测 · 识别出目标物体，是否足以把它抓起来？</summary>

不够。还需要空间定位、姿态控制、动作精度和来自环境的反馈。

</details>

**前置与背景**

- [LLaVA](#n-llava)（对读）　比较视觉指令问答与把输出换成可执行机器人动作的任务。

**后续与应用**

- [Gemini Robotics](#n-robot)（演进）　沿着视觉语言动作建模路线，进一步研究真实场景中的机器人操作。

<a id="n-paged"></a>

### 2023-09-12　PagedAttention · 给生成中的键值缓存分页

把不断增长的 KV 缓存拆成块，减少为不同长度请求预留的闲置显存。

vLLM 借鉴虚拟内存的做法，用映射表管理不连续的物理块，便于并发请求复用内存。FlashAttention 更关注一次注意力运算，PagedAttention 更关注服务期间的缓存分配。

- **优势**　按需分配缓存，减少请求长度不同时的显存浪费。
- **局限**　分页管理存在额外开销，也不能消除长上下文的实际缓存需求。
- **适用场景**　多用户并发、输出长度差异明显的模型服务。

- 论文　[Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)　Woosuk Kwon 等 · 2023-09-12

<details><summary>自测 · 为什么两个长度相差很大的请求不宜都按最大长度预留？</summary>

短请求会占住大量未使用空间。按需分块能把空闲容量留给其他请求。

</details>

**前置与背景**

- [Transformer](#n-tr)（采用）　为自回归注意力生成的键值缓存设计按块分配机制。
- [FlashAttention](#n-flash)（对读）　一种优化注意力算子读写，另一种管理服务中的键值缓存。

**后续与应用**

- [端侧推理](#n-tiny)（对读）　从缓存按块分配，理解端侧运行的显存为何随上下文增长。
- [DeepSeek-V3](#n-v3)（对读）　比较按块组织 KV 缓存与压缩需要缓存的表示。

<a id="n-swe"></a>

### 2023-10-10　SWE-bench · 从写函数走向修复真实代码仓库

给出 GitHub 问题和对应版本的仓库，要求系统提交能通过测试的补丁。

原版从 12 个 Python 仓库提取 2,294 个任务，预印本公开于 2023 年，后发表于 ICLR 2024。评测既检查原先失败的测试能否通过，也检查原先通过的相关测试有没有退化。

- **优势**　用真实仓库和回归测试检查补丁，能暴露跨文件依赖问题。
- **局限**　搭建环境成本较高，题意歧义或不完整测试可能误判有效实现。
- **适用场景**　比较编程智能体在真实仓库问题上的修复与回归表现。

- 论文　[SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770)　Carlos E. Jimenez 等 · 2023-10-10
- 项目　[SWE-bench · 数据集、版本与常见问题](https://www.swebench.com/SWE-bench/faq/)　SWE-bench 团队
- 项目　[SWE-bench · 评测代码与运行说明](https://github.com/SWE-bench/SWE-bench)　SWE-bench 团队
- 论文　[SWE-bench · ICLR 2024 会议版](https://openreview.net/pdf?id=VTF8yNQM66)　Carlos E. Jimenez 等 · 2024

<details><summary>自测 · SWE-bench、SWE-agent 和 ReAct 分别是什么？</summary>

SWE-bench 提供任务与评分。SWE-agent 是操作代码仓库的系统。ReAct 是能用来组织行动与反馈的一种方法。

</details>

**前置与背景**

- [HumanEval](#n-humaneval)（对读）　从补全一个函数转向理解真实仓库并提交跨文件修复。

**后续与应用**

- [SWE-agent](#n-sweagent)（评测）　SWE-bench 提供仓库任务与测试，SWE-agent 提交补丁接受评分。
- [SWE-bench Verified](#n-ver)（演进）　人工复核原版题目，筛出 500 个任务组成 Verified 子集。
- [SWE-Bench Pro](#n-pro)（演进）　延续真实仓库修复任务，用新的题库考查更长的工程工作。
- [Senior SWE-bench](#n-senior)（对读）　从按明确需求修复问题，延伸到需求不完整时的设计与代码质量。
- [METR 时间跨度](#n-metr)（对读）　从看仓库任务能否解决，延伸到按人类耗时刻画任务难度。

延伸阅读　[ReAct](#n-react)

<a id="n-mamba"></a>

### 2023-12-01　Mamba · 用选择性状态空间模型处理序列

根据当前输入决定保留与更新哪些状态，用有限状态传递历史信息。

Mamba 采用与内容相关的状态更新和面向硬件的并行扫描。在固定模型维度下，核心序列计算随长度线性增长。与显式保留全部历史键值的注意力相比，信息存取方式不同。

- **优势**　在固定模型维度下可用有限状态顺序处理长输入，核心计算具有线性扩展特性。
- **局限**　历史信息经过压缩，远处细节能否准确取回需要单独验证。
- **适用场景**　长序列建模、流式输入和计算效率对照。

- 论文　[Mamba: Linear-Time Sequence Modeling with Selective State Spaces](https://arxiv.org/abs/2312.00752)　Albert Gu 等 · 2023-12-01

<details><summary>自测 · 计算随长度线性增长能保证长文检索更准吗？</summary>

不能。计算代价和信息保留能力是两个问题，还要在同等预算下测试远距离检索。

</details>

**前置与背景**

- [LSTM](#n-lstm)（对读）　都沿序列更新状态，比较记忆门和选择性状态更新。
- [Transformer](#n-tr)（对读）　比较显式读取历史词元与用选择性状态保留历史信息。

**后续与应用**

- [DeepSeek-V4](#n-ds4)（对读）　比较用选择性状态和压缩注意力处理很长序列的不同取舍。

延伸阅读　[FlashAttention](#n-flash)

<a id="n-mix"></a>

### 2024-01-08　Mixtral · 每层为词元选择两个专家

Mixtral 8×7B 的稀疏层从八个前馈专家中选择两个。

不同层可以把同一词元送给不同专家。比较模型时要同时看权重存储量、每个词元激活的参数量和实际硬件吞吐。模型名称不能直接当作算力需求。

- **优势**　两个专家可共同参与一次前馈计算，保留一定路由多样性。
- **局限**　通常仍要保存全部专家，多设备间传输会影响吞吐。
- **适用场景**　比较稀疏模型在质量、内存和推理速度之间的取舍。

- 论文　[Mixtral of Experts](https://arxiv.org/abs/2401.04088)　Albert Q. Jiang 等 · 2024-01-08

<details><summary>自测 · 8×7B 代表八个完整模型各自写一份答案再投票吗？</summary>

不是。路由发生在模型内部的专家层，注意力等组件由它们共享。

</details>

**前置与背景**

- [稀疏 MoE](#n-moe)（采用）　每层按词元选择八个前馈专家中的两个。
- [Switch](#n-switch)（对读）　比较单专家路由和每个词元选择两个专家的取舍。

**后续与应用**

- [DeepSeek-V3](#n-v3)（对读）　比较混合专家的路由粒度、负载均衡与实际激活量。

<a id="n-grpo"></a>

### 2024-02-05　GRPO · 利用同一问题的一组答案估计相对优势

DeepSeekMath 在数学推理中提出组相对策略优化。

对一个问题采样多个回答，按组内奖励水平估计每个回答的相对优势，减少对单独价值网络的依赖。奖励仍由外部规则或模型提供，组内比较本身无法定义正确性。

- **优势**　利用组内相对回报估计优势，减少对单独价值网络的依赖。
- **局限**　同题要采样多份回答，奖励相同的组难以提供区分信号。
- **适用场景**　有自动验算或可比较评分的数学、代码推理训练。

- 论文　[DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://arxiv.org/abs/2402.03300)　Zhihong Shao 等 · 2024-02-05

<details><summary>自测 · 如果一组回答的奖励完全相同，会有什么问题？</summary>

相对优势没有区分度，这一组很难给出“哪个回答应该更受鼓励”的学习信号。

</details>

**前置与背景**

- [PPO](#n-ppo)（演进）　保留裁剪式策略优化，用同题多份回答估计优势，减少价值网络开销。
- [DPO](#n-dpo)（对读）　比较离线偏好对与同一问题多次采样的奖励信号。

**后续与应用**

- [DeepSeek-R1](#n-r1)（采用）　为同一问题生成多份回答，通过组内奖励比较更新推理策略。
- [DeepSeek-V3](#n-v3)（采用）　V3 在强化学习阶段使用 GRPO，用组内得分估计优势。
- [RLVR](#n-rlvr)（对读）　区分优化算法和奖励来源，组内比较可以使用可自动核验的分数。

<a id="n-sora"></a>

### 2024-02-15　Sora · 用时空块统一图片与视频生成

扩散 Transformer 在压缩的视频表示上学习去噪。

Sora 技术文章介绍了如何把视频切成跨时间与空间的小块。统一表示让不同尺寸和时长的输入可以共享模型。生成画面连贯不等于已经掌握物理规律。

- **优势**　统一的时空块表示能容纳多种尺寸和时长的视频。
- **局限**　时空一致性仍可能失效，视觉逼真不能证明物理推演可靠。
- **适用场景**　短片原型、镜头构思和视频一致性研究。

- 报告　[Video Generation Models as World Simulators](https://openai.com/index/video-generation-models-as-world-simulators/)　OpenAI · 2024-02-15

<details><summary>自测 · 怎样测试视频里的物体是否保持一致？</summary>

让物体短暂进入遮挡，再检查它重新出现的位置、数量、颜色和形状。

</details>

**前置与背景**

- [ViT](#n-vit)（对读）　从空间图像块延伸到同时带时间维度的视频块。
- [潜空间扩散](#n-ldm)（演进）　在压缩的时空表示上做扩散，把图像生成扩展到视频。

**后续与应用**

- [全双工视频](#n-live)（对读）　比较生成一段连续视频和实时感知变化中的视频流。

<a id="n-os"></a>

### 2024-04-11　OSWorld · 在桌面环境里评测多模态智能体

模型读取屏幕、执行动作，评测器检查软件与文件的最终状态。

相同目标可能有多条操作路径。通过执行后的状态判定是否成功，能减少对固定点击序列的依赖。系统版本、分辨率和步数预算也会影响成绩。

- **优势**　检查最终环境状态，可接受多条不同但有效的操作路径。
- **局限**　软件版本、分辨率和环境重置会影响可复现性。
- **适用场景**　桌面软件任务、跨应用操作和状态验证。

- 论文　[OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments](https://arxiv.org/abs/2404.07972)　Tianbao Xie 等 · 2024-04-11

<details><summary>自测 · 生成一句“已经保存”能证明成功吗？</summary>

需要查看目标位置的文件及其内容。自然语言声明本身不能证明环境状态已经改变。

</details>

**后续与应用**

- [Terminal-Bench 2.0](#n-terminal)（对读）　桌面和终端任务都能通过操作后的环境状态进行验收。
- [智能体评测](#n-evals)（对读）　把桌面任务的最终文件与软件状态当作客观判分范例。
- [全双工视频](#n-live)（对读）　比较从离散屏幕状态完成任务与边说话边感知动态屏幕。

延伸阅读　[ReAct](#n-react) · [SWE-bench](#n-swe)

<a id="n-sweagent"></a>

### 2024-05-06　SWE-agent · 为编程智能体设计操作界面

让模型搜索仓库、阅读上下文、编辑代码并查看执行反馈。

论文把智能体与计算机之间的接口称为 ACI。文件显示范围、搜索结果长度和编辑后的检查都会影响下一步决策。模型相同，工具设计不同，任务表现也可能变化。

- **优势**　搜索、局部阅读和编辑反馈能让模型围绕真实仓库反复验证改动。
- **局限**　表现依赖模型、接口、环境和预算，单次测试通过仍需审查。
- **适用场景**　能在隔离环境复现、修改和运行测试的仓库修复。

- 论文　[SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793)　John Yang 等 · 2024-05-06
- 项目　[Agent-Computer Interface · 工具界面设计](https://github.com/SWE-agent/SWE-agent/blob/main/docs/background/aci.md)　SWE-agent 团队

<details><summary>自测 · 要证明新编辑工具有用，怎样做对照？</summary>

固定模型、题集、运行环境和预算，只替换编辑工具，比较解题率、失败类型和耗时。

</details>

**前置与背景**

- [ReAct](#n-react)（采用）　在代码仓库里交替推理、执行命令、读取结果，并设计专用编辑界面。
- [SWE-bench](#n-swe)（评测）　SWE-bench 提供仓库任务与测试，SWE-agent 提交补丁接受评分。

**后续与应用**

- [Codex 智能体](#n-codex)（对读）　比较开源研究系统的工具界面和云端编程智能体的隔离执行流程。
- [Harness 工程](#n-harness)（对读）　把读写代码的工具设计扩展到仓库文档、自动检查与审查流程。
- [MCP](#n-mcp)（对读）　比较为单个智能体设计操作接口和为不同应用统一工具连接协议。

<a id="n-proof"></a>

### 2024-07-25　AlphaProof · 用可自动检查的证明训练数学推理

形式化证明系统提供明确反馈，强化学习据此改进证明搜索。

Google DeepMind 报告 AlphaProof 与 AlphaGeometry 2 合计解决了当年国际数学奥赛六题中的四题。理解成绩时要区分两套系统的分工、题目形式化过程和可用时间。

- **优势**　形式检查器能给候选证明提供明确的有效性信号。
- **局限**　把题意翻译到形式系统有成本，已验证的证明只对应给定形式命题。
- **适用场景**　研究形式数学、自动验证与搜索的配合。

- 博客　[AI Achieves Silver-Medal Standard Solving International Mathematical Olympiad Problems](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/)　Google DeepMind · 2024-07-25
- 论文　[Olympiad-Level Formal Mathematical Reasoning with Reinforcement Learning](https://www.nature.com/articles/s41586-025-09833-y)　Thomas Hubert 等 · 2025

<details><summary>自测 · 形式化检查通过，是否证明自然语言题目被准确翻译？</summary>

它保证的是形式系统里的证明有效。题意和形式化陈述是否一致仍需单独核对。

</details>

**前置与背景**

- [AlphaZero](#n-zero)（对读）　比较棋局胜负和形式证明检查器怎样提供明确反馈。

**后续与应用**

- [RLVR](#n-rlvr)（对读）　形式证明检查器是可验证反馈的例子，还应区分验证与策略更新。

延伸阅读　[GRPO](#n-grpo)

<a id="n-ttc"></a>

### 2024-08-06　推理时计算 · 让模型在回答时投入更多计算

研究怎样按题目难度分配多次采样、修订和候选验证的预算。

训练计算用于改变模型，推理时计算用于改进当前答案。对同一任务，可以增加独立候选，也可以把预算用于顺序修订。验证器质量决定了能否挑出更好的答案。

- **优势**　可按问题难度动态分配额外计算，避免每道题都采用同一预算。
- **局限**　多次采样增加延迟，验证器不准时难以选出真正更好的答案。
- **适用场景**　答案可验算、对困难样本允许更多计算的推理任务。

- 论文　[Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://arxiv.org/abs/2408.03314)　Charlie Snell 等 · 2024-08-06

<details><summary>自测 · 多生成 20 份答案一定更好吗？</summary>

如果错误高度相似，或验证器偏爱错误答案，更多采样也可能无益。应比较等成本下的最终正确率。

</details>

**前置与背景**

- [AlphaGo](#n-go)（对读）　落子前多搜索与回答前多验证，都把额外计算用在决策阶段。
- [规模定律](#n-scale)（对读）　比较增加训练算力与为当前问题分配更多推理算力。
- [思维链 CoT](#n-cot)（对读）　从写出一条推导，扩展到给候选生成、验证和修订分配预算。
- [Chinchilla](#n-chin)（对读）　分别考虑训练阶段多读数据和回答阶段多做推理的代价。

**后续与应用**

- [OpenAI o1](#n-o1)（对读）　用测试时算力分配的视角解读推理模型的性能曲线。
- [Qwen3](#n-qwen)（对读）　思考与非思考模式提供了比较不同推理预算的具体例子。
- [RLVR](#n-rlvr)（对读）　增加采样次数会改变覆盖率，比较训练方法时需要对齐推理预算。

<a id="n-ver"></a>

### 2024-08-13　SWE-bench Verified · 人工复核一批更清晰的修复任务

研究者从原版中筛选 500 题，缓解需求含糊或测试不合理的问题。

题目由人工检查后形成子集。Verified 沿用仓库补丁任务，适合与原版对读。随着模型能力和训练数据变化，题目质量和训练重叠需要重新审查。

- **优势**　人工复核减少部分歧义，便于检查基准分数的可信度。
- **局限**　题库规模缩小，仍可能存在误判与训练重叠，和原版得分不宜直接比较。
- **适用场景**　复测仓库修复系统和分析测试设计质量。

- 发布　[Introducing SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/)　OpenAI、SWE-bench 团队 · 2024-08-13
- 项目　[SWE-bench · 数据集、版本与常见问题](https://www.swebench.com/SWE-bench/faq/)　SWE-bench 团队

<details><summary>自测 · 原版 60% 和 Verified 70% 能说明系统进步了 10 个百分点吗？</summary>

不能。两者任务集合不同，必须用相同版本、工具与预算重新比较。

</details>

**前置与背景**

- [SWE-bench](#n-swe)（演进）　人工复核原版题目，筛出 500 个任务组成 Verified 子集。

**后续与应用**

- [Codex 智能体](#n-codex)（评测）　Codex 发布材料报告了 Verified 成绩，并说明了被排除的运行样本。
- [Verified 复查](#n-audit)（评测）　后续复查针对 Verified 的测试误判和训练数据重叠风险。
- [SWE-Bench Pro](#n-pro)（对读）　Verified 是原版子集，Pro 使用另建的长时程任务集合。

<a id="n-o1"></a>

### 2024-09-12　OpenAI o1 · 强化学习与推理预算相遇

OpenAI 报告了推理模型随训练投入和回答时计算投入变化的表现。

强化学习在训练时影响策略，额外推理时间让同一模型有机会检查和修正答案。发布文章提供的是厂商实验，未公开完整训练配方。

- **优势**　可对复杂任务投入更多作答时计算，并比较不同预算下的表现。
- **局限**　耗时和成本随推理预算变化，公开材料没有完整的训练配方。
- **适用场景**　对答案质量要求高、允许额外等待与独立验证的任务。

- 博客　[Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)　OpenAI · 2024-09-12
- 报告　[OpenAI o1 System Card](https://arxiv.org/abs/2412.16720)　OpenAI · 2024-12-21

<details><summary>自测 · 比较普通模式和高推理模式时，除了分数还要记录什么？</summary>

记录延迟、词元消耗、调用成本和是否使用工具，才能区分模型能力与额外预算的作用。

</details>

**前置与背景**

- [推理时计算](#n-ttc)（对读）　用测试时算力分配的视角解读推理模型的性能曲线。

**后续与应用**

- [DeepSeek-R1](#n-r1)（对读）　比较推理时计算的厂商报告与公开多阶段训练方案提供的证据。
- [Qwen3](#n-qwen)（对读）　从深入推理的效果，延伸到按任务选择是否使用推理模式。

<a id="n-mcp"></a>

### 2024-11-25　MCP · 统一模型应用与外部工具的连接方式

模型上下文协议让客户端能发现和使用服务端提供的工具与资源。

应用通过协议获取工具说明、发送调用并接收结果。工具能做什么、由谁授权、何时执行以及如何验证结果，仍由宿主应用与具体服务决定。

- **优势**　相同的工具服务可以被不同宿主复用，减少重复接入工作。
- **局限**　协议本身不决定调用策略、授权范围和结果是否正确。
- **适用场景**　多应用需要接入相同数据源和工具的项目。

- 发布　[Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol)　Anthropic · 2024-11-25
- 项目　[Model Context Protocol · Architecture · 2024-11-05](https://modelcontextprotocol.io/specification/2024-11-05/architecture)　Model Context Protocol · 2024-11

<details><summary>自测 · 有了 MCP，还需要设计智能体的执行流程吗？</summary>

需要。协议提供连接方式，任务分解、重试、停止条件和结果验证仍需另外设计。

</details>

**前置与背景**

- [Toolformer](#n-tool)（对读）　一个研究如何学会发出调用，一个规定应用如何连接工具服务。
- [SWE-agent](#n-sweagent)（对读）　比较为单个智能体设计操作接口和为不同应用统一工具连接协议。

**后续与应用**

- [工作流与智能体](#n-agent)（对读）　分清工具如何接入应用，以及谁来决定下一步调用什么。
- [并行工具调用](#n-ds41)（对读）　对照工具连接协议与多个独立调用的并行调度。

延伸阅读　[ReAct](#n-react)

<a id="n-agent"></a>

### 2024-12-19　工作流与智能体 · 什么时候把下一步交给模型决定

Anthropic 的工程文章区分预设流程和模型动态选择行动的系统。

串联提示、路由和并行检查适合步骤明确的任务。需要根据中间反馈探索时，可以让模型在工具之间选择，同时设置预算和停止条件。

- **优势**　按任务是否可预先分解选择固定或动态流程，便于设计对照实验。
- **局限**　动态决策更难预测，需要设置工具边界、预算和退出条件。
- **适用场景**　区分固定审核流程与需要边调查边决定下一步的任务。

- 博客　[Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)　Anthropic · 2024-12-19

<details><summary>自测 · 发票字段完整性检查与未知缺陷定位，哪个更适合固定流程？</summary>

前者的输入和判定标准通常更清晰。后者下一步读哪个文件常取决于上一步的发现。

</details>

**前置与背景**

- [ReAct](#n-react)（对读）　用推理与行动交替的例子，理解模型动态选步骤的工作方式。
- [MCP](#n-mcp)（对读）　分清工具如何接入应用，以及谁来决定下一步调用什么。

**后续与应用**

- [上下文工程](#n-ctx)（演进）　将智能体工作流细化到每次调用要保留的指令、工具和证据。
- [多智能体协作](#n-roles)（采用）　把生成与评价分给不同智能体，组成可迭代的协作流程。
- [智能体评测](#n-evals)（评测）　工作流和动态智能体都需要分别检查执行轨迹和最后结果。

延伸阅读　[长任务交接](#n-long)

<a id="n-v3"></a>

### 2024-12-27　DeepSeek-V3 · 把稀疏专家、注意力压缩与训练工程结合

技术报告讨论了 DeepSeekMoE、潜在注意力和低精度训练的协同。

多头潜在注意力（MLA）压缩推理时需缓存的部分表示，稀疏专家控制每个词元的计算，FP8 混合精度训练则针对训练效率。三者作用在不同位置。

- **优势**　专家路由、缓存压缩和低精度训练分别缓解不同阶段的资源压力。
- **局限**　实现和调度更复杂，效果取决于精度支持、负载与通信条件。
- **适用场景**　研究大模型训练和推理系统协同优化。

- 论文　[DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437)　DeepSeek-AI · 2024-12-27
- 项目　[DeepSeek-V3 · 结构、权重和推理说明](https://github.com/deepseek-ai/DeepSeek-V3)　DeepSeek

<details><summary>自测 · 缩小 KV 缓存与减少激活专家数，分别缓解什么压力？</summary>

前者影响长上下文推理的缓存占用，后者主要影响前馈网络的单词元计算。

</details>

**前置与背景**

- [稀疏 MoE](#n-moe)（采用）　以稀疏专家扩展总参数量，并控制单个词元激活的计算。
- [PagedAttention](#n-paged)（对读）　比较按块组织 KV 缓存与压缩需要缓存的表示。
- [Mixtral](#n-mix)（对读）　比较混合专家的路由粒度、负载均衡与实际激活量。
- [GRPO](#n-grpo)（采用）　V3 在强化学习阶段使用 GRPO，用组内得分估计优势。

**后续与应用**

- [DeepSeek-R1](#n-r1)（采用）　R1 系列从 DeepSeek-V3-Base 开始训练，进一步学习推理策略。
- [DeepSeek-V4](#n-ds4)（演进）　从 V3 的潜在注意力延伸到 V4 的压缩与稀疏注意力方案。

<a id="era-6"></a>

## 2025　推理与长程任务

怎样利用更多推理预算？当任务跨越多个会话时，进度交接、工具与可靠的验证同样重要。

<a id="n-tab"></a>

### 2025-01　TabPFN · 把预训练与上下文学习用于表格

在合成表格任务上提前训练，再用带标签的样本行预测新行。

这里收录 2025 年 Nature 论文中的版本。给定一张规模不大的表格，模型能把训练行当作上下文来预测其他行。和传统树模型比较时，应固定划分并排除数据泄漏。

- **优势**　能把已标注的样本行直接当作上下文，减少小表格上的重复训练。
- **局限**　输入表格规模和预训练任务分布会影响适用性，仍要用独立测试集验证。
- **适用场景**　小型表格的快速预测和与树模型的基线对比。

- 论文　[Accurate Predictions on Small Data with a Tabular Foundation Model](https://www.nature.com/articles/s41586-024-08328-6)　Noah Hollmann 等 · 2025-01

<details><summary>自测 · 能否把测试行的真实标签放进输入？</summary>

不能。测试特征可以输入，目标标签必须保留到评分时，否则会高估泛化能力。

</details>

**前置与背景**

- [随机森林](#n-rf)（对读）　把随机森林作为表格预测的传统基线，比较预训练带来的变化。
- [XGBoost](#n-xgb)（对读）　在同一数据划分上比较逐轮拟合的树与上下文预测模型。
- [基础模型](#n-fm)（采用）　把先预训练、再适配的思路用于小规模表格预测。

<a id="n-r1"></a>

### 2025-01-22　DeepSeek-R1 · 对照纯强化学习探索与多阶段训练

R1-Zero 探索基础模型直接做强化学习，R1 则加入冷启动数据和后续训练阶段。

两条路线都从已有预训练模型出发。R1-Zero 省略了强化学习前的监督微调，R1 引入示范和多阶段训练来改善可读性等问题。论文还研究了用生成样本蒸馏较小模型。

- **优势**　能对照强化学习、冷启动与蒸馏在推理训练中的不同作用。
- **局限**　推理长度、训练样本和奖励设计都会影响结果，难靠最终分数归因。
- **适用场景**　研究数学或代码推理的后训练与小模型蒸馏。

- 论文　[DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948)　DeepSeek-AI · 2025-01-22
- 项目　[DeepSeek-R1 · 模型、蒸馏与使用说明](https://github.com/deepseek-ai/DeepSeek-R1)　DeepSeek

<details><summary>自测 · R1-Zero 的“Zero”是否意味着没有任何预训练？</summary>

不是。它指向省略前置监督微调的实验设置。基础模型已经从大量语料学习。

</details>

**前置与背景**

- [GRPO](#n-grpo)（采用）　为同一问题生成多份回答，通过组内奖励比较更新推理策略。
- [OpenAI o1](#n-o1)（对读）　比较推理时计算的厂商报告与公开多阶段训练方案提供的证据。
- [DeepSeek-V3](#n-v3)（采用）　R1 系列从 DeepSeek-V3-Base 开始训练，进一步学习推理策略。

**后续与应用**

- [RLVR](#n-rlvr)（对读）　从推理强化学习案例出发，区分单次命中率和大量采样覆盖率。
- [课程强化学习](#n-curriculum)（对读）　比较冷启动示范和按当前能力选择教师指导样本的做法。

<a id="n-robot"></a>

### 2025-03-12　Gemini Robotics · 从多模态理解走向具身操作

Google DeepMind 展示了将视觉、语言与动作连接起来的机器人模型。

Gemini Robotics 面向动作输出，Robotics-ER 侧重空间与具身推理。把理解任务和控制任务分开评估，有助于找到机器人失败的环节。

- **优势**　把空间理解与控制执行分别检查，便于定位动作失败的阶段。
- **局限**　真实环境中的传感和执行误差可能放大，跨设备迁移需要验证。
- **适用场景**　研究具身感知、空间推理和机器人操作评估。

- 发布　[Introducing Gemini Robotics and Gemini Robotics-ER](https://deepmind.google/blog/gemini-robotics-brings-ai-into-the-physical-world/)　Google DeepMind · 2025-03-12
- 论文　[Gemini Robotics: Bringing AI into the Physical World](https://arxiv.org/abs/2503.20020)　Gemini Robotics Team · 2025-03-25

<details><summary>自测 · 抓错物体和抓到物体后掉落，可能对应哪些不同问题？</summary>

前者可能是指令理解或定位出错，后者更可能涉及接触、执行或控制。还需要观察实际轨迹定位。

</details>

**前置与背景**

- [RT-2](#n-rt)（演进）　沿着视觉语言动作建模路线，进一步研究真实场景中的机器人操作。

延伸阅读　[OSWorld](#n-os)

<a id="n-metr"></a>

### 2025-03-18　METR 时间跨度 · 用人类完成任务的耗时刻画难度

估计模型能以某一成功率完成多长的任务，长度按人类用时定义。

论文的 50% 时间跨度指专业人员通常需要多久完成一类任务，而模型对该难度任务的估计成功率为一半。它依赖样本领域、智能体配置和成功判定。

- **优势**　把任务难度换成人类完成时间衡量，便于比较长短任务的成功概率。
- **局限**　依赖人类计时、领域与任务抽样，不能当作模型连续运行时长。
- **适用场景**　评估长任务可靠性和规划人工交接点。

- 论文　[Measuring AI Ability to Complete Long Software Tasks](https://arxiv.org/abs/2503.14499)　Thomas Kwa 等 · 2025-03-18
- 博客　[Measuring AI Ability to Complete Long Software Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/)　METR · 2025-03-19

<details><summary>自测 · “两小时时间跨度”能理解成智能体稳定连续工作两小时吗？</summary>

不能。这是人类完成相应任务的典型耗时，既不等于模型运行时长，也不保证某个具体任务会成功。

</details>

**前置与背景**

- [莱特希尔报告](#n-light)（对读）　从小型演示的局限，转向用不同难度任务测量系统能力。
- [SWE-bench](#n-swe)（对读）　从看仓库任务能否解决，延伸到按人类耗时刻画任务难度。

**后续与应用**

- [SWE-Bench Pro](#n-pro)（对读）　用人类所需时间理解长程任务的难度，区分题目长度与模型耗时。
- [长任务交接](#n-long)（对读）　从长任务的成功率变化，思考为何需要进度记录和状态交接。

<a id="n-rlvr"></a>

### 2025-04-18　RLVR · 可验证奖励提高了哪种能力

一项实验比较强化学习前后，单次命中率与多次采样覆盖率的变化。

数学答案或程序测试可提供可验证奖励。Yue 等在所测模型上发现，小样本预算下成功率上升，大量采样时基础模型却可能覆盖更多题目。这是特定训练设置下的观察。

- **优势**　把一次命中率与大量采样覆盖率分开，能区分不同类型的性能提升。
- **局限**　大样本预算昂贵，有限采样也无法给出模型能力的绝对边界。
- **适用场景**　检查可验证奖励训练是否扩大可解问题范围。

- 论文　[Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?](https://arxiv.org/abs/2504.13837)　Yang Yue 等 · 2025-04-18

<details><summary>自测 · 为什么只报 pass@1 看不出解题范围是否扩大？</summary>

模型可能只是更常采到原本就会的解法。还需比较多种采样预算，并检查解法和题目的覆盖情况。

</details>

**前置与背景**

- [HumanEval](#n-humaneval)（对读）　单元测试既能评估答案，也可在训练中提供可验证奖励。
- [GRPO](#n-grpo)（对读）　区分优化算法和奖励来源，组内比较可以使用可自动核验的分数。
- [AlphaProof](#n-proof)（对读）　形式证明检查器是可验证反馈的例子，还应区分验证与策略更新。
- [推理时计算](#n-ttc)（对读）　增加采样次数会改变覆盖率，比较训练方法时需要对齐推理预算。
- [DeepSeek-R1](#n-r1)（对读）　从推理强化学习案例出发，区分单次命中率和大量采样覆盖率。

**后续与应用**

- [课程强化学习](#n-curriculum)（演进）　用多次采样定位能力边界，再引入教师指导与针对性强化学习。

<a id="n-qwen"></a>

### 2025-04-29　Qwen3 · 在同一模型里切换推理模式

团队提供思考与非思考模式，让使用者按任务分配推理预算。

简单提取任务可能更重视延迟，复杂题目可能受益于额外推理。比较两种模式时应固定题目、模板和工具权限，并报告成本。

- **优势**　同一底座可按任务切换推理模式，便于控制简单任务的延迟。
- **局限**　模式间表现要在相同预算下比较，额外推理并非每次都提高正确率。
- **适用场景**　混合简单提取与复杂推理请求的服务。

- 博客　[Qwen3: Think Deeper, Act Faster](https://qwenlm.github.io/blog/qwen3/)　Qwen Team · 2025-04-29
- 报告　[Qwen3 Technical Report](https://arxiv.org/abs/2505.09388)　An Yang 等 · 2025-05-14

<details><summary>自测 · 为什么要分别比较固定时间和固定词元预算？</summary>

相同词元数不保证相同耗时，生成速度与并发也会影响用户体验。

</details>

**前置与背景**

- [LLaMA](#n-llama)（对读）　比较开放权重模型在训练规模、适配方式和许可条件上的差异。
- [推理时计算](#n-ttc)（对读）　思考与非思考模式提供了比较不同推理预算的具体例子。
- [OpenAI o1](#n-o1)（对读）　从深入推理的效果，延伸到按任务选择是否使用推理模式。

**后续与应用**

- [Qwen3.5](#n-q35)（演进）　从 Qwen3 的推理模式延伸到 Qwen3.5 的图文和视频联合建模。
- [GPT-5](#n-five)（对读）　比较用户切换推理模式与系统在请求层面自动选择处理路径。

<a id="n-alphae"></a>

### 2025-05-14　AlphaEvolve · 用程序评估器引导算法搜索

语言模型提出候选程序，自动评估器筛选表现更好的变体。

Google DeepMind 描述了结合大模型、进化搜索与程序验证的系统。适用条件是能把目标写成可靠的可计算指标，同时检查候选的正确性。

- **优势**　能用自动评分淘汰无效候选，持续搜索更好的程序变体。
- **局限**　需要可靠且足够便宜的评估器，目标写错会引导错误优化。
- **适用场景**　正确性与耗时都能自动检查的算法设计。

- 博客　[AlphaEvolve: A Gemini-Powered Coding Agent for Designing Advanced Algorithms](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/)　Google DeepMind · 2025-05-14
- 报告　[AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery](https://arxiv.org/abs/2506.13131)　Alexander Novikov 等 · 2025-06-16

<details><summary>自测 · 只把“运行得快”写进目标会有什么问题？</summary>

返回空结果也可能很快。应先验证结果符合要求，再比较运行时间等性能指标。

</details>

**前置与背景**

- [AlphaZero](#n-zero)（对读）　比较自我对弈和候选程序搜索如何利用自动评分改进选择。

**后续与应用**

- [智能体评测](#n-evals)（对读）　把自动检查候选程序的经验用于理解智能体评分器的局限。

延伸阅读　[ReAct](#n-react)

<a id="n-codex"></a>

### 2025-05-16　Codex 智能体 · 从生成函数扩展到在隔离环境中执行任务

2025 年的 Codex 研究预览允许并行处理仓库中的修改、问答和测试。

2021 年论文中的 Codex 主要指代码模型，2025 年的同名系统还包括工作环境、工具与审查流程。每个任务可以在独立环境里读取仓库并交付可审查的修改。

- **优势**　隔离环境使多个开发任务可以分开执行并留下可审查的结果。
- **局限**　环境依赖或测试缺失会妨碍验证，多项修改合并后还需重新测试。
- **适用场景**　并行处理独立仓库任务和审查候选补丁。

- 发布　[Introducing Codex](https://openai.com/index/introducing-codex/)　OpenAI · 2025-05-16
- 报告　[Addendum to o3 and o4-mini System Card: Codex](https://openai.com/index/o3-o4-mini-codex-system-card-addendum/)　OpenAI · 2025-05-16

<details><summary>自测 · 多个任务分别通过测试，合并后还要再测吗？</summary>

要。不同补丁可能改变同一接口或依赖条件，合并状态是一个新的待验证对象。

</details>

**前置与背景**

- [HumanEval](#n-humaneval)（对读）　同名 Codex 从论文中的代码模型，延伸到能在环境里执行任务的系统。
- [SWE-agent](#n-sweagent)（对读）　比较开源研究系统的工具界面和云端编程智能体的隔离执行流程。
- [SWE-bench Verified](#n-ver)（评测）　Codex 发布材料报告了 Verified 成绩，并说明了被排除的运行样本。

**后续与应用**

- [Harness 工程](#n-harness)（采用）　在 Codex 开发实践中，把仓库约束与可执行反馈纳入工作环境。
- [多智能体协作](#n-roles)（对读）　并行执行孤立任务与让多个角色互相审查是两种协作形式。

<a id="n-five"></a>

### 2025-08-07　GPT-5 · 在系统层面分配快速回答与深度推理

初版 GPT-5 系统根据任务复杂度、工具需求和用户意图选择处理方式。

从应用角度，路由决策会同时影响质量、延迟和成本。它与 MoE 的路由粒度不同，一个决定整次请求如何处理，另一个决定神经网络层内的计算路径。

- **优势**　按请求选择处理方式，有机会降低简单问题的额外计算。
- **局限**　路由判断错误会浪费时间或低估难度，整体成绩难直接归因于单个模型。
- **适用场景**　延迟与质量要求不同的混合请求。

- 发布　[Introducing GPT-5](https://openai.com/index/introducing-gpt-5/)　OpenAI · 2025-08-07
- 报告　[GPT-5 System Card](https://openai.com/index/gpt-5-system-card/)　OpenAI · 2025-08-07

<details><summary>自测 · 为什么要记录评测时是否开启自动路由？</summary>

如果请求被交给不同组件，成绩描述的是整体系统，难以单独归因到其中某个模型。

</details>

**前置与背景**

- [稀疏 MoE](#n-moe)（对读）　前者在网络层内分配词元，后者在系统层面为请求选处理方式。
- [Qwen3](#n-qwen)（对读）　比较用户切换推理模式与系统在请求层面自动选择处理路径。

**后续与应用**

- [GPT-6 Astra](#n-six)（演进）　同一产品系列的后续发布，比较模型和系统层的能力报告。

<a id="n-pro"></a>

### 2025-09-21　SWE-Bench Pro · 用更长、更复杂的工程任务测试智能体

新基准覆盖跨文件修改，并设计公开、保留和商业仓库等不同集合。

Deng 等把任务扩展到可能需要专业工程师投入数小时甚至数天的改动。不同子集的公开程度和仓库构成有差异。它有自己的题库和评测配置。

- **优势**　长时程任务和多种题库划分能检查跨文件修改及持续工作能力。
- **局限**　复现成本较高，公开与非公开部分的可比性取决于评测设置。
- **适用场景**　比较大型工程变更和多步骤修复的可靠性。

- 论文　[SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?](https://arxiv.org/abs/2509.16941)　Xiang Deng 等 · 2025-09-21

<details><summary>自测 · Pro 和原版 Verified 可以直接排进同一列算涨跌吗？</summary>

不可以。应说明具体子集、版本、工具、允许的尝试次数和运行预算。

</details>

**前置与背景**

- [SWE-bench](#n-swe)（演进）　延续真实仓库修复任务，用新的题库考查更长的工程工作。
- [SWE-bench Verified](#n-ver)（对读）　Verified 是原版子集，Pro 使用另建的长时程任务集合。
- [METR 时间跨度](#n-metr)（对读）　用人类所需时间理解长程任务的难度，区分题目长度与模型耗时。

**后续与应用**

- [Pro V2](#n-v2)（演进）　修订 Pro 的公开任务，并在干净环境中重新验证补丁。
- [Senior SWE-bench](#n-senior)（对读）　比较 Pro 的任务说明与 Senior 的开放需求，检查评分目标怎样变化。

延伸阅读　[Verified 复查](#n-audit)

<a id="n-ctx"></a>

### 2025-09-29　上下文工程 · 决定模型每一步能看到哪些信息

系统指令、工具定义、检索片段和执行历史共同竞争有限的上下文。

Anthropic 的工程文章讨论按需检索、压缩历史与分派子任务。关键在于保留目标、约束、证据和未决问题，让模型下一次调用获得有用信息。

- **优势**　按需提供关键信息，可以减少重复日志对模型注意力的干扰。
- **局限**　压缩可能遗漏原始约束，检索和分派也有额外代价。
- **适用场景**　历史很长、需要持续查询文件与日志的智能体。

- 博客　[Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)　Anthropic · 2025-09-29

<details><summary>自测 · 一万行重复日志应该怎样交给下一轮？</summary>

保存原始日志的位置，提取首个相关错误、关键上下文和复现条件，需要时再读取全文。

</details>

**前置与背景**

- [RAG](#n-rag)（采用）　把按需检索作为管理智能体有限上下文的一种手段。
- [Reflexion](#n-reflex)（对读）　把文字反思当作一类历史信息，分析哪些内容应带入下一轮。
- [工作流与智能体](#n-agent)（演进）　将智能体工作流细化到每次调用要保留的指令、工具和证据。

**后续与应用**

- [长任务交接](#n-long)（采用）　把上下文整理落到进度文件、功能清单和跨会话交接。
- [并行工具调用](#n-ds41)（对读）　并行工具返回多份结果后，仍要决定哪些证据进入下一轮上下文。

<a id="n-gem"></a>

### 2025-11-18　Gemini 3 · 把多模态理解接入开发工具

Google 的开发者文章介绍了多模态推理和工具操作在编程环境中的结合。

从界面设计图出发，系统可以先理解布局，再生成代码，并通过运行结果检查交付。要想定位质量提升来自模型还是开发工具，就需把两个环节分开评估。

- **优势**　能在同一流程里比较视觉理解、代码生成和交付验证。
- **局限**　模型和开发工具会共同影响成绩，需要固定环境进行对照。
- **适用场景**　从设计稿生成界面并检查可用性。

- 博客　[Gemini 3 for Developers](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-3-developers/)　Google · 2025-11-18
- 报告　[Gemini 3 Pro Model Card](https://deepmind.google/models/model-cards/gemini-3-pro/)　Google DeepMind · 2026-05

<details><summary>自测 · 从截图生成网页，截图相似就足够了吗？</summary>

还需验证操作是否有效、不同屏幕尺寸能否适配、内容能否被辅助技术读取。

</details>

**前置与背景**

- [GPT-4](#n-gpt4)（对读）　从图文问答延伸到多模态输入与开发工具协作。

**后续与应用**

- [Gemini Helium](#n-helium)（对读）　对照同系列不同代际模型的多模态能力和推理吞吐目标。

延伸阅读　[LLaVA](#n-llava) · [工作流与智能体](#n-agent)

<a id="n-long"></a>

### 2025-11-26　长任务交接 · 让智能体跨多轮会话继续工作

进度记录、功能清单和小步验证帮助新的上下文接手旧任务。

Anthropic 描述了初始化与后续执行分工的实验。每轮先确认环境和当前状态，只完成可检查的一小步，再把结果写回稳定的记录。

- **优势**　用可核查的外部记录让新会话接手任务，降低重复劳动。
- **局限**　记录可能过时或自报完成，需要用真实状态和测试复验。
- **适用场景**　跨多次会话的功能开发、迁移和整理工作。

- 博客　[Effective Harnesses for Long-Running Agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)　Anthropic · 2025-11-26

<details><summary>自测 · 新的会话应该优先相信“已完成”勾选，还是重新验证？</summary>

先读取记录以定位工作，再用关键测试核实。记录可能过时，代码与可复现结果才是核查依据。

</details>

**前置与背景**

- [Reflexion](#n-reflex)（对读）　从记录一次失败，到为跨会话任务保存进度和复现条件。
- [METR 时间跨度](#n-metr)（对读）　从长任务的成功率变化，思考为何需要进度记录和状态交接。
- [上下文工程](#n-ctx)（采用）　把上下文整理落到进度文件、功能清单和跨会话交接。

**后续与应用**

- [Harness 工程](#n-harness)（对读）　从跨会话交接扩展到整个仓库如何帮助智能体持续工作。
- [多智能体协作](#n-roles)（演进）　把长任务的交接过程进一步分给生成者和评估者。
- [GPT-6.3 Astra](#n-astra)（对读）　比较外部工作记录与持续任务模式，观察上下文怎样衔接。

<a id="era-7"></a>

## 2026　系统效率与评测

长上下文、并行工具和端侧部署各自解决不同的成本问题。比较能力时，还要复核题库和评分器。

<a id="n-evals"></a>

### 2026-01-09　智能体评测 · 从检查一句回答到检查整个任务

把任务、运行轨迹、最终状态与评分器分别保存，才能追查失败原因。

Anthropic 的实践文章区分确定性检查、模型判分和人工复核。随机系统还要重复运行。多次尝试中至少成功一次，与每次都成功，回答的是不同问题。

- **优势**　同时保留过程与结果，能区分规划、工具和评分环节的问题。
- **局限**　评分器需要校准，重复试验与人工核验需要额外预算。
- **适用场景**　搭建智能体验收测试和回归评估。

- 博客　[Demystifying Evals for AI Agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)　Anthropic · 2026-01-09

<details><summary>自测 · 安排三次独立尝试，每次成功率 0.8，至少一次和全部成功的概率各是多少？</summary>

至少一次为 1 − 0.2³ = 99.2%，三次全部成功为 0.8³ = 51.2%。真实运行还需检查独立性。

</details>

**前置与背景**

- [宪法式 AI](#n-cai)（对读）　当模型参与评分时，需要独立检查原则、评分偏差和一致性。
- [OSWorld](#n-os)（对读）　把桌面任务的最终文件与软件状态当作客观判分范例。
- [工作流与智能体](#n-agent)（评测）　工作流和动态智能体都需要分别检查执行轨迹和最后结果。
- [AlphaEvolve](#n-alphae)（对读）　把自动检查候选程序的经验用于理解智能体评分器的局限。

**后续与应用**

- [Terminal-Bench 2.0](#n-terminal)（对读）　用真实终端任务理解环境复位、评分器和超时配置。
- [Senior SWE-bench](#n-senior)（对读）　结合执行测试和模型判分，检查功能正确性与工程质量。

延伸阅读　[HumanEval](#n-humaneval)

<a id="n-terminal"></a>

### 2026-01-17　Terminal-Bench 2.0 · 在命令行环境里完成现实任务

论文给出 89 个经过筛选的终端任务和相应验证机制。

这里按 2026 年论文公开时间记录。任务覆盖多步工具操作与环境状态改变，范围比仓库补丁更广。读榜单时要把模型、运行框架、超时设置和题库版本一起记录。

- **优势**　用终端和真实文件状态检查任务是否完成，覆盖多步环境操作。
- **局限**　超时、镜像和工具配置不同会使成绩失去可比性。
- **适用场景**　终端任务执行、构建流程和环境操作能力的对比。

- 论文　[Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces](https://arxiv.org/abs/2601.11868)　Mike A. Merrill 等 · 2026-01-17

<details><summary>自测 · 终端里最后一条命令成功，是否说明整个任务已经完成？</summary>

不一定。要检查最终文件、程序行为或其他指定的验收条件。

</details>

**前置与背景**

- [OSWorld](#n-os)（对读）　桌面和终端任务都能通过操作后的环境状态进行验收。
- [智能体评测](#n-evals)（对读）　用真实终端任务理解环境复位、评分器和超时配置。

**后续与应用**

- [GPT-6.3 Astra](#n-astra)（对读）　了解命令行基准的任务形式，并注意发布页所用的基准版本不同。

延伸阅读　[SWE-bench](#n-swe)

<a id="n-harness"></a>

### 2026-02-11　Harness 工程 · 把规则、工具和反馈写进开发环境

OpenAI 团队总结如何让编程智能体理解仓库、运行检查和交付可审阅的修改。

Harness 指包围模型的执行环境与控制逻辑。文章讨论仓库文档、自动规则、可观察的运行状态和反馈循环。这是具体团队的实践案例，迁移效果要用自己的仓库验证。

- **优势**　把仓库规范和检查条件变成可执行反馈，减少依靠模型猜测的环节。
- **局限**　建设和维护环境要投入工程成本，错误约束也会限制有效方案。
- **适用场景**　多人维护的长期代码库和重复开发任务。

- 博客　[Harness Engineering: Leveraging Codex in an Agent-First World](https://openai.com/index/harness-engineering/)　OpenAI · 2026-02-11

<details><summary>自测 · 怎样判断改进来自模型升级还是环境优化？</summary>

固定一批任务，分别测试新旧模型与新旧环境的四种组合，记录成功率、成本与错误类型。

</details>

**前置与背景**

- [SWE-agent](#n-sweagent)（对读）　把读写代码的工具设计扩展到仓库文档、自动检查与审查流程。
- [Codex 智能体](#n-codex)（采用）　在 Codex 开发实践中，把仓库约束与可执行反馈纳入工作环境。
- [长任务交接](#n-long)（对读）　从跨会话交接扩展到整个仓库如何帮助智能体持续工作。

**后续与应用**

- [多智能体协作](#n-roles)（对读）　比较依靠环境即时反馈和让单独的评估者复核结果。

<a id="n-q35"></a>

### 2026-02-16　Qwen3.5 · 从预训练阶段结合多种模态

发布材料介绍了在多语言文本、图片和视频上联合训练的多模态模型。

首批发布的 397B-A17B 版本接受图文和视频输入并输出文本。比较多模态模型时，应区分能理解什么、能生成什么，以及不同模态如何参与训练。

- **优势**　统一模型可处理多种输入，减少分散的单模态接入步骤。
- **局限**　输入能力与输出能力需要分别验证，长视频还会增加资源消耗。
- **适用场景**　混合文本、图像和视频的阅读与问答。

- 发布　[Qwen3.5, a Natively Multimodal Model Built for High-Efficiency Inference](https://home.alibabagroup.com/en-US/document-1960233590314762240)　Alibaba · 2026-02-16

<details><summary>自测 · 接受视频作为输入是否意味着能生成视频？</summary>

不能据此推出。视频理解可以输出字幕或文字答案，视频生成还需要相应的输出建模。

</details>

**前置与背景**

- [LLaVA](#n-llava)（对读）　比较连接既有视觉和语言模块与更早开展多模态联合训练。
- [Qwen3](#n-qwen)（演进）　从 Qwen3 的推理模式延伸到 Qwen3.5 的图文和视频联合建模。

**后续与应用**

- [全双工视频](#n-live)（对读）　区分理解一段已录视频和在输出语音时继续接收画面。

<a id="n-audit"></a>

### 2026-02-23　Verified 复查 · 高分阶段重新审视题目和测试

OpenAI 报告了部分题目误拒有效修复，以及公开解答进入训练数据的风险。

2026 年的审查聚焦模型经常失败的一部分题目，属于有选择的抽样。OpenAI 据此调整前沿模型评测。文章中的问题比例不能直接外推到全部 500 题，也不能推断所有系统都受同等影响。

- **优势**　从失败样本回查测试质量和数据重叠，能识别分数中非能力因素。
- **局限**　针对性抽样无法直接估计全库问题比例。
- **适用场景**　高分阶段的基准复查和误判归因。

- 报告　[Why SWE-bench Verified No Longer Measures Frontier Coding Capabilities](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)　OpenAI · 2026-02-23
- 报告　[AI Index Report 2026 · Technical Performance](https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance)　Stanford HAI · 2026

<details><summary>自测 · 为什么被测系统经常失败的题，不适合直接估计全库坏题比例？</summary>

抽样条件偏向难题和可能有缺陷的题。若要推断总体比例，需要随机抽样或适当加权。

</details>

**前置与背景**

- [SWE-bench Verified](#n-ver)（评测）　后续复查针对 Verified 的测试误判和训练数据重叠风险。

**后续与应用**

- [Pro V2](#n-v2)（对读）　从测试误判与解答泄漏，理解新基准为何重视独立复核。

延伸阅读　[SWE-Bench Pro](#n-pro)

<a id="n-roles"></a>

### 2026-03-24　多智能体协作 · 让生成者与评估者分别迭代

Anthropic 展示了把产出和评价交给不同智能体的应用开发实验。

把“设计好不好”拆成较明确的标准，评估者才有机会给出能用于修订的反馈。分工增加成本，也可能让多个模型重复同一种偏差。

- **优势**　独立评估者能按明确标准检查生成结果，并给下一轮提供反馈。
- **局限**　增加调用开销，多个角色也可能共享同一种偏差。
- **适用场景**　复杂交付物的生成、审查与分轮修改。

- 博客　[Harness Design for Long-Running Apps](https://www.anthropic.com/research/harness-design-long-running-apps)　Anthropic · 2026-03-24

<details><summary>自测 · 如何判断多智能体比单智能体更有效？</summary>

在相同总时间或总成本下比较结果，并设置独立于系统内部评估者的验收标准。

</details>

**前置与背景**

- [GAN](#n-gan)（对读）　比较生成与评价的分工。多智能体迭代并不等同于训练 GAN。
- [工作流与智能体](#n-agent)（采用）　把生成与评价分给不同智能体，组成可迭代的协作流程。
- [Codex 智能体](#n-codex)（对读）　并行执行孤立任务与让多个角色互相审查是两种协作形式。
- [长任务交接](#n-long)（演进）　把长任务的交接过程进一步分给生成者和评估者。
- [Harness 工程](#n-harness)（对读）　比较依靠环境即时反馈和让单独的评估者复核结果。

**后续与应用**

- [并行工具调用](#n-ds41)（对读）　区分多个角色分工和单一智能体同时调用多个工具。

延伸阅读　[智能体评测](#n-evals)

<a id="n-ds4"></a>

### 2026-04-24　DeepSeek-V4 · 探索高效长上下文注意力

V4 预览发布说明把词元压缩和稀疏注意力用于更长的输入。

压缩减少参与历史表示的规模，稀疏选择减少需要直接关注的位置。上下文窗口给出容量上限，真正能否找到分散证据还取决于模型和任务。

- **优势**　通过压缩与稀疏选择降低直接参与注意力计算的历史数据量。
- **局限**　压缩可能影响远距离细节的召回，标称窗口不能代替实测。
- **适用场景**　长文检索、跨文件上下文与推理成本研究。

- 发布　[DeepSeek V4 Preview Release](https://api-docs.deepseek.com/news/news260424/)　DeepSeek · 2026-04-24
- 报告　[DeepSeek-V4 · Technical Report](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash/blob/553034d7dd9e06c2eeaee68cf85a17d6d4754cf0/DeepSeek_V4.pdf)　DeepSeek · 2026

<details><summary>自测 · 怎样检查模型是否真的会用长上下文？</summary>

把同一证据放在开头、中间和末尾，增加相似干扰项，再比较召回、正确率、时延和内存。

</details>

**前置与背景**

- [FlashAttention](#n-flash)（对读）　比较优化精确注意力访存与用压缩和稀疏选择减少计算。
- [Mamba](#n-mamba)（对读）　比较用选择性状态和压缩注意力处理很长序列的不同取舍。
- [DeepSeek-V3](#n-v3)（演进）　从 V3 的潜在注意力延伸到 V4 的压缩与稀疏注意力方案。

**后续与应用**

- [并行工具调用](#n-ds41)（演进）　同系列后续版本把优化重点扩展到工具调度和端到端耗时。

<a id="n-curriculum"></a>

### 2026-06-21　课程强化学习 · 引入教师指导后再检验推理边界

预印本先用多次采样寻找薄弱区间，再提供针对性示范并用强化学习巩固。

Cai 等在所测模型上报告 pass@1 和 pass@256 都有改善。与 2025 年的 RLVR 研究对读时，重点看额外教师信息、题目选择和采样预算。两项实验的训练条件不同。

- **优势**　优先给接近能力边界的问题提供引导，便于研究新解法的获得。
- **局限**　需要额外的教师信息和采样预算，提升不能全部归于奖励。
- **适用场景**　比较不同样本课程对推理覆盖率的影响。

- 论文　[Curriculum Reinforcement Learning Can Incentivize Reasoning Capacity in LLMs Beyond the Base Model](https://arxiv.org/abs/2606.22317)　Pengxiang Cai 等 · 2026-06-21

<details><summary>自测 · 这个结果能证明只靠原有奖励就能学到所有新解法吗？</summary>

不能。该方案新增了教师指导。还需移除示范的消融实验，才能判断各部分的贡献。

</details>

**前置与背景**

- [DeepSeek-R1](#n-r1)（对读）　比较冷启动示范和按当前能力选择教师指导样本的做法。
- [RLVR](#n-rlvr)（演进）　用多次采样定位能力边界，再引入教师指导与针对性强化学习。

<a id="n-six"></a>

### 2026-09　GPT-6 Astra · 前沿模型如何报告能力边界

发布页把复杂工具任务、科学问题和多类评测放在同一次模型更新中。

将发布文章和系统卡配对阅读。前者解释应用表现，后者补充评测设置与限制。若某项分数已接近满分，就要检查它是否还能区分更强的系统。

- **优势**　发布页与系统卡提供了对照任务表现和测试边界的材料。
- **局限**　接近满分的基准区分度有限，公开结果仍受配置限制。
- **适用场景**　设计更难的留出任务并审阅能力报告。

- 发布　[GPT-6 Astra: A New Generation of Intelligence](https://openai.com/index/gpt-6-astra/)　OpenAI · 2026-09
- 报告　[GPT-6 Astra System Card](https://deploymentsafety.openai.com/gpt-6-astra)　OpenAI · 2026-09

<details><summary>自测 · 一套测验中两个系统都拿满分，能判定它们能力相同吗？</summary>

只能说这套测验没有区分开它们。可增加不同难度的留出任务，同时比较代价与可靠性。

</details>

**前置与背景**

- [GPT-5](#n-five)（演进）　同一产品系列的后续发布，比较模型和系统层的能力报告。

**后续与应用**

- [GPT-6.3 Astra](#n-astra)（演进）　同系列版本更新将更多关注点放在多模态与持续执行。

延伸阅读　[Verified 复查](#n-audit)

<a id="n-v2"></a>

### 2026-10-16　Pro V2 · 修订题库并隔离补丁复评

SWE-Bench Pro V2 重新审查公开题目，并在干净环境里对提交补丁重新评分。

论文报告 V2 包含 642 道任务，并提供 51 题的 Hard 子集。作者用人工复核和独立重做检查需求是否足够清楚。版本和子集都会改变整体难度。

- **优势**　独立复核题意并隔离复评，减少部分环境因素对补丁评分的干扰。
- **局限**　任务组成与协议改变后，不能把不同版本的成绩直接相减。
- **适用场景**　比较仓库修复系统和检查评测版本变化。

- 论文　[SWE-Bench Pro V2: A Cleaner, Harder-to-Game Coding Benchmark](https://arxiv.org/abs/2610.24206)　Soham Dan 等 · 2026-10-16

<details><summary>自测 · 同一个系统换到 V2 分数变了，说明模型变了吗？</summary>

不一定。任务集合、题意和评分流程都可能改变。应在同一版本上复测两个系统。

</details>

**前置与背景**

- [SWE-Bench Pro](#n-pro)（演进）　修订 Pro 的公开任务，并在干净环境中重新验证补丁。
- [Verified 复查](#n-audit)（对读）　从测试误判与解答泄漏，理解新基准为何重视独立复核。

**后续与应用**

- [Senior SWE-bench](#n-senior)（对读）　比较修订固定测试与按不同方案生成验证测试的评分方法。

<a id="n-astra"></a>

### 2026-12-11　GPT-6.3 Astra · 把持续任务与多模态能力放在一起比较

OpenAI 的版本说明覆盖编程、视觉、音频和持续执行任务。

把发布页的任务成绩、单题成本和系统卡一起读。对需要多轮工具调用的任务，耗时和验证次数可能明显改变结果，不能只根据版本号推断改进幅度。

- **优势**　把视听输入、编程和持续执行放在实际任务中一起评估。
- **局限**　更长的运行时间与更多工具调用也可能带来提升，需记录总成本。
- **适用场景**　对同一复杂交付任务测试质量、时延和人工接手率。

- 发布　[Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)　OpenAI · 2026-12-11
- 报告　[GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra)　OpenAI · 2026-12-11

<details><summary>自测 · 怎样公平比较两种持续工作模式？</summary>

固定任务、数据、工具和停止条件，同时报告成功率、总成本、延迟与需要人接手的次数。

</details>

**前置与背景**

- [长任务交接](#n-long)（对读）　比较外部工作记录与持续任务模式，观察上下文怎样衔接。
- [Terminal-Bench 2.0](#n-terminal)（对读）　了解命令行基准的任务形式，并注意发布页所用的基准版本不同。
- [GPT-6 Astra](#n-six)（演进）　同系列版本更新将更多关注点放在多模态与持续执行。

**后续与应用**

- [Claude 5.6](#n-opus)（对读）　同月发布的两组模型可按相同交付物、工具与预算做横向实验。

<a id="n-ds41"></a>

### 2026-12-14　并行工具调用 · DeepSeek-V4.1 Flash 的并行执行案例

团队报告 1214 版本可通过并行调用相互独立的工具缩短任务耗时。

多个互不依赖的查找可以同时进行，后续汇总仍要等必要结果到齐。评测要把实际经过时间和全部请求消耗分开记。

- **优势**　同时执行互不依赖的调用，有机会缩短任务经过时间。
- **局限**　有依赖的步骤不能随意并发，协调与合并结果也有代价。
- **适用场景**　并行查询独立文档、日志和多份公开资料。

- 发布　[DeepSeek-V4.1-Flash-1214: More Autonomy, Less Effort](https://api-docs.deepseek.com/news/news261214/)　DeepSeek · 2026-12-14

<details><summary>自测 · 查文档、读日志、根据日志定位代码，这三步可以全部并发吗？</summary>

查文档与读日志可能独立。若代码位置取决于日志内容，定位这一步应等待日志结果。

</details>

**前置与背景**

- [MCP](#n-mcp)（对读）　对照工具连接协议与多个独立调用的并行调度。
- [上下文工程](#n-ctx)（对读）　并行工具返回多份结果后，仍要决定哪些证据进入下一轮上下文。
- [多智能体协作](#n-roles)（对读）　区分多个角色分工和单一智能体同时调用多个工具。
- [DeepSeek-V4](#n-ds4)（演进）　同系列后续版本把优化重点扩展到工具调度和端到端耗时。

<a id="n-live"></a>

### 2026-12-18　全双工视频 · GPT-Live-1.2 在说话时继续感知画面

系统卡说明模型输出语音的同时，仍能处理用户共享的实时音视频。

实时流允许回答随场景变化而调整。静态图像问答很难测出这种时序能力。这里的原生视频支持针对 GPT-Live-1.2，系统卡区分了仅支持音频的 Quip 版。

- **优势**　输出时继续感知变化，能缩短发现新画面与调整回答之间的间隔。
- **局限**　对时序、设备和传输条件敏感，需要专门测试打断与修正行为。
- **适用场景**　实时屏幕讲解和动态画面问答。

- 报告　[GPT-Live-1.2 System Card](https://deploymentsafety.openai.com/gpt-live-1-2)　OpenAI · 2026-12-18

<details><summary>自测 · 怎样设计一道能测“边说边看”的题？</summary>

在模型开始讲解后改变画面中的关键数字，观察它是否察觉变化、多久修正以及修正是否准确。

</details>

**前置与背景**

- [Sora](#n-sora)（对读）　比较生成一段连续视频和实时感知变化中的视频流。
- [OSWorld](#n-os)（对读）　比较从离散屏幕状态完成任务与边说话边感知动态屏幕。
- [Qwen3.5](#n-q35)（对读）　区分理解一段已录视频和在输出语音时继续接收画面。

<a id="n-helium"></a>

### 2026-12-18　Gemini Helium · 用模型卡理解批量推理的成本

Google DeepMind 将高吞吐任务、并行子任务与可调推理水平列为关注点。

模型卡介绍了与 Gemini Hydrogen 的关系及输入输出类型。比较并发系统时，分别记录单次请求延迟、每秒完成任务数与每个成功任务的消耗。

- **优势**　可在不同推理档位下对照输出长度、吞吐与单次请求成本。
- **局限**　单次请求变快未必提高系统吞吐，实际还受并发和限流影响。
- **适用场景**　高并发推理与并行子任务的资源评估。

- 报告　[Gemini Helium · Model Card](https://deepmind.google/models/model-cards/gemini-helium/)　Google DeepMind · 2026-12-18

<details><summary>自测 · 单次回答更快，代表整个批量系统一定更快吗？</summary>

不一定。并发调度、限流、上下文长度和失败重试都会影响总吞吐。

</details>

**前置与背景**

- [Gemini 3](#n-gem)（对读）　对照同系列不同代际模型的多模态能力和推理吞吐目标。

延伸阅读　[推理时计算](#n-ttc) · [并行工具调用](#n-ds41)

<a id="n-opus"></a>

### 2026-12-21　Claude 5.6 · 用真实交付物测试分析与设计

Anthropic 发布 Opus 5.6 与 Sonnet 5.6，展示了读图、设计和编程案例。

发布页把视觉与空间理解同前端开发、图表解读等工作结合起来。案例来自开发团队，适合拿来设计自己的复现实验，不能直接推断在所有项目上都有相同收益。

- **优势**　把读图、编程和设计放到交付物中检验，便于设计自己的复现实验。
- **局限**　厂商展示的案例有选择性，不能直接预测所有项目的表现。
- **适用场景**　按统一验收条件比较前端交付、图表理解与可视化。

- 发布　[Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)　Anthropic · 2026-12-21

<details><summary>自测 · 怎样复核一份带图的分析报告？</summary>

逐项检查数据读取、计算结果、图形编码、文字结论及其来源，避免只按排版给分。

</details>

**前置与背景**

- [GPT-6.3 Astra](#n-astra)（对读）　同月发布的两组模型可按相同交付物、工具与预算做横向实验。

延伸阅读　[Gemini 3](#n-gem) · [智能体评测](#n-evals)

<a id="n-senior"></a>

### 2026-12-21　Senior SWE-bench · 让不完整需求和代码质量进入评测

预印本从真实工程工作中抽取 100 个任务，同时考查行为正确性与代码质量。

50 题公开、50 题保留。验证智能体按候选方案适配测试，另一评判环节检查代码质量。它是独立研究基准，不能当作原版的直接续分。模型参与判分也带来一致性与偏差问题。

- **优势**　允许多种合理实现，并分开检查功能行为和工程质量。
- **局限**　模型参与评分会引入一致性与偏差问题，需要人工校准。
- **适用场景**　需求不完整、实现空间较大的工程任务评测。

- 论文　[Senior SWE-bench: Evaluating Coding Agents as Senior Software Engineers](https://arxiv.org/abs/2612.35119)　Henry R. Ehrenberg 等 · 2026-12-21

<details><summary>自测 · 两个补丁都通过测试，为什么还会分出高低？</summary>

一个可能遵守仓库抽象、覆盖边界情况，另一个只为样例硬编码。比较代码质量还需人工复核评分标准。

</details>

**前置与背景**

- [SWE-bench](#n-swe)（对读）　从按明确需求修复问题，延伸到需求不完整时的设计与代码质量。
- [SWE-Bench Pro](#n-pro)（对读）　比较 Pro 的任务说明与 Senior 的开放需求，检查评分目标怎样变化。
- [智能体评测](#n-evals)（对读）　结合执行测试和模型判分，检查功能正确性与工程质量。
- [Pro V2](#n-v2)（对读）　比较修订固定测试与按不同方案生成验证测试的评分方法。

<a id="n-epoch"></a>

### 2026-12-22　端侧模型研究 · 小模型追到同等测评分数要多久

Epoch AI 用综合指标 ECI 比较可在笔记本运行的开放权重模型与前沿模型。

该研究以特定硬件、参数量和时间窗口为前提，报告平均约 11.2 个月的分数追赶间隔。这是历史样本上的汇总，不能直接预测某个任务或下一代产品。

- **优势**　用同一综合指标比较模型在给定设备约束下达到类似成绩的时间。
- **局限**　统计区间和硬件条件会改变结论，综合分数掩盖具体任务差异。
- **适用场景**　跟踪设备受限场景中开放模型的可用性。

- 报告　[Laptop-Sized Open Models Match Frontier 11 Months Later](https://epoch.ai/data-insights/laptop-open-models-eci-gap)　Epoch AI · 2026-12-22
- 报告　[AI Index Report 2026 · Technical Performance](https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance)　Stanford HAI · 2026

<details><summary>自测 · 综合指标相近，就代表两者同样适合你的工作吗？</summary>

还需测试自己的任务、输入长度、响应速度、内存上限和失败成本。

</details>

**后续与应用**

- [端侧推理](#n-tiny)（对读）　从端侧模型的总体趋势，转到一个具体压缩模型的运行条件。

延伸阅读　[规模定律](#n-scale)

<a id="n-tiny"></a>

### 2026-12-28　端侧推理 · Neutrino-2 的压缩与显存管理

Fermion Research 报告把 264 亿参数模型压缩到 4.8 GB，并在 12 月 28 日更新低显存执行方式。

这里按 0.3.45 版发布记录计时。模型文件大小只描述磁盘占用，推理还需计算缓冲区和随上下文增长的缓存。性能数字来自开发团队，设备、软件版本与输入长度都会影响复现。

- **优势**　区分模型文件与运行时占用，便于针对设备条件优化部署。
- **局限**　实际速度、峰值内存和质量需要按硬件与上下文长度复测。
- **适用场景**　本地设备、低显存推理和离线部署评估。

- 发布　[Release Notes · 0.3.45 · 12 GB NVIDIA Cards](https://www.fermionresearch.com/changelog/)　Fermion Research · 2026-12-28
- 报告　[Neutrino-2: Frontier 26B Reasoning in 4.8 GB](https://www.fermionresearch.com/research/neutrino-2/)　Fermion Research · 2026-12

<details><summary>自测 · 4.8 GB 的模型文件能否保证在 5 GB 内存里运行？</summary>

不能。还应测运行时峰值内存、长上下文缓存、并发请求和速度，文件体积只是其中一部分。

</details>

**前置与背景**

- [QLoRA](#n-qlora)（对读）　区分微调阶段降低权重占用与部署阶段压缩模型文件。
- [PagedAttention](#n-paged)（对读）　从缓存按块分配，理解端侧运行的显存为何随上下文增长。
- [端侧模型研究](#n-epoch)（对读）　从端侧模型的总体趋势，转到一个具体压缩模型的运行条件。
