// 从本地计划（如果存在）覆盖默认计划
try {
  const stored = localStorage.getItem('flow.plan.current');
  if (stored) {
    const plan = JSON.parse(stored);
    // 兼容新的步骤格式
    if (plan.steps) {
      window.FlowPlan = {
        id: plan.id,
        title: plan.title,
        phases: [{
          id: 'main-phase',
          title: '项目步骤',
          nodes: plan.steps.map((step, index) => ({
            id: `step-${index}`,
            title: step.text,
            description: step.desc,
            deliverables: [],
            status: index === 0 ? 'doing' : 'todo'
          }))
        }]
      };
    } else {
      window.FlowPlan = plan;
    }
  }
} catch (e) {
  console.warn('加载本地计划失败:', e);
}

// 简易状态：每个步骤拥有独立的对话历史
const state = {
  currentNodeId: null,
  histories: new Map(), // nodeId -> Message[]
};

function $(sel) { return document.querySelector(sel); }

function renderSidebar() {
  const el = $('#sidebar');
  el.innerHTML = '';
  FlowPlan.phases.forEach((ph) => {
    const h = document.createElement('div');
    h.className = 'group-title';
    h.textContent = ph.title;
    el.appendChild(h);

    ph.nodes.forEach((n) => {
      const node = document.createElement('div');
      node.className = 'node';
      if (state.currentNodeId === n.id) node.classList.add('active');
      node.innerHTML = `
        <div class="title">${n.title}
          <span class="status ${n.status}">${n.status}</span>
        </div>
        <div class="meta">${n.description}</div>
      `;
      node.onclick = () => selectNode(n.id);
      el.appendChild(node);
    });
  });
}

function findNodeById(id) {
  for (const ph of FlowPlan.phases) {
    const n = ph.nodes.find((x) => x.id === id);
    if (n) return n;
  }
  return null;
}

function selectNode(nodeId) {
  state.currentNodeId = nodeId;
  if (!state.histories.has(nodeId)) state.histories.set(nodeId, []);
  renderSidebar();
  renderStepHeader();
  renderChat();
}

function renderStepHeader() {
  const box = $('#stepHeader');
  const node = findNodeById(state.currentNodeId);
  if (!node) { box.innerHTML = '<span class="muted">请选择左侧步骤开始提问</span>'; return; }
  box.innerHTML = `
    <div class="title">${node.title}</div>
    <div class="desc">${node.description}</div>
    <div class="desc">产出：${node.deliverables.join('，')}</div>
  `;
}

function renderChat() {
  const panel = $('#chat');
  const node = findNodeById(state.currentNodeId);
  if (!node) { panel.innerHTML = ''; return; }
  const history = state.histories.get(state.currentNodeId) || [];
  panel.innerHTML = history.map((m) => msgHtml(m)).join('');
  panel.scrollTop = panel.scrollHeight;
}

function msgHtml(m) {
  const roleClass = m.role === 'user' ? 'user' : 'assistant';
  return `<div class="msg ${roleClass}"><div class="bubble">${m.html}</div></div>`;
}

function markdownEscape(text) {
  const div = document.createElement('div');
  div.textContent = text; return div.innerHTML;
}

// 简易“AI”生成逻辑（可替换为真实模型API）
function generateAssistantReply(question, node) {
  const q = markdownEscape(question);
  const deliverables = node.deliverables.map(d => `- ${d}`).join('\n');
  const content = `
    <div>
      <div><strong>思考</strong>：针对“${node.title}”，你的问题是：<em>${q}</em></div>
      <div style="margin-top:8px"><strong>建议步骤</strong>：</div>
      <pre>1) 明确边界与目标\n2) 列出约束与依赖\n3) 给出可执行子任务\n4) 风险与验证方式</pre>
      <div><strong>该步骤预计产出</strong>：</div>
      <pre>${deliverables}</pre>
      <div class="muted">（此为本地示例逻辑，后续可接入真实AI接口返回流式结果）</div>
    </div>
  `;
  return { role: 'assistant', html: content };
}

function send() {
  const input = $('#input');
  const text = (input.value || '').trim();
  const node = findNodeById(state.currentNodeId);
  if (!node) return;
  if (!text) return;

  const history = state.histories.get(state.currentNodeId);
  history.push({ role: 'user', html: markdownEscape(text) });
  renderChat();

  // 模拟生成回复
  setTimeout(() => {
    history.push(generateAssistantReply(text, node));
    renderChat();
  }, 300);

  input.value = '';
}

function exportMarkdown() {
  const mdLines = [];
  mdLines.push(`# ${FlowPlan.title}`);
  for (const ph of FlowPlan.phases) {
    mdLines.push(`\n## ${ph.title}`);
    for (const n of ph.nodes) {
      mdLines.push(`\n### ${n.title}`);
      mdLines.push(`${n.description}`);
      if (state.histories.has(n.id)) {
        mdLines.push('\n**对话记录**');
        for (const m of state.histories.get(n.id)) {
          mdLines.push(`\n- ${m.role}: ${m.html.replace(/<[^>]+>/g, '')}`);
        }
      }
    }
  }
  const blob = new Blob([mdLines.join('\n')], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `${FlowPlan.id}.md`; a.click();
  URL.revokeObjectURL(url);
}

function bindActions() {
  $('#sendBtn').onclick = send;
  $('#input').addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') send();
  });
  $('#exportBtn').onclick = exportMarkdown;

  const newProjectBtn = document.getElementById('newProjectBtn');
  if (newProjectBtn) newProjectBtn.onclick = () => {
    // 可选：清理当前缓存
    // localStorage.removeItem('flow.plan.current');
    window.location.href = './start.html';
  };
}

function init() {
  state.currentNodeId = FlowPlan.phases[0].nodes[0].id;
  renderSidebar();
  renderStepHeader();
  renderChat();
  bindActions();
}

init();