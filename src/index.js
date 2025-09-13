import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // 引入 Tailwind 样式（关键，否则样式不生效）
import SmartParkingApp from './SmartParkingApp'; // 引入我们的组件

// 渲染组件到页面
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SmartParkingApp />
  </React.StrictMode>
);