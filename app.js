const projects=[
  {
    "title": "灵芽大模型 / LingAgent",
    "category": "AI 产品经理 · 2025.09 — 至今",
    "description": "产品定位：面向具备临床判断能力、但缺少 CAD 编辑技能的医生，串联自然语言需求输入、多模态方案生成、治疗计划选择与对话式编辑。\n\n多模态与决策支持：接入文本、2D 影像、3D 影像三类输入，每个病例输出 3 个治疗计划，展示治疗风险、注意事项与优缺点，支持比较和追问。\n\n方案内对话与编辑：独立设计方案页对话助手，通过 MCP 将编辑诉求映射为分步、附件调整等 3D 操作，设计自动追问与多轮修改中的方案切换逻辑。\n\n工具与临床约束语料：撰写前端功能说明、MCP 接口使用及方案调整限制规则，明确方案信息获取方式、工具适用条件与临床约束，为 Agent 读取状态、选择工具和执行修改提供依据。",
    "scope": "多模态工作流 / MCP 工具定义 / 多轮对话 / 临床约束语料"
  },
  {
    "title": "3D 方案设计 / SaaS & AI+CAD",
    "category": "产品经理 & 项目负责人 · 2024.01 — 至今",
    "description": "产品重构：从 API 演示半成品出发，主导用户动线重构，落地模型预处理、排牙、生产后处理闭环，新增分牙、附件、导出等 6 个核心节点。\n\n指标与双线改进：参与制定直接可用率 >50%、微调后可用率 >80%、生成耗时 ≤20 分钟三项北极星指标，两项可用率指标于 2025 年底达成。配合算法团队推进规则参数化与模型调优，同时补齐人工介入（HITL）编辑能力；生成速度专项作为版本准入条件。\n\n双端协同：设计医生端与技工端的病例数据分层及实时同步，支持方案跨角色流转。\n\n商业化：支持 10+ 客户签约及 5 家 KA 落地，头部客户单家月处理 3000+ 病例，5 家 KA 合计月处理 7000+ 病例。按 100 元/例的平台计费口径折算，年化约 840 万元。",
    "scope": "产品重构 / 医生与技工协同 / 病例数据分层 / 数据流转规范 / 商业化交付"
  },
  {
    "title": "Looper / 医学影像采集",
    "category": "产品经理 · 2025.01 — 2026.01",
    "description": "产品与硬件验证：面向连锁口腔诊所集团，设计替代传统单反的影像采集设备。比较工业级与消费级摄像头在不同焦距下的成像效果，协助供应链完成样机。\n\n操作流程：串联影像采集、本地预览和自动上传云端，降低一线操作成本。负责内嵌软件功能定义和验收，协调解决摄像头驱动兼容与压缩延迟。\n\n交付结果：设备按期交付，在 3 家试点诊所部署，日均采集超过 200 人次。",
    "scope": "采集流程设计 / 影像质量与一致性 / 硬件产品落地"
  },
  {
    "title": "灵芽云 / 算法能力开放平台",
    "category": "客户经理 / 技术接口人 · 2024.01 — 2025.06",
    "description": "算法 API 商业化：将保持器自动化生产、2D 影像 AI 分析封装为标准化 API，面向齿科加工厂和设备厂商提供定制化方案，累计接入 185 家 API 客户。\n\n跨部门协调：联动商务、运维、Infra 与算法研发，解决网络传输协议、数据安全合规等对接问题，平均响应时间少于 2 小时。",
    "scope": "接口数据格式 / API 方案 / 交付验收标准 / 客户技术对接"
  },
  {
    "title": "算法与大模型评测体系",
    "category": "产品经理 / 验证负责人 · 2024.06 — 至今",
    "description": "评测集与专项验证：定义病例构成、输入输出格式与统计口径，单轮规模从 100 例扩至 900+ 例，累计验证 2000+ 例次；建立拔牙、磨牙远移、锁牙等标签，并针对客户问题组织专项复测。\n\n自动评分效度：与主治医师共建 10 维度三级评分口径，以 60 份计划盲评为基准，组织 7 个模型、756 份计划复验，通过秩相关与分类指标比较模型和医生评分。仅“空间账、尖磨牙可达”两维可用，精确率分别为 81% 和 90%，其余维度保留人工评审。\n\n规则参数化：将专家分步与片切经验转成参数表、分配优先级和单颗上限，推动研发配置化。按完全合理可用、可用但有进步空间、不可用三级持续复测，可用率由早期 36.4%（100 例）提升至 87.5%（900+ 例）。不同轮次样本规模不同。",
    "scope": "专家协同 / 规则参数化 / 盲测设计 / 可用性标准 / 问题归因 / 评审带教"
  }
];
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.project').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter)}));
const dialog=document.querySelector('dialog');document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];document.querySelector('#detail-art').replaceChildren(button.querySelector('.art').cloneNode(true));document.querySelector('#detail-title').textContent=p.title;document.querySelector('#detail-category').textContent=p.category;document.querySelector('#detail-description').textContent=p.description;document.querySelector('#detail-scope').textContent=p.scope;window.renderProjectDocuments?.(Number(button.dataset.project));dialog.showModal();document.body.style.overflow='hidden'}));function closeDetail(){dialog.close();document.body.style.overflow=''}document.querySelector('.close').addEventListener('click',closeDetail);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail()}});dialog.addEventListener('close',()=>document.body.style.overflow='');
