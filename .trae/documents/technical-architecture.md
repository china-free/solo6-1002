## 1. 架构设计

```mermaid
graph TD
    A["游戏主应用 (App.tsx)"] --> B["游戏状态管理 (useGameStore)"]
    A --> C["游戏主界面组件 (GameBoard)"]
    C --> D["字盘网格组件 (TypeTray)"]
    C --> E["铅字库组件 (TypeCase)"]
    C --> F["手稿面板组件 (Manuscript)"]
    C --> G["压印按钮组件 (PressButton)"]
    C --> H["校样面板组件 (ProofSheet)"]
    C --> I["顶部状态栏 (StatusBar)"]
    B --> J["关卡数据 (levels.ts)"]
    B --> K["游戏逻辑工具 (gameLogic.ts)"]
    D --> L["拖拽系统 (useDragDrop)"]
    G --> M["音效系统 (useAudio)"]
    G --> N["压印动画 (pressAnimation)"]
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：TailwindCSS 3 + CSS 自定义属性
- **状态管理**：Zustand
- **字体方案**：Google Fonts (Cinzel Decorative, Cormorant Garamond)
- **拖拽实现**：原生 HTML5 拖拽 API + 自定义拖拽幽灵效果
- **音效系统**：Web Audio API 合成音效
- **动画方案**：CSS 动画 + requestAnimationFrame

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 游戏主界面 |

## 4. 数据模型

### 4.1 核心数据类型

```typescript
// 铅字类型
interface TypeBlock {
  id: string;
  char: string;
  mirrored: boolean;
  isSpace?: boolean;
}

// 字盘格子
interface TrayCell {
  index: number;
  typeBlock: TypeBlock | null;
}

// 铅字库存
interface TypeInventory {
  [char: string]: number;
}

// 关卡配置
interface Level {
  id: number;
  title: string;
  manuscript: string;  // 手稿原文（可能有错别字）
  correctText: string; // 正确文本
  inventory: TypeInventory;
  rows: number;
  cols: number;
  hint: string;
}

// 游戏状态
interface GameState {
  currentLevel: number;
  tray: TrayCell[][];
  inventory: TypeInventory;
  isProofVisible: boolean;
  proofText: string;
  errors: number[];
  score: number;
  isComplete: boolean;
}
```

### 4.2 状态管理

使用 Zustand 管理全局游戏状态：
- `tray`：字盘二维数组，存储每个格子的铅字
- `inventory`：铅字库存
- `currentLevel`：当前关卡
- `isProofVisible`：校样是否可见
- `score`：玩家分数

## 5. 核心功能模块

### 5.1 拖拽系统
- 铅字库 → 字盘：拖拽放置
- 字盘内移动：拖拽调整位置
- 字盘 → 回收站：拖拽删除
- 拖拽时显示镜像铅字预览

### 5.2 镜像排版
- 所有铅字默认水平翻转（scaleX(-1)）
- 压印时将字符还原为正向
- 使用 CSS transform 实现镜像效果

### 5.3 压印效果
- 按钮下沉动画
- 纸张展开过渡
- 油墨晕染扩散
- 字符逐个显影效果

### 5.4 音效系统
- 铅字碰撞声：短促金属撞击音
- 压印声：沉闷的压力声
- 放置声：轻微的咔嗒声
- 使用 Web Audio API 实时合成

## 6. 项目目录结构

```
src/
├── components/
│   ├── TypeTray.tsx        # 字盘网格
│   ├── TypeCase.tsx        # 铅字库
│   ├── TypeBlock.tsx       # 单个铅字
│   ├── Manuscript.tsx      # 手稿面板
│   ├── PressButton.tsx     # 压印按钮
│   ├── ProofSheet.tsx      # 校样面板
│   └── StatusBar.tsx       # 顶部状态栏
├── store/
│   └── useGameStore.ts     # 游戏状态管理
├── data/
│   └── levels.ts           # 关卡数据
├── hooks/
│   ├── useDragDrop.ts      # 拖拽逻辑
│   └── useAudio.ts         # 音效系统
├── utils/
│   ├── gameLogic.ts        # 游戏逻辑
│   └── mirror.ts           # 镜像相关工具
├── styles/
│   └── animations.css      # 动画样式
├── App.tsx
├── main.tsx
└── index.css
```

## 7. 性能优化

- 使用 React.memo 优化铅字组件渲染
- 字盘使用 CSS Grid 布局，减少重排
- 拖拽时使用 transform 而非 top/left
- 音效预加载，避免播放延迟
