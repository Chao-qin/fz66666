/**
 * 品牌与合规信息（D-928）
 *
 * 本项目 fork 自其他项目后，以下信息必须替换为你方自有信息：
 * - company / icp / police：公司主体与备案号
 * - email / domain：客服邮箱与主域名
 *
 * ⚠️ 当前值为占位符，不代表任何真实公司、备案号或域名。
 *    正式上线前请全部替换，否则属于使用他人资质/信息。
 */
export const BRAND = {
  /** 中文品牌名 */
  name: '织云智造',
  /** 英文品牌名 */
  nameEn: 'Zhiyun MES',
  /** AI 助手名 */
  assistantName: '小织',
  /** AI 助手英文名 */
  assistantNameEn: 'Xiaozhi',
  /** 公司主体（占位符） */
  company: '（公司名称待填）',
  /** ICP 备案号（占位符） */
  icp: 'ICP备XXXXXXXX号-1',
  /** 公网安备号（占位符） */
  police: '公网安备XXXXXXXXXXXXXX号',
  /** 客服邮箱（占位符） */
  email: 'support@your-domain.com',
  /** 主域名（占位符） */
  domain: 'your-domain.com',
} as const;

/** 工信部备案查询入口 */
export const ICP_QUERY_URL = 'https://beian.miit.gov.cn/';
/** 公安部备案查询入口（未填编号时使用通用入口） */
export const POLICE_QUERY_URL = 'https://beian.mps.gov.cn/';
