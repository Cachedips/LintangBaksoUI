
import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function PageHeader({
  title,
  description,
  action,
}: PageHeaderProps) {
  return (
    <div className="sales-page-header">
      <div>
        <h2 className="sales-page-title">{title}</h2>
        <p className="sales-page-description">{description}</p>
      </div>

      {action && (
        <div className="sales-page-header-action">{action}</div>
      )}
    </div>
  );
}
