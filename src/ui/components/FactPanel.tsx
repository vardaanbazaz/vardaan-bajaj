import React from 'react';

export interface FactRow {
  label: string;
  value: string;
}

// Label / value rows between hairlines. No box or background.
export const FactPanel: React.FC<{ rows: FactRow[]; className?: string }> = ({ rows, className = '' }) => (
  <dl className={`m-0 w-full max-w-(--panel-w) divide-y divide-hairline border-y border-hairline ${className}`}>
    {rows.map(({ label, value }) => (
      <div key={label} className="py-2.5 sm:grid sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-4">
        <dt className="font-mono text-date text-muted">{label}</dt>
        <dd className="m-0 text-support text-body">{value}</dd>
      </div>
    ))}
  </dl>
);

export default FactPanel;
