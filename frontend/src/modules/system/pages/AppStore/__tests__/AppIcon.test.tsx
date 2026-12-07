import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import AppIcon from '../AppIcon';

afterEach(() => cleanup());

describe('AppIcon — 应用商店图标映射（D-929）', () => {
  it('已知短代码 tb 渲染为官方品牌图，不再裸露内部代码', () => {
    const { container } = render(<AppIcon icon="tb" />);
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/brand/apps/taobao.png');
    expect(screen.queryByText('tb')).toBeNull();
  });

  it('每个电商短代码都能命中本地品牌图资源', () => {
    const expected: Record<string, string> = {
      tb: 'taobao', tm: 'tmall', jd: 'jd', dy: 'douyin',
      pdd: 'pinduoduo', xhs: 'xiaohongshu', wx: 'wechat', sf: 'shopify',
    };
    for (const [code, file] of Object.entries(expected)) {
      const { container, unmount } = render(<AppIcon icon={code} />);
      expect(container.querySelector('img')?.getAttribute('src')).toBe(`/brand/apps/${file}.png`);
      unmount();
    }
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
