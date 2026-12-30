export const projectName = 'AI Compass'

// key, title, icon, light and dark colors, labels to prioritize in the map
export const themes = [
  ['m','机器学习','tree','#3573d4','#7baeff','tree svm xgb chin dart tab rf sam scale epoch knn ttc em'],
  ['n','神经网络','nodes','#078978','#40cbad','tr bp per mp lstm res lora mamba ds4 moe hop flash tiny gcn'],
  ['r','强化学习','target','#de7522','#ffac65','q go ppo r1 bell dqn grpo instruct td o1 zero curriculum rein dpo'],
  ['l','语言模型','chat','#8053c8','#b89af4','eliza word bert gpt3 chat llama astra five gpt bengio qwen v3 rag six'],
  ['g','视觉与生成','picture','#c25085','#f18ab6','lenet alex gan ddpm clip sora vit llava live gem robot rt ldm'],
  ['a','智能体','bot','#0d91ab','#51cddd','react sweagent mcp den blue watson codex harness tool roles long ds41'],
  ['b','能力评测','bars','#a08126','#e0bd5d','swe turing humaneval img mmlu senior pro metr terminal light os ver audit']
].map(([key,name,icon,color,dark,labels])=>({key,name,icon,color,dark,labels:labels.split(' ')}))
export const chapters = [
  [1943,1979,'从逻辑到学习','机器能否表现出智能？研究者一边把知识写成规则，一边尝试让机器从经验中调整判断。'],
  [1980,2005,'统计学习与神经网络','分类器如何从样本中找到边界？从决策树、支持向量机和神经网络入手，再看有延迟回报的决策问题。'],
  [2006,2016,'深度学习的突破','更大的数据集、并行算力和更易训练的网络共同推进了图像识别、翻译与博弈。'],
  [2017,2020,'Transformer 与预训练','注意力改变了序列处理的方法。预训练、检索与上下文示范逐渐成为可组合的能力。'],
  [2021,2022,'生成模型与指令对齐','模型开始关联图像与语言、跟随意图，再利用环境返回的信息决定下一步。'],
  [2023,2024,'工具使用与推理','编程任务从写对一个函数，扩展到读懂仓库、修改代码并验证结果。'],
  [2025,2025,'推理与长程任务','怎样利用更多推理预算？当任务跨越多个会话时，进度交接、工具与可靠的验证同样重要。'],
  [2026,2026,'系统效率与评测','长上下文、并行工具和端侧部署各自解决不同的成本问题。比较能力时，还要复核题库和评分器。']
].map(([from,to,name,summary])=>({from,to,name,summary,period:from===to?String(from):from+'–'+to}))
export const routes = [
 ['n','第一次学 AI','从一个可学习的神经元走到能修改代码的智能体。学完后，试着把训练方法、使用方式和评测工具区分开。','per bp alex q go tr gpt3 instruct react swe sweagent senior','给“修复一个缺陷”画一张图，标出模型、仓库、工具、观察和测试。再指出哪些步骤会更新模型权重。'],
 ['m','机器学习基础','围绕同一份带标签的数据，比较相似度、分类边界和树模型的假设。','sam per knn tree svm rf xgb tab','准备一小份表格，先拆出测试集，再分别训练最近邻与决策树。只改变特征量纲，观察两个模型的预测。'],
 ['n','神经网络与大模型','从梯度如何流动，读到注意力如何组织上下文，再比较预训练、检索和参数微调。','mp per bp adam lstm seq att tr bert gpt gpt3 rag lora flash','画出同一句话在 BERT 和 GPT 中每个词能看到的位置，再解释 RAG 与 LoRA 需要改变的组件。'],
 ['r','强化学习与推理','先搞懂状态、动作和回报，再看价值学习、策略梯度、偏好反馈与可验证奖励。','bell td q rein dqn go ppo pref instruct dpo grpo r1 rlvr curriculum','写出一次 Q-learning 更新。然后列一张对比表，分别记录 PPO、DPO 和 GRPO 的训练数据、优化目标与反馈来源。'],
 ['a','从 ReAct 到编程智能体','沿一次任务的执行顺序，区分提示、检索、工具接口、工作记忆和自动验收。','cot rag react tool reflex sweagent mcp agent ctx long harness roles','选一个自己熟悉的问题，写出“获取证据、采取行动、检查结果”的三轮记录，并说明何时停止或交给人。'],
 ['b','读懂 SWE-bench','追踪代码评测的变化，比较单函数、仓库修复、长任务、测试质量和开放式工程需求。','humaneval swe sweagent ver metr pro evals terminal audit v2 senior','设计两个功能等价、写法不同的补丁，检查测试能否接受两者。为一次公平对比写清题集、模型、工具、尝试次数和时限。'],
 ['g','生成模型与多模态','从图像的局部特征到图文对齐，再比较生成、视频理解和动作控制。','lenet img alex res vae gan ddpm vit clip ldm llava sora rt robot live','给同一张照片设计分类、检索、描述和编辑任务。比较每项任务的输入、输出和合适的验证方法。'],
 ['l','近期研究选读','对读 2025–2026 年的论文、工程博客和系统卡，区分训练变化、运行环境与评测口径。','r1 rlvr codex ctx harness ds4 curriculum v2 astra live senior epoch tiny','选择两篇新闻稿，回到论文或系统卡。记录一个可核对的实验结果、对照条件和一项尚未验证的推论。']
].map(([topic,name,goal,ids,exercise])=>({topic,name,goal,ids:ids.split(' '),exercise}))
export const aliases = {
  mp:'神经元 McCulloch Pitts M-P 神经网络', bp:'BP backpropagation 反向传播 反传 深度学习 梯度下降', per:'perceptron 神经网络', dart:'人工智能 Artificial Intelligence 达特茅斯 Dartmouth AI起源', den:'专家系统 符号主义', q:'Q learning Q表 值函数', td:'temporal difference TD', tr:'transformers 多头注意力 self attention 自注意力 QKV 大模型', word:'词嵌入 embedding NLP 自然语言处理', alex:'CNN 卷积神经网络', lenet:'卷积神经网络 CNN', att:'Attention 注意力机制', gpt:'GPT1 GPT-1 预训练', go:'阿尔法狗 围棋', pref:'RLHF 奖励模型 人类反馈 对齐', instruct:'对齐 人类反馈 指令微调 RLHF', react:'reason act 行动 tools agents agentic 智能体 工具调用', tool:'function calling 函数调用', ldm:'Stable Diffusion SD', rag:'向量数据库 retrieval augmented generation 检索增强生成 知识库', swe:'swebench SWE Bench 软件工程 基准 coding agents GitHub 评估 测评', senior:'SWE-bench 代码评测', audit:'SWE-bench Verified 数据污染', v2:'SWE-Bench Pro V2', dpo:'对齐 直接偏好优化 RLHF', grpo:'强化学习 组相对策略优化', codex:'编程助手 代码智能体', llava:'VLM 多模态', bell:'MDP 马尔科夫', qwen:'通义千问 阿里', q35:'通义千问 阿里', chat:'Chat GPT 聊天机器人', five:'GPT5', six:'GPT6', r1:'深度求索', mcp:'协议 模型上下文协议 工具调用', gcn:'图神经网络 GNN', tiny:'Neutrino-2 量化 压缩'
}
export const asOf = '2026-12-29'
export const note = '以所列论文、预印本、事件或版本的公开时间为准，同年不详月份的节点仅标年份。资料链接包含后续教程与复查。图中按阶段等宽排列，同阶段同一行按时间先后等距排布，连线表示同一主题，不代表因果或耗时。论文按页面所列首位作者等署名。厂商成绩与预印本请结合实验条件阅读。'
