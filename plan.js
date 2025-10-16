// 示例工程计划（可按需替换为AI生成的JSON结构）
window.FlowPlan = {
  id: 'demo-plan-1',
  title: '示例工程实现思路',
  phases: [
    {
      id: 'phase-req',
      title: '需求分析',
      nodes: [
        {
          id: 'n1',
          title: '明确目标与范围',
          description: '梳理业务目标、边界、成功指标。',
          deliverables: ['目标陈述', '范围清单', '成功指标'],
          status: 'doing',
        },
        {
          id: 'n2',
          title: '关键用户场景',
          description: '列出核心使用路径与约束。',
          deliverables: ['主干流程图', '约束列表'],
          status: 'todo',
        },
      ],
    },
    {
      id: 'phase-arch',
      title: '架构设计',
      nodes: [
        {
          id: 'n3',
          title: '系统边界与模块划分',
          description: '前后端分层、接口契约、数据流。',
          deliverables: ['组件图', '接口定义'],
          status: 'todo',
        },
        {
          id: 'n4',
          title: '数据模型与存储方案',
          description: '实体关系、索引、扩展性与一致性策略。',
          deliverables: ['ER图', 'Schema'],
          status: 'todo',
        },
      ],
    },
    {
      id: 'phase-impl',
      title: '实现与交付',
      nodes: [
        {
          id: 'n5',
          title: '前端实现与交互',
          description: '页面布局、状态管理、联调。',
          deliverables: ['UI组件', '联调记录'],
          status: 'todo',
        },
        {
          id: 'n6',
          title: '后端接口与服务',
          description: 'API设计、鉴权、日志与监控。',
          deliverables: ['API列表', '监控告警'],
          status: 'todo',
        },
        {
          id: 'n7',
          title: '测试与发布',
          description: '单元/E2E测试、打包与部署。',
          deliverables: ['测试报告', '发布说明'],
          status: 'todo',
        },
      ],
    },
  ],
};