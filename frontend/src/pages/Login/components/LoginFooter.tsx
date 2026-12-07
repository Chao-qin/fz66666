import React from 'react';
import { t } from '../../../i18n';
import { useAppLanguage } from '../../../i18n/useAppLanguage';
import { BRAND, ICP_QUERY_URL, POLICE_QUERY_URL } from '../../../config/brand';

interface LoginFooterProps {
  year: number;
  buildCommit: string;
  buildTimeText: string;
}

const LoginFooter: React.FC<LoginFooterProps> = ({ year, buildCommit, buildTimeText }) => {
  const { language } = useAppLanguage();

  return (
    <>
      <div className="login-footer">© {year} {t('login.brand', language)}</div>
      <div className="login-footer u-mt-2 u-fs-14" >
        部署版本：{buildCommit} · 构建时间：{buildTimeText}
      </div>
      <div className="login-footer login-filing">
        <div className="login-filing-row">
          <div className="login-filing-item">
            <img loading="lazy" src="/police.png" alt="公安备案图标" className="login-filing-icon" />
            <a href={POLICE_QUERY_URL} target="_blank" rel="noopener noreferrer" className="login-filing-link">
              {BRAND.police}
            </a>
          </div>
          <a href={ICP_QUERY_URL} target="_blank" rel="noopener noreferrer" className="login-filing-link">
            {BRAND.icp}
          </a>
        </div>
      </div>
    </>
  );
};

export default LoginFooter;
