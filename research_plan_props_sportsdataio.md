# 研究计划: Props.cash × SportsDataIO 数据模型设计

## 核心目标
深度研究 Props.cash 和 SportsDataIO 的产品形态、数据结构、商业关系，基于此设计一个面向境外客户订阅式收费的体育运动预测数据模型。

## 查询类型: Breadth-first
拆分为多个独立子课题并行研究。

## 子课题

### 1. Props.cash 深度调研
- 产品定位与核心功能
- 数据维度（覆盖哪些运动、哪些数据类型）
- UI/UX 设计特征
- 定价模式与目标客户
- 技术栈推断

### 2. SportsDataIO 深度调研  
- API 产品线与数据覆盖
- 数据粒度与更新频率
- 定价模型（Free/Standard/Premium/Enterprise tiers）
- 与 Prop markets 的关系
- 典型集成案例

### 3. "面包与面粉"关系分析
- Props.cash 如何消费 SportsDataIO 数据
- 数据加工链：原始数据 → 聚合指标 → 预测信号
- 竞品对标（其他 sports prediction data 产品）
- 差异化空间

### 4. 数据模型设计
- 基于调研结果，设计核心数据模型
- 实体关系：Sports → Leagues → Teams/Players → Events → Props → Predictions
- 指标体系设计
- 订阅分层策略

## 信息检索策略
- Web Search: Props.cash 官网、SportsDataIO 文档、行业分析文章
- 微信公众号文章搜索: 体育数据、SportsDataIO、体育预测市场相关
- 优先英文源，辅以中文行业分析

## 交付物
1. 研究计划 (本文件)
2. 研究总报告 (Markdown)
3. 瑞士国际主义风格 PPT (guizang-ppt-skill)
4. 数据模型原型页面 (guizang-social-card-skill 或 frontend-design)
