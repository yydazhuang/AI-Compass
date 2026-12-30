// Curated comparisons describe only the named part of a route. They are used
// when the part is present in one alternative and distinguishes it from the others.
const cases=[
 ['cot react','推理与行动','只靠已有信息分解问题，推错后怎样获取新证据来纠正？',
  '用 CoT 示范问题分解，再用 ReAct 交替组织推理、工具操作和观察。',
  '拿到新结果就能调整计划，适合边做边查的任务。',
  '每轮调用增加延迟，错误反馈可能诱发重复尝试。还要限制步数并核验结果。',
  '修复可复现的缺陷。先读失败用例，定位代码，修改后重跑测试。'],
 ['bert rag','检索与证据','回答依赖最新文档或项目内部事实，模型从哪里取得可靠依据？',
  '用双向编码器表示问题和文档，按相似度检索，再让 RAG 结合相关段落作答。',
  '文档可以独立更新，读者能回到原文核查答案。',
  '漏检、过时资料或相似但不相关的片段都会误导生成，检索本身也不能验证代码。',
  '核对某个版本的 API、查找仓库规范，或回答需要引用依据的问题。'],
 ['humaneval swe','代码验证与评测','生成的函数或补丁真的满足需求吗？修改后原有功能还正常吗？',
  '从 HumanEval 的函数单测延伸到 SWE-bench 的仓库级任务，用修复测试与回归测试检查行为。',
  '可重复执行相同测试，允许不同的正确实现，也能发现部分回归。',
  '测试覆盖可能不全，也可能排斥合理实现。分数受环境和尝试次数影响。',
  '在相同题集、模型预算和环境下比较编程智能体，复核失败补丁。'],
 ['react sweagent','仓库内的行动循环','如何让能调用工具的模型读懂仓库，并根据运行结果改进补丁？',
  '把 ReAct 的行动循环接到 SWE-agent 的浏览、搜索、编辑与测试界面。',
  '每一次编辑后都能查看环境反馈，错误有机会在提交前暴露。',
  '环境和工具要能正确运行，长轨迹会消耗时间与上下文。',
  '已知如何复现、能在隔离环境中运行测试的代码修复。'],
 ['swe sweagent','仓库级验收','如何核验智能体提交的修改，而不只听它声明任务已完成？',
  'SWE-bench 提供题目与测试，SWE-agent 提交补丁，再检查问题修复与已有功能。',
  '同一任务可以反复运行，将失败定位到具体补丁和测试。',
  '结果依赖题意、仓库快照与测试覆盖，不能代替维护性审查。',
  '比较同一代码模型搭配不同工具时的修复成功率。'],
 ['gpt3 cot','少样本推导','只给输入输出示例时，模型在多步任务中容易跳过重要中间量。',
  '利用少样本上下文学习，在示例里补充中间计算或推导。',
  '无需更新参数就能尝试不同的分解方式。',
  '示范占用上下文，生成的推导也可能有逻辑漏洞。',
  '资料齐全、结果可独立检查的多步推理与解题。'],
 ['gpt gpt2 gpt3','生成式迁移','能否从共享的语言知识出发，在新任务上少做专门训练？',
  '用因果解码器预训练，从任务微调逐步探索零样本续写和提示内示范。',
  '同一底座可切换任务，加入示例即可试验新的输出格式。',
  '效果受示例选择与上下文长度影响，外部事实仍需核实。',
  '快速试验新分类、信息抽取、文本生成与代码补全任务。'],
 ['lora qlora','低显存微调','训练的增量参数很少，但显存仍装不下原始底座。',
  '冻结基础权重，低比特存储底座，反向传播只训练低秩适配器。',
  '减少可训练参数和底座的存储占用。',
  '量化误差、激活显存与解量化开销仍需测量。',
  '显存有限、需要为同一底座适配多类数据的实验。'],
 ['pref instruct','人类偏好与奖励','模型会生成回答，但怎样让输出更符合人的指令和偏好？',
  '收集人工示范和候选排序，拟合奖励模型，再据此优化生成策略。',
  '人可以通过比较表达难写成规则的偏好。',
  '标注与在线训练成本较高，奖励偏好仍可能偏离真实需求。',
  '对话式助手、开放式写作和需要人工偏好判断的任务。'],
 ['ppo grpo','组内相对奖励','怎样减少策略优化中另行维护价值网络的成本？',
  '沿用裁剪式策略优化，对一个问题采样多个答案，在组内比较奖励。',
  '可以减少独立价值模型的资源投入。',
  '需要同题多次采样，评分没有差异时难以区分学习信号。',
  '数学验算、代码测试等能稳定比较候选结果的训练。'],
 ['q dqn','从状态表到深度估值','逐项记录动作价值无法覆盖巨量图像状态。',
  '用深度网络近似 Q 函数，再通过经验回放复用交互数据。',
  '能在视觉相似的状态间共享信息。',
  '训练需要足够探索和稳定的目标，动作很多时取最大值也很昂贵。',
  '图像输入、离散动作、可重复交互的仿真控制。'],
 ['lstm seq','循环编码与解码','怎样从长度不定的输入预测另一段长度不定的序列？',
  '用门控循环网络编码输入，按时间步解码目标序列。',
  '可按输入到达顺序维护状态，对顺序约束明确的任务很直观。',
  '时间步依赖限制并行，早期固定向量还会损失长句细节。',
  '短序列转换、顺序建模实验与流式输入原型。'],
 ['att tr','自注意力建模','句中距离很远的词如何直接交换信息，同时减少训练时的串行计算？',
  '从对源句位置做动态加权，转到多头自注意力与位置表示。',
  '长距离位置能直接交互，完整训练序列中的多个位置可以并行计算。',
  '密集注意力计算随长度平方增长，仍需考虑内存与吞吐。',
  '文本预训练、长距离依赖明显的翻译和跨位置关系建模。'],
 ['ddpm ldm','潜空间去噪','怎样降低高分辨率图像反复去噪的成本？',
  '用自编码器压缩像素，在较小的潜空间进行扩散和逐步还原。',
  '减少每一步需要处理的空间数据量。',
  '压缩阶段可能损失细节，采样仍需要多步计算。',
  '文本引导的图像生成和有条件的图像编辑。'],
 ['vit clip','图文对齐','图块表示如何和任意文本描述建立可检索的对应关系？',
  '用 ViT 编码图像，用文本编码器表示描述，再以对比目标对齐。',
  '新类别可以用文字定义，可直接比较图文相似度。',
  '对描述措辞与图像背景敏感，匹配得分不提供完整解释。',
  '以文搜图、开放类别分类和多模态编码。'],
 ['swe ver','任务复核','原版问题的描述与测试能否公平地评判不同实现？',
  '通过人工检查挑选问题较清晰、测试较合适的仓库修复样本。',
  '缩小人工复查范围，便于检查歧义与误判。',
  '子集有筛选偏差，也不保证完全没有坏题或训练重叠。',
  '在固定版本上复测系统，并逐题研究失败。'],
 ['swe pro','长程工程评测','如何检验超出短补丁范围的复杂工程改动？',
  '扩展到更长的跨文件任务，区分公开、保留和商业仓库集合。',
  '能观察依赖管理、持续执行和长任务中的失败模式。',
  '搭建与运行成本较高，子集不同的分数不能直接比较。',
  '测试大型缺陷修复、多文件变更和长程工具调用。'],
 ['rf xgb','并行投票与逐轮纠错','同一类树模型为什么会出现两种集成方式？','对照随机森林的独立抽样投票与 XGBoost 逐轮拟合误差的目标。','可以把树结构固定为共同起点，比较降低方差和纠正偏差的效果。','结果受树深、学习率与调参预算影响，不能只看默认配置。','在固定表格数据划分上比较两类集成模型。'],
 ['sweagent codex','接口与隔离执行','同样是让模型改代码，如何区分工具界面与工作环境的影响？','对读 SWE-agent 的操作接口和 Codex 的隔离任务环境。','能把读写体验与任务间的相互干扰分开检查。','不同模型和运行环境会一起影响结果，不能直接用发布成绩归因。','为团队编程助手设计可复现的读写和测试流程。'],
 ['ver pro','筛题与扩题','如何区分既有测试题的质量问题和新任务的复杂度？','分别研究 Verified 的人工筛选和 Pro 的新增长程任务。','既能检查需求是否清楚，也能观察系统在复杂工程中的表现。','两套题集不同，得分差异无法直接衡量进步。','为模型选型建立分层评测集。'],
 ['pro v2','隔离复评','任务描述、执行环境或已有状态是否影响了补丁评分？','重新审查 Pro 任务，将补丁移到干净环境再评分。','有助于减少依赖旧环境状态造成的评分偏差。','题库发生变化，需要把待比较系统放到同一版本重测。','复核工程基准和比较不同版本的失败样本。'],
 ['v3 r1','底座与推理训练','如何区分起始模型能力和后续推理训练的贡献？','对照 V3 基础模型与 R1 系列的强化学习、冷启动示范等训练阶段。','有共同起点，便于设计控制底座的对照实验。','训练配方和推理预算也会影响结果，需要消融分析。','研究预训练、监督示范和强化学习的分工。'],
 ['r1 rlvr','推理能力核验','推理训练提高了首答准确率，还是增加了能解决的题目？','从推理强化学习案例转向比较不同采样预算下的通过率。','把采样效率和多次尝试覆盖能力分开。','对照结果依赖具体模型与任务，不能直接推广到所有训练方案。','验证后训练是否带来新的解题能力。'],
 ['alex res','卷积网络加深','怎样在已有卷积特征上继续增加深度而不让训练变难？','从堆叠卷积层走向学习带有恒等捷径的残差分支。','保留局部特征共享，同时给梯度提供更短的传播通路。','更深的网络仍然会消耗更多计算。','对比图像分类骨干网络的深度和训练稳定性。'],
 ['alex vit','图像表示对照','图像识别要侧重邻近纹理，还是远距离图块的关联？','比较卷积的局部权重共享与图像块之间的自注意力。','能把局部先验与全局关系建模的收益分开研究。','预训练规模和增强策略不同会干扰结论。','为视觉识别任务选择图像编码器。'],
 ['res tr','残差与注意力','注意力模型逐层变换时，怎样让已有表示仍能被利用？','在注意力和前馈子层外加入残差通路。','让信息跨层传递，降低深网中反复重建已有表示的负担。','不能靠捷径消除长序列的成对计算成本。','理解深层序列模型的优化与模块设计。'],
 ['ttc o1','作答预算','复杂问题多花推理时间能换来多少收益？','结合推理预算研究和模型发布曲线，在固定任务下比较不同计算投入。','把响应延迟与结果质量放在同一条件下衡量。','模型内部计算不一定公开，需说明可观测的计量口径。','为复杂题目设定质量和时延预算。'],
 ['chin ttc','训练与推理预算','额外算力应投入长期训练，还是集中在当前难题？','对比预训练时的参数与数据分配，以及作答时的搜索与验证。','能同时考虑一次性训练成本和每次请求的开销。','两种投入的收益尺度不同，需要估计实际任务频率。','在预期调用量明确时比较模型和服务配置。'],
 ['ver codex','以复核题集验收','如何检验云端编程智能体的实际仓库修改效果？','将 Verified 任务交给执行环境，记录能运行的题目和补丁结果。','可以依据仓库测试结果检查交付，保留复现条件。','部分样本可能无法运行，剔除规则会影响分数。','复核编程系统的成绩与评测设置。'],
 ['codex harness','仓库环境设计','模型能够独立开发后，项目约束如何持续生效？','在隔离执行之上补充仓库内的文档、可运行检查与反馈。','将常见错误转成可重复的验收条件。','检查规则本身需要维护，也可能遗漏新需求。','持续集成、长周期仓库改造与自动化审查。'],
 ['long harness','进度与约束','多轮开发如何同时保住进度和项目规范？','对照跨会话进度交接与代码库中的自动约束。','新会话可以重新核实进度，并按同一标准检查改动。','状态和规则都可能过时，需要独立维护。','跨会话交付同一功能并进行回归检查。'],
 ['ctx long','跨会话记忆','上下文重置后，新会话如何知道哪些工作已经核实？',
  '整理关键证据，借助外部进度记录与功能清单做小步验证。',
  '后续会话能根据明确记录继续工作，减少重复调查。',
  '摘要可能漏掉约束，旧记录需要与当前文件和测试核对。',
  '需要跨会话持续推进的代码迁移与功能开发。']
].map(([seq,title,problem,method,strength,limit,scene])=>({ids:seq.split(' '),title,problem,method,strength,limit,scene}))


export function junctionNotes(model,refs){
 const items=['## 分叉与汇合','',
   '按技术箭头的原方向划分。多条路线共用同一条边时只计一支。优势、局限和适用场景是结合原文整理的学习建议。','']
 const letters=rows=>rows.map(i=>model.routes[i].key).join('、')
 for(const {id,role} of junctionOptions(model)){
   const study=junctionStudy(model,id,role)
   const {v,a,b,groups,branches}=study
   items.push('### '+v.event.short+' · '+junctionName(role),'',a.event.short+' → '+b.event.short+'　｜　'+branches.length+' 个'+(role==='fork'?'去向':'来源')+'　｜　'+v.members.length+' 条路线','',study.tip,'')
   for(const arm of branches){
     const e=arm.edge.link
     items.push('- '+letters(arm.members)+'　'+model.nodes.get(e.from).event.short+' → '+model.nodes.get(e.to).event.short+'（'+e.kind+'）　'+e.why)
   }
   items.push('')
   const field=(title,content)=>'| '+title+' | '+groups.map(g=>content(g)).join(' | ')+' |'
   items.push(field('对比维度',g=>letters(g.members)+' · '+g.profile.title),
     field('---',()=>'---'),field('路径',g=>g.points.map((v,i)=>v.event.short+(i===g.links.length?'':g.links[i].solid?' → ':' ⇢ ')).join('')),
     field('要解决的问题',g=>g.profile.problem),field('技术做法',g=>g.profile.method),
     field('优势',g=>g.profile.strength),field('局限',g=>g.profile.limit),field('适用场景',g=>g.profile.scene),
     field('重点原文',g=>g.profile.ids.map(k=>{const e=model.nodes.get(k).event;return '['+e.short+']('+refs[e.primary].url+')'}).join('、')),'')
 }
 return items
}
export const junctionName=role=>({fork:'分叉点',merge:'汇合点',both:'分叉与汇合'}[role]||'')
export function junctionOptions(model){
 return model.junctions.flatMap(v=>['fork','merge'].filter(role=>v[role]).map(role=>({id:v.id,role})))
}
export function singleProfile(node){
 const e=node.event
 return {ids:[node.id],title:e.short,problem:e.problem,method:e.advance,...e.trade}
}
function includesChain(path,keys){
 const index=path.indexOf(keys[0])
 return index>=0&&keys.every((key,i)=>key===path[index+i])
}
function teachingNote(pivot,role,neighbours){
 const has=(a,b)=>neighbours.includes(a)&&neighbours.includes(b)
 if(role==='fork'){
   if(pivot==='tr'&&has('gpt','bert'))return 'GPT 用左侧上下文预测下一词元，BERT 借两侧上下文理解文本。比较这两支时，先看任务需要生成新内容，还是识别和检索已有证据。'
   if(pivot==='gpt3'&&has('cot','humaneval'))return '处理代码任务时，既要考虑如何分解难题，也要检查交付的程序是否正确。推导帮助形成答案，执行测试负责检验行为。'
   if(pivot==='tree'&&has('rf','xgb'))return '随机森林组合各自训练的树，提升树按前一轮误差继续修正。先想清楚你更需要降低预测波动，还是逐轮拟合已有偏差。'
   if(pivot==='ppo'&&has('instruct','grpo'))return '先区分反馈从哪里来、优势如何估计。人类偏好与组内比较回答的是不同的训练设计问题。'
   if(pivot==='react'&&has('reflex','sweagent'))return '可以改进跨尝试的记忆，也可以改进单次执行的工具界面。先检查失败来自忘记经验，还是拿不到有效的观察。'
   if(pivot==='swe'&&has('ver','pro'))return 'Verified 在原题库中筛选，Pro 引入更长的工程任务。比较系统时要固定版本与子集。'
 }else{
   if(pivot==='react'&&has('rag','cot'))return '思维链提供分解问题的思路，检索可以补充外部证据。ReAct 的关键是根据观察调整行动，使用它并不要求部署固定的 RAG 模块。'
   if(pivot==='sweagent'&&has('react','swe'))return 'ReAct 组织智能体怎样行动，SWE-bench 提供任务和验收测试。两者分别参与执行和评测，可以同时使用。'
   if(pivot==='tr'&&has('res','att'))return '注意力负责跨位置交换信息，残差连接为信号和梯度保留短路径。它们在同一个模型中承担不同职责。'
   if(pivot==='instruct'&&has('pref','ppo'))return '偏好数据帮助定义奖励，PPO 根据这个信号调整策略。一个决定优化目标，一个决定怎样更新。'
   if(pivot==='r1'&&has('grpo','v3'))return '预训练底座提供起始能力，GRPO 描述策略更新方法。需要固定其中一项，才能评估另一项的影响。'
 }
 return role==='fork'?'先看各支从这里转向什么问题，再比较它们依赖的条件和代价。有些做法可以组合使用。':'比较各支在汇合前分别贡献了什么。不同的技术、评测工具与对读材料在这里可能承担互补的作用。'
}

// Split at the selected node and stop at the next common event. For a merge,
// look back to the most recent shared event. Always use technical arrow order.
export function junctionStudy(model,id,role){
 const v=model.nodes.get(id)
 if(!v||!['fork','merge'].includes(role)||!v[role])return null
 const fork=role==='fork', lines=v.members.map(i=>{
   const line=model.routes[i]
   const points=model.reverse?line.points.slice().reverse():line.points
   const index=points.indexOf(v)
   return {i,points,branch:fork?points[index+1]:points[index-1],outward:fork?points.slice(index+1):points.slice(0,index).reverse()}
 })
 const boundary=lines[0].outward.find(n=>lines.every(l=>l.outward.includes(n)))
 if(!boundary)throw Error('Missing common route boundary: '+id)
 const a=fork?v:boundary,b=fork?boundary:v
 const arms=new Map(), paths=new Map()
 for(const l of lines){
   const direct=l.branch
   if(!arms.has(direct.id)){
     const edge=model.edges.find(e=>e.link.from===(fork?id:direct.id)&&e.link.to===(fork?direct.id:id))
     arms.set(direct.id,{node:direct,edge,members:[]})
   }
   arms.get(direct.id).members.push(l.i)
   const points=l.points.slice(l.points.indexOf(a),l.points.indexOf(b)+1),ids=points.map(x=>x.id),key=ids.join('/')
   if(!paths.has(key)){
     const links=ids.slice(1).map((to,i)=>model.edges.find(e=>e.link.from===ids[i]&&e.link.to===to).link)
     paths.set(key,{key,points,ids,links,members:[],inner:points.slice(1,-1)})
   }
   paths.get(key).members.push(l.i)
 }
 const groups=[...paths.values()]
 const used=new Set()
 for(const g of groups.slice().sort((x,y)=>x.inner.length-y.inner.length)){
   const unique=point=>groups.reduce((n,other)=>n+Number(other.points.includes(point)),0)
   const choices=fork?g.inner.slice():g.inner.slice().reverse()
   const focus=choices.sort((x,y)=>Number(used.has(x.id))-Number(used.has(y.id))||unique(x)-unique(y))[0]||(fork?b:a)
   const signature=cases.find(c=>includesChain(g.ids,c.ids)&&groups.every(other=>other===g||!includesChain(other.ids,c.ids)))
   g.profile=signature||singleProfile(focus)
   for(const k of g.profile.ids)used.add(k)
   g.scope=signature?'关键技术组合':g.inner.length?'重点技术':'直接关联'
   g.comparative=g.links.filter(l=>!l.solid)
 }
 // When alternatives share several stages, present a different, applicable
 // comparison lens in each column. Preserve curated combinations where unique.
 const taken=new Set()
 for(const g of groups.slice().sort((x,y)=>x.inner.length-y.inner.length)){
   let p=g.profile
   if(taken.has(p.title)){
     const alternative=cases.find(c=>includesChain(g.ids,c.ids)&&!taken.has(c.title))
     if(alternative)p=alternative
     else{
       const links=g.links.map((l,i)=>({l,points:g.points.slice(i,i+2)}))
       const title=x=>x.points.map(v=>v.event.short).join(' / ')
       const pair=links.find(x=>x.points.some(v=>p.ids.includes(v.id))&&!taken.has(title(x)))||links.find(x=>!taken.has(title(x)))
       if(pair){
         const both=k=>pair.points.map(v=>v.event.short+'　'+v.event.trade[k]).join(' ')
         p={ids:pair.points.map(v=>v.id),title:title(pair),problem:pair.points[1].event.problem,method:pair.l.why,strength:both('strength'),limit:both('limit'),scene:both('scene')}
       }
     }
     g.profile=p
     g.scope='技术对照'
   }
   taken.add(p.title)
 }
 const branches=[...arms.values()]
 return {v,role,a,b,branches,groups,tip:teachingNote(id,role,[...arms.keys()])}
}
