import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import AppIcon from '../AppIcon';

afterEach(() => cleanup());

describe('AppIcon — 应用商店图标映射（D-929）', () => {
  it('已知短代码 tb 渲染为字标「淘」，不再裸露内部代码', () => {
    render(<AppIcon icon="tb" />);
    expect(screen.getByText('淘')).toBeTruthy();
    expect(screen.queryByText('tb')).toBeNull();
  });

  it('emoji 图标原样展示', () => {
    render(<AppIcon icon="👥" />);
    expect(screen.getByText('👥')).toBeTruthy();
  });

  it('未知短代码降级为首字符中性字标', () => {
    render(<AppIcon icon="zzz" />);
    expect(screen.getByText('Z')).toBeTruthy();
  });

  it('空图标降级为包裹图标', () => {
    render(<AppIcon icon="" />);
    expect(screen.getByText('📦')).toBeTruthy();
  });
});
