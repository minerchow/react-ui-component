import React, { useState } from 'react';
// 统一导入方式 - 从dist/index.js导入所有带Baidu前缀的组件
//import { BaiduButton, BaiduCard, BaiduModal } from '../../dist/index.js';//在项目中放开这段
import { BaiduButton, BaiduCard, BaiduModal } from '../index.js'; //本地调试组件放开这段
import './App.less';

const App: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const showModal = () => {
    setModalVisible(true);
  };

  const handleOk = () => {
    setModalVisible(false);
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React UI Component Library - 本地调试示例</h1>
        <p>这是一个用于本地调试组件库的示例应用</p>
      </header>

      <main className="app-main">
        {/* Button 组件示例 */}
        <section className="component-section">
          <h2>Button 按钮组件</h2>
          <div className="component-demo">
            <BaiduButton type="primary" onClick={() => console.log('Primary Button Clicked')}>
              主要按钮
            </BaiduButton>
            <BaiduButton type="default" onClick={() => console.log('Default Button Clicked')}>
              默认按钮
            </BaiduButton>
            <BaiduButton type="dashed" onClick={() => console.log('Dashed Button Clicked')}>
              虚线按钮
            </BaiduButton>
            <BaiduButton type="text" onClick={() => console.log('Text Button Clicked')}>
              文字按钮
            </BaiduButton>
            <BaiduButton type="link" onClick={() => console.log('Link Button Clicked')}>
              链接按钮
            </BaiduButton>
          </div>
          <div className="component-demo">
             <BaiduButton size="large">大按钮</BaiduButton>
             <BaiduButton size="middle">中按钮</BaiduButton>
             <BaiduButton size="small">小按钮</BaiduButton>
             <BaiduButton disabled>禁用按钮</BaiduButton>
           </div>
        </section>

        {/* Card 组件示例 */}
        <section className="component-section">
          <h2>Card 卡片组件</h2>
          <div className="card-demo">
             <BaiduCard 
               title="普通卡片" 
               style={{ width: 300 }}
             >
               <p>这是一个普通的卡片内容</p>
               <p>支持各种内容展示</p>
             </BaiduCard>
             
             <BaiduCard 
               title="可悬停卡片" 
               hoverable 
               style={{ width: 300 }}
             >
               <p>鼠标悬停时有阴影效果</p>
               <p>适合交互式展示</p>
             </BaiduCard>
             
             <BaiduCard 
               title="小尺寸卡片" 
               size="small" 
               style={{ width: 300 }}
             >
               <p>小尺寸卡片，内容区域更紧凑</p>
             </BaiduCard>
             
             <BaiduCard 
               title="自定义样式卡片" 
               className="custom-card-primary"
               style={{ width: 300 }}
             >
               <p>使用自定义样式类名</p>
               <p>边框和标题有特殊颜色</p>
             </BaiduCard>
           </div>
        </section>

        {/* Modal 组件示例 */}
        <section className="component-section">
          <h2>Modal 模态框组件</h2>
          <div className="component-demo">
             <BaiduButton type="primary" onClick={showModal}>
               打开模态框
             </BaiduButton>
             
             <BaiduModal
               title="基础模态框"
               open={modalVisible}
               onOk={handleOk}
               onCancel={handleCancel}
             >
               <p>这是一个基础的模态框示例</p>
               <p>支持各种内容展示和交互</p>
               <p>点击确定或取消按钮可以关闭模态框</p>
             </BaiduModal>
           </div>
        </section>

        {/* 组合使用示例 */}
        <section className="component-section">
           <h2>组件组合使用示例</h2>
           <BaiduCard 
           title="功能卡片" 
           hoverable
           style={{ maxWidth: 400 }}
           extra={
             <BaiduButton type="link" size="small">
               更多
             </BaiduButton>
           }
         >
           <p>这是一个包含按钮操作的卡片</p>
           <div style={{ marginTop: 16, textAlign: 'right' }}>
             <BaiduButton type="primary" size="small">
               确认
             </BaiduButton>
             <BaiduButton style={{ marginLeft: 8 }} size="small">
               取消
             </BaiduButton>
           </div>
         </BaiduCard>
         </section>
      </main>

      <footer className="app-footer">
        <p>React UI Component Library - 本地调试环境</p>
      </footer>
    </div>
  );
};

export default App;