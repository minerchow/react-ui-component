# React UI Component Library

基于 React + Less + Rollup 构建的 UI 组件库，支持按需加载和 ES Module。

## 特性

- 🚀 基于 React 18 和 TypeScript
- 🎨 使用 Less 进行样式定制
- 📦 Rollup 构建，支持 ESM 格式
- 🔧 按需加载，类似 antd 的使用方式
- 🎯 外部化 antd 依赖，避免重复打包
- 📱 响应式设计
- 🎪 丰富的动画效果

## 安装

```bash
npm install react-ui-component-library
# 或
yarn add react-ui-component-library
```

## 使用

### 完整引入

```tsx
import { Button, Card, Modal } from 'react-ui-component-library';
import 'react-ui-component-library/dist/index.css';

function App() {
  return (
    <div>
      <Button type="primary">主要按钮</Button>
      <Card title="卡片标题">卡片内容</Card>
    </div>
  );
}
```

### 按需引入（推荐）

```tsx
import Button from 'react-ui-component-library/es/Button';
import Card from 'react-ui-component-library/es/Card';
import 'react-ui-component-library/es/Button/style';
import 'react-ui-component-library/es/Card/style';

function App() {
  return (
    <div>
      <Button type="primary">主要按钮</Button>
      <Card title="卡片标题">卡片内容</Card>
    </div>
  );
}
```

### 使用 babel-plugin-import（推荐）

安装 babel 插件：

```bash
npm install babel-plugin-import --save-dev
```

配置 .babelrc 或 babel.config.js：

```json
{
  "plugins": [
    ["import", {
      "libraryName": "react-ui-component-library",
      "libraryDirectory": "es",
      "style": true
    }]
  ]
}
```

然后可以直接使用：

```tsx
import { Button, Card } from 'react-ui-component-library';

function App() {
  return (
    <div>
      <Button type="primary">主要按钮</Button>
      <Card title="卡片标题">卡片内容</Card>
    </div>
  );
}
```

## 组件

### Button 按钮

```tsx
import { Button } from 'react-ui-component-library';

<Button type="primary" size="large" onClick={() => console.log('clicked')}>
  主要按钮
</Button>
```

**Props:**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | 'primary' \| 'default' \| 'dashed' \| 'text' \| 'link' | 'default' | 按钮类型 |
| size | 'large' \| 'middle' \| 'small' | 'middle' | 按钮尺寸 |
| disabled | boolean | false | 是否禁用 |
| onClick | React.MouseEventHandler | - | 点击事件 |

### Card 卡片

```tsx
import { Card } from 'react-ui-component-library';

<Card title="卡片标题" hoverable>
  卡片内容
</Card>
```

**Props:**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | React.ReactNode | - | 卡片标题 |
| bordered | boolean | true | 是否有边框 |
| hoverable | boolean | false | 鼠标移过时可浮起 |
| size | 'default' \| 'small' | 'default' | 卡片尺寸 |

### Modal 模态框

```tsx
import { Modal } from 'react-ui-component-library';

<Modal 
  title="模态框标题" 
  open={visible} 
  onOk={handleOk} 
  onCancel={handleCancel}
>
  模态框内容
</Modal>
```

**Props:**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| open | boolean | false | 是否可见 |
| title | React.ReactNode | - | 标题 |
| okText | React.ReactNode | '确定' | 确认按钮文字 |
| cancelText | React.ReactNode | '取消' | 取消按钮文字 |
| maskClosable | boolean | true | 点击遮罩层是否允许关闭 |

## 开发

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建

```bash
npm run build
```

## 项目结构

```
src/
  components/          # 组件目录
    Button/            # Button 组件
      index.ts         # 组件入口
      Button.tsx       # 组件实现
      index.less       # 组件样式
    Card/              # Card 组件
    Modal/             # Modal 组件
  index.ts             # 主入口文件
dist/                  # 构建输出目录
```

## 注意事项

1. 本组件库依赖 antd@5，但不会将 antd 打包到最终产物中
2. 确保你的项目中也安装了 antd@5，以避免重复打包
3. 样式文件需要单独引入，支持按需加载
4. 支持 TypeScript，提供了完整的类型定义

## License

MIT