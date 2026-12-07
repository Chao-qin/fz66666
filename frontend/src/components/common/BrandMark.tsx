import React from 'react';
import styles from './BrandMark.module.css';

/**
 * 品牌极简标（织云智造，D-928）
 *
 * <p>图形取「织梭 + 经纬线」：白色织梭斜穿两条纱线，表达服装制造与供应链。
 * 使用纯色（品牌蓝 + 白），符合设计系统「禁止渐变」的要求。
 *
 * <p><b>分档规则（全站统一，不允许各自发挥）</b>：
 * <table border="1">
 *   <tr><th>尺寸</th><th>用什么</th><th>典型场景</th></tr>
 *   <tr><td>&lt; 32px</td><td>BrandMark（本组件）</td><td>按钮内联、表格行内</td></tr>
 *   <tr><td>&ge; 32px</td><td>AI 吉祥物</td><td>卡片、内容区、全屏</td></tr>
 * </table>
 *
 * <p>日常直接用 {@link BrandLoader} 即可，它会按 size 自动选型。
 */

export type BrandMarkSize = 16 | 18 | 20 | 24 | 28;

export interface BrandMarkProps {
  /** 像素尺寸。默认 20 —— 表格/列表行内的常用值 */
  size?: BrandMarkSize | number;
  /** 放在品牌色/深色底上时置 true，反转为白色标记 */
  onColor?: boolean;
  /** 无障碍文案。传 false 表示纯装饰（如紧跟已有文字） */
  label?: string | false;
  className?: string;
  style?: React.CSSProperties;
}

const BrandMark: React.FC<BrandMarkProps> = ({
  size = 20,
  onColor = false,
  label = '加载中',
  className = '',
  style,
}) => (
  <span
    className={[styles.mark, onColor ? styles.onColor : '', className].filter(Boolean).join(' ')}
    style={{ width: size, height: size, ...style }}
    role={label === false ? 'presentation' : 'status'}
    aria-label={label === false ? undefined : label}
    aria-live={label === false ? undefined : 'polite'}
    data-testid="brand-mark"
  >
    <svg className={styles.svg} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {!onColor && <rect className={styles.bg} width="64" height="64" rx="14" />}
      <g className={styles.threads}>
        <path d="M12 43h22" />
        <path d="M12 51h30" />
      </g>
      <path
        className={styles.shuttle}
        d="M14 36 L36 14 Q40 10 45 12 Q50 14 48 20 L26 50 Q22 55 17 52 Q12 49 14 43 Z"
      />
      <path className={styles.slit} d="M24 38 L38 24" />
    </svg>
  </span>
);

export default BrandMark;
