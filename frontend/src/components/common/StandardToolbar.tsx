import React from 'react';
import './StandardToolbar.css';

export interface StandardToolbarProps {
  left: React.ReactNode;
  right?: React.ReactNode;
}

const StandardToolbar: React.FC<StandardToolbarProps> = ({ left, right }) => {
  return (
    <div className="standard-toolbar">
      <div className="standard-toolbar-left">{left}</div>
      {right ? (
        // 直接渲染：调用方常传 <>多个按钮</> 片段，AntD Space 会把整个片段当成
        // 单个子项 → 内部按钮之间拿不到 gap，表现为按钮贴在一起/边框重叠。
        // 间距统一交给 .standard-toolbar-right 的 flex gap 处理。
        <div className="standard-toolbar-right">{right}</div>
      ) : null}
    </div>
  );
};

export default StandardToolbar;
