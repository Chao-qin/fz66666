export interface AppStoreItem {
  id: number;
  appCode: string;
  appName: string;
  appIcon: string;
  appDesc: string;
  category: string;
  priceType: string;
  priceMonthly: number;
  priceYearly: number;
  priceOnce: number;
  isHot: boolean;
  isNew: boolean;
  features: string[];
  trialDays: number;
}

export interface OrderForm {
  subscriptionType: 'TRIAL' | 'MONTHLY' | 'YEARLY' | 'PERPETUAL';
  userCount: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  companyName: string;
  invoiceRequired: boolean;
  invoiceTitle?: string;
  invoiceTaxNo?: string;
}

export const EC_PLATFORM_MAP: Record<string, { code: string; label: string; extraHint: string }> = {
  EC_TAOBAO:      { code: 'TAOBAO',      label: '淘宝',    extraHint: '' },
  EC_TMALL:       { code: 'TMALL',       label: '天猫',    extraHint: '' },
  EC_JD:          { code: 'JD',          label: '京东',    extraHint: '' },
  EC_DOUYIN:      { code: 'DOUYIN',      label: '抖音',    extraHint: '' },
  EC_PINDUODUO:   { code: 'PINDUODUO',   label: '拼多多',  extraHint: '' },
  EC_XIAOHONGSHU: { code: 'XIAOHONGSHU', label: '小红书',  extraHint: '' },
  EC_WECHAT_SHOP: { code: 'WECHAT_SHOP', label: '微信小店', extraHint: '' },
  EC_SHOPIFY:     { code: 'SHOPIFY',     label: 'Shopify', extraHint: '店铺域名，如 mystore.myshopify.com' },
  EC_JST:         { code: 'JST',         label: '聚水潭',  extraHint: '聚水潭开放平台AppKey/AppSecret' },
  EC_SHEIN:       { code: 'SHEIN',       label: '希音',    extraHint: '希音开放平台API密钥' },
};

export const MODULE_CONFIG: Record<string, { icon: string; color: string; urlHint: string }> = {
  ORDER_SYNC:       { icon: '', color: 'var(--color-primary)', urlHint: '如: https://your-erp.com/api/order-callback' },
  QUALITY_FEEDBACK: { icon: '', color: 'var(--color-success)', urlHint: '如: https://your-system.com/webhook/quality' },
  LOGISTICS_SYNC:   { icon: '', color: 'var(--color-info)',    urlHint: '如: https://your-system.com/webhook/logistics' },
  PAYMENT_SYNC:     { icon: '', color: 'var(--color-warning)', urlHint: '如: https://your-finance.com/api/payment' },
  EC_TAOBAO:      { icon: '', color: 'var(--color-orange-500)', urlHint: '如: https://your-system.com/webhook/taobao' },
  EC_TMALL:       { icon: '', color: 'var(--color-red-700)', urlHint: '如: https://your-system.com/webhook/tmall' },
  EC_JD:          { icon: '', color: 'var(--color-red-600)', urlHint: '如: https://your-system.com/webhook/jd' },
  EC_DOUYIN:      { icon: '', color: 'var(--color-dark-bg)', urlHint: '如: https://your-system.com/webhook/douyin' },
  EC_PINDUODUO:   { icon: '', color: 'var(--color-red-600)', urlHint: '如: https://your-system.com/webhook/pdd' },
  EC_XIAOHONGSHU: { icon: '', color: 'var(--color-red-500)', urlHint: '如: https://your-system.com/webhook/xiaohongshu' },
  EC_WECHAT_SHOP: { icon: '', color: 'var(--color-emerald-500)', urlHint: '如: https://your-system.com/webhook/wechat-shop' },
  EC_SHOPIFY:     { icon: '', color: 'var(--color-primary)', urlHint: '如: https://your-system.com/webhook/shopify' },
  EC_JST:      { icon: '', color: 'var(--color-orange-600)', urlHint: '如: https://your-system.com/webhook/jst' },
  EC_SHEIN:    { icon: '', color: 'var(--color-coral)', urlHint: '如: https://your-system.com/webhook/shein' },
  CRM_MODULE:  { icon: '', color: 'var(--color-primary)', urlHint: '' },
  FINANCE_TAX: { icon: '', color: 'var(--color-success)', urlHint: '' },
  PROCUREMENT: { icon: '', color: 'var(--color-warning)', urlHint: '' },
};

/**
 * D-929：`t_app_store.app_icon` 短代码 → 官方品牌图标（本地静态资源）。
 * 图标取自各平台在应用商店（App Store / Google Play / 小米应用商店）发布的
 * 512×512 应用图标，仅用于识别第三方平台；已裁掉季节促销（如 12.12）横幅。
 */
export const APP_LOGO_MAP: Record<string, string> = {
  tb:    '/brand/apps/taobao.png',
  tm:    '/brand/apps/tmall.png',
  jd:    '/brand/apps/jd.png',
  dy:    '/brand/apps/douyin.png',
  pdd:   '/brand/apps/pinduoduo.png',
  xhs:   '/brand/apps/xiaohongshu.png',
  wx:    '/brand/apps/wechat.png',
  sf:    '/brand/apps/shopify.png',
};

/**
 * D-929：短代码 → 彩色字标，作为没有品牌图资源时的兜底。
 */
export const APP_ICON_MAP: Record<string, { label: string; color: string }> = {
  tb:    { label: '淘', color: '#FF5000' },
  tm:    { label: '天', color: '#FF0036' },
  jd:    { label: '京', color: '#E1251B' },
  dy:    { label: '抖', color: '#111111' },
  pdd:   { label: '拼', color: '#E02E24' },
  xhs:   { label: '红', color: '#FF2442' },
  wx:    { label: '微', color: '#07C160' },
  sf:    { label: 'S',  color: '#7AB55C' },
  jst:   { label: '聚', color: '#FF6A00' },
  shein: { label: '希', color: '#111111' },
};

export const CATEGORY_LABEL_MAP: Record<string, string> = {
  ECOMMERCE: '电商对接',
  CRM: '客户管理',
  FINANCE: '财务',
  SUPPLY_CHAIN: '供应链',
  CORE: '核心对接',
  PRODUCTION: '生产管理',
  WAREHOUSE: '成品管理',
};

export const isEcApp = (appCode: string) => !!EC_PLATFORM_MAP[appCode];

export const parseFeatures = (features: any): string[] => {
  if (Array.isArray(features)) return features;
  if (typeof features === 'string') {
    try {
      const parsed = JSON.parse(features);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      if (features.includes(',')) return features.split(',').map((s: string) => s.trim()).filter(Boolean);
      if (features.trim()) return [features];
    }
  }
  return [];
};
