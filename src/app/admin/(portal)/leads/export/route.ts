import type { NextRequest } from 'next/server';
import { getAdmin } from '@/lib/server/auth/session';
import { exportLeads, parseFilters } from '@/features/leads/service';
import { STATUS_LABELS } from '@/features/leads/labels';

/** Quote a CSV cell and neutralise spreadsheet formula injection. */
function cell(value: unknown): string {
  let text = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return new Response('Unauthorized', { status: 401 });

  const { status, q } = parseFilters(Object.fromEntries(request.nextUrl.searchParams));
  const rows = await exportLeads({ status, q });

  const header = [
    'Received',
    'Status',
    'Name',
    'Phone',
    'Inquiry',
    'Location',
    'Preferred date',
    'Details',
    'Message',
    'Source',
  ];
  const lines = [header.map(cell).join(',')];
  for (const lead of rows) {
    lines.push(
      [
        lead.createdAt.toISOString(),
        STATUS_LABELS[lead.status],
        lead.name,
        lead.phone,
        lead.subject,
        lead.location,
        lead.preferredDate,
        Object.entries(lead.details)
          .map(([k, v]) => `${k}: ${v}`)
          .join('; '),
        lead.message,
        lead.sourcePath,
      ]
        .map(cell)
        .join(','),
    );
  }

  const date = new Date().toISOString().slice(0, 10);
  return new Response(`﻿${lines.join('\r\n')}`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="rebuild-leads-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
