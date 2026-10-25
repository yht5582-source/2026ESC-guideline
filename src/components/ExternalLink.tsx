import type { ReactNode } from 'react';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

// 外部連結一律另開視窗，並明確告知使用者將離開本站。
export default function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer noopener">
      {children}
      <svg className="external-icon" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14">
        <path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="visually-hidden">（另開新視窗，離開本站）</span>
    </a>
  );
}
