'use client';

import { useState } from 'react';

const TABS = {
  condition: {
    label: 'Condition',
    rows: [
      ['Exterior & roof', 'Good'],
      ['Wet areas', 'Monitor'],
      ['Electrical', 'Good'],
      ['Security & locks', 'Good'],
    ],
  },
  maintenance: {
    label: 'Maintenance',
    rows: [
      ['AC servicing', 'Scheduled'],
      ['Bathroom seal repair', 'Awaiting approval'],
      ['Garden upkeep', 'Completed'],
      ['Water tank cleaning', 'Scheduled'],
    ],
  },
  tenant: {
    label: 'Tenant',
    rows: [
      ['Occupancy', 'Occupied'],
      ['Open requests', '1'],
      ['Last contact', 'This week'],
      ['Agreement renewal', 'Upcoming'],
    ],
  },
  expenses: {
    label: 'Expenses',
    rows: [
      ['Utilities', 'Recorded'],
      ['Repairs', 'Receipts attached'],
      ['Maintenance charges', 'Recorded'],
      ['Approvals', 'Owner sign-off'],
    ],
  },
} as const;

type TabKey = keyof typeof TABS;

export function OverseasReport() {
  const [tab, setTab] = useState<TabKey>('condition');
  const keys = Object.keys(TABS) as TabKey[];

  return (
    <div className="signature signature--overseas">
      <div className="report">
        <div className="report-head">
          <div>
            <span className="eyebrow">Owner report</span>
            <strong>Villa · Bahria Town Karachi</strong>
          </div>
          <span className="concept-badge">Illustrative concept — not a live portal</span>
        </div>
        <div className="report-tabs" role="tablist" aria-label="Report sections">
          {keys.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={key === tab}
              aria-controls="report-panel"
              onClick={() => setTab(key)}
            >
              {TABS[key].label}
            </button>
          ))}
        </div>
        <dl id="report-panel" role="tabpanel" className="report-rows">
          {TABS[tab].rows.map(([label, status]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd data-status={status}>{status}</dd>
            </div>
          ))}
        </dl>
        <div className="report-photos" aria-hidden="true">
          {['Lounge', 'Kitchen', 'Roof', 'Entrance'].map((room) => (
            <span key={room}>{room}</span>
          ))}
        </div>
      </div>
      <div className="signature-controls">
        <p className="eyebrow">How you stay informed</p>
        <h3>Reports you can act on, wherever you are.</h3>
        <p>
          Today, reports are shared by WhatsApp and email with photographs. This interface shows the
          kind of information each update covers.
        </p>
        <ul className="sign-list">
          <li>Visit date and photographs</li>
          <li>Condition notes by area</li>
          <li>Work completed and work awaiting your approval</li>
          <li>Expenses with receipts</li>
        </ul>
      </div>
    </div>
  );
}
