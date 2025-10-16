// 初始页交互：界面1 + 窗口1/3 + 跳转界面2

function $(sel) { return document.querySelector(sel); }

function openModal() { $('#planModal').style.display = 'flex'; }
function closeModal() { 
  $('#planModal').style.display = 'none'; 
  $('#aiModal').style.display = 'none';
}

// 生成项目计划（伪AI）
function generatePlanFromBrief(name, brief) {
  const steps = [
    { text: "需求分析与架构设计", desc: "分析项目需求，设计系统架构和技术选型" },
    { text: "核心功能开发", desc: "实现主要功能模块和业务逻辑" },
    { text: "界面设计与交互", desc: "设计用户界面和交互逻辑，提升用户体验" },
    { text: "测试与优化", desc: "进行功能测试和性能优化，确保系统稳定性" },
    { text: "部署与发布", desc: "部署到生产环境并发布，完成项目交付" }
  ];
  
  return steps;
}

// 渲染AI步骤展示
function renderAISteps(steps) {
  const aiSteps = document.getElementById('aiSteps');
  if (!aiSteps) return;
  
  aiSteps.innerHTML = steps.map((step, index) => `
    <div class="step-item">
      <div class="step-number">${index + 1}</div>
      <div class="step-content">
        <div class="step-title">${step.text}</div>
        <div class="step-desc">${step.desc}</div>
      </div>
    </div>
  `).join('');
}

// 切换到AI思路窗口
function showAIModal(projectName, projectBrief) {
  const steps = generatePlanFromBrief(projectName, projectBrief);
  window.__generatedSteps = steps;
  window.__projectName = projectName;
  window.__projectBrief = projectBrief;
  
  renderAISteps(steps);
  
  // 隐藏输入窗口，显示AI窗口
  $('#planModal').style.display = 'none';
  $('#aiModal').style.display = 'flex';
  
  // 清空聊天记录
  $('#aiChatHistory').innerHTML = '';
}

// 添加聊天消息
function addChatMessage(message, isUser = false) {
  const chatHistory = $('#aiChatHistory');
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${isUser ? 'user' : 'ai'}`;
  messageDiv.innerHTML = `<div class="chat-bubble ${isUser ? 'user' : 'ai'}">${message}</div>`;
  chatHistory.appendChild(messageDiv);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

// 处理AI聊天
function handleAIChat(userMessage) {
  // 添加用户消息
  addChatMessage(userMessage, true);
  
  // 模拟AI回复
  setTimeout(() => {
    const aiReply = generateAIReply(userMessage);
    addChatMessage(aiReply, false);
  }, 1000);
}

// 生成AI回复（伪AI）
function generateAIReply(userMessage) {
  const replies = [
    "我理解您的建议，让我重新调整一下步骤安排...",
    "这是个很好的想法！我会在相应的步骤中加入这个考虑。",
    "您说得对，我会优化这个部分的实施方案。",
    "感谢您的反馈，我已经更新了相关的步骤描述。"
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

function init() {
  const newBtn = $('#newProjectBtn');
  if (newBtn) {
    newBtn.onclick = openModal;
  }

  const backBtn = $('#modalBack');
  if (backBtn) {
    backBtn.onclick = closeModal;
  }

  // 弹窗1的下一步按钮
  const nextBtn = $('#modalNext');
  if (nextBtn) {
    nextBtn.onclick = () => {
      const nameInput = $('#projectName');
      const briefInput = $('#projectBrief');
      
      const name = (nameInput.value || '').trim();
      const brief = (briefInput.value || '').trim();
      
      if (!name) { 
        alert('请先填写项目名称'); 
        return; 
      }
      if (!brief) { 
        alert('请先填写项目概述'); 
        return; 
      }
      
      // 切换到AI思路窗口
      showAIModal(name, brief);
    };
  }

  // AI窗口的返回按钮
  const aiBackBtn = $('#aiBack');
  if (aiBackBtn) {
    aiBackBtn.onclick = () => {
      $('#aiModal').style.display = 'none';
      $('#planModal').style.display = 'flex';
    };
  }

  // AI窗口的确认按钮
  const aiConfirmBtn = $('#aiConfirm');
  if (aiConfirmBtn) {
    aiConfirmBtn.onclick = () => {
      const steps = window.__generatedSteps || [];
      const name = window.__projectName || '未命名项目';
      
      localStorage.setItem('flow.project.name', name);
      localStorage.setItem('flow.plan.current', JSON.stringify({
        id: 'plan-' + Date.now(),
        title: name + ' · 项目计划',
        steps: steps
      }));
      
      closeModal();
      window.location.href = './index.html';
    };
  }

  // AI聊天发送按钮
  const aiSendBtn = $('#aiSendBtn');
  const aiChatInput = $('#aiChatInput');
  
  if (aiSendBtn && aiChatInput) {
    aiSendBtn.onclick = () => {
      const message = aiChatInput.value.trim();
      if (message) {
        handleAIChat(message);
        aiChatInput.value = '';
      }
    };
    
    aiChatInput.onkeypress = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        aiSendBtn.click();
      }
    };
  }
}

init();