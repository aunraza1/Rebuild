'use client';

import { useState } from 'react';
import { reportTabs } from './report-content';

/** A sample report the visitor can flip through. */
export function ReportPreview() {
  const [activeId, setActiveId] = useState(reportTabs[0].id);

  return (
    <div className="sample-report">
      <div className="sample-report-tabs" role="group" aria-label="Report sections">
        {reportTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={tab.id === activeId}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {reportTabs.map((tab) => (
        <div key={tab.id} className="report-sheet" hidden={tab.id !== activeId}>
          <p className="report-stamp">Sample · illustrative</p>
          <h3>{tab.heading}</h3>
          <ul>
            {tab.rows.map((row) => (
              <li key={row.item}>
                <strong>{row.item}</strong>
                <span>{row.place}</span>
                <em data-level={row.level}>{row.status}</em>
              </li>
            ))}
          </ul>
          <p className="report-foot">{tab.footnote}</p>
        </div>
      ))}
    </div>
  );
}
