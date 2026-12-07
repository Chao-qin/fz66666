import React from 'react';
import { APP_ICON_MAP, APP_LOGO_MAP } from './appStoreConstants';

/**
 * 应用商店图标（D-929）
 *
 * 背景：后端 `t_app_store.app_icon` 对电商平台存的是 `tb/tm/jd/...` 短代码，
 * 早期直接当文本渲染，卡片上出现了「tb」「tm」这种裸代码；顶部「我的已开通应用」
 * 又读的是 MODULE_CONFIG.icon（全为空字符串），因此只剩标题和状态。
 *
 * 展示优先级：官方品牌图（APP_LOGO_MAP） → 彩色字标（APP_ICON_MAP）→ 中性字标 → emoji。
 */

export interface AppIconProps {
  /** 后端 app_icon：短代码（tb/tm/jd…）或 emoji（👥/📊/🏭…） */
  icon?: string;
  /** 图标边长，默认 44 */
  size?: number;
  className?: string;
}

const FALLBACK_EMOJI = '📦';

const AppIcon: React.FC<AppIconProps> = ({ icon, size = 44, className = '' }) => {
  const raw = (icon ?? '').trim();
  const logo = raw ? APP_LOGO_MAP[raw.toLowerCase()] : undefined;

  if (logo) {
    return (
      <img
        className={['app-icon-logo', className].filter(Boolean).join(' ')}
        src={logo}
        width={size}
        height={size}
        alt=""
        loading="lazy"
      />
    );
  }

  const preset = raw ? APP_ICON_MAP[raw.toLowerCase()] : undefined;

  if (preset) {
    return (
      <span
        className={['app-icon-badge', className].filter(Boolean).join(' ')}
        style={{
          width: size,
          height: size,
          backgroundColor: preset.color,
          fontSize: Math.max(14, Math.round(size * 0.42)),
        }}
        aria-hidden="true"
      >
        {preset.label}
      </span>
    );
  }

  // 未知的短代码：取首字符做中性字标，绝不把 tb/tm 这类内部代码直接暴露给用户
  if (raw && /^[a-z0-9_-]{1,12}$/i.test(raw)) {
    return (
      <span
        className={['app-icon-badge', 'app-icon-badge-neutral', className].filter(Boolean).join(' ')}
        style={{
          width: size,
          height: size,
          fontSize: Math.max(14, Math.round(size * 0.42)),
        }}
        aria-hidden="true"
      >
        {raw[0].toUpperCase()}
      </span>
    );
  }

  return (
    <span
      className={['app-icon-emoji', className].filter(Boolean).join(' ')}
      style={{ fontSize: Math.round(size * 0.62) }}
      aria-hidden="true"
    >
      {raw || FALLBACK_EMOJI}
    </span>
  );
};

export default AppIcon;
