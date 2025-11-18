# 知识分享社区问答页面

这是一个专业的知识分享社区问答页面，包含问题详情、回答列表、相关推荐等模块。

## 项目结构

```
.
├── index.html                 # HTML入口文件
├── package.json               # 项目依赖配置
├── postcss.config.js          # PostCSS配置
├── tailwind.config.js         # Tailwind CSS配置
├── tsconfig.json              # TypeScript配置
├── tsconfig.node.json         # Node.js TypeScript配置
├── vite.config.ts             # Vite配置
├── src/
│   ├── App.tsx                # 主应用组件
│   ├── main.tsx               # 应用入口
│   ├── index.css              # 全局样式
│   ├── mock.json              # 模拟数据
│   └── components/
│       ├── QuestionDetail/    # 问题详情组件
│       │   └── index.tsx
│       ├── AnswerItem/        # 回答项组件
│       │   └── index.tsx
│       ├── RelatedQuestions/  # 相关问题组件
│       │   └── index.tsx
│       └── AnswerForm/        # 回答表单组件
│           └── index.tsx
```

## 功能特点

1. **问题详情展示**：
   - 问题标题、内容、作者信息
   - 标签分类、发布时间、浏览量等元信息
   - 点赞功能和回答统计

2. **回答列表**：
   - 按时间或票数排序
   - 最佳答案标识
   - 每个回答的作者信息和声望值
   - 点赞功能

3. **相关推荐**：
   - 显示相关问题列表
   - 包含投票数、回答数、浏览量等信息

4. **回答表单**：
   - 用户可以提交自己的答案
   - 表单验证和提交功能

5. **响应式设计**：
   - 适配桌面端和移动端
   - 灵活的网格布局

## 技术栈

- React 18 (TypeScript)
- Tailwind CSS
- Lucide React (图标库)
- Vite (构建工具)

## 安装和运行

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev
```

访问 http://localhost:3000 查看应用。

## 组件说明

### QuestionDetail
显示问题的详细信息，包括标题、内容、作者、标签等。

### AnswerItem
展示单个回答的内容、作者信息和交互功能。

### RelatedQuestions
显示与当前问题相关的其他问题列表。

### AnswerForm
提供给用户提交回答的表单组件。