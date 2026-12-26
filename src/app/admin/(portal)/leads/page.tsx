import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { DeleteLeadButton } from '@/features/admin/shell/delete-lead-button';
import { FilterView } from '@/features/admin/shell/filter-view';
import { requireAdmin } from '@/lib/server/auth/session';
import { LEAD_STATUSES } from '@/lib/server/db/schema';
import {
  listLeads,
  PAGE_SIZE,
  parseFilters,
  statusCounts,
  type LeadFilters,
} from '@/features/leads/service';
import { formatDate, STATUS_LABELS } from '@/features/leads/labels';

export const metadata: Metadata = { title: 'Leads' };

export default function LeadsPage({ searchParams }: PageProps<'/admin/leads'>) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading leads…</p>}>
      <Leads searchParams={searchParams} />
    </Suspense>
  );
}

function query(filters: Partial<LeadFilters>) {
  const params = new URLSearchParams();
  if (filters.status) params.set('status', filters.status);
  if (filters.q) params.set('q', filters.q);
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));
  const text = params.toString();
  return text ? `?${text}` : '';
}

async function Leads({
  searchParams,
}: {
  searchParams: PageProps<'/admin/leads'>['searchParams'];
}) {
  await requireAdmin();
  const filters = parseFilters(await searchParams);
  const [{ rows, total }, counts] = await Promise.all([listLeads(filters), statusCounts()]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const all = Object.values(counts).reduce((sum, n) => sum + n, 0);

  return (
    <>
      <main className="admin-main">
        <div className="admin-head">
          <div>
            <h1>Leads</h1>
            <p>
              {total} {total === 1 ? 'lead' : 'leads'}{' '}
              {filters.status || filters.q ? 'match your filters' : 'in total'}
            </p>
          </div>
          <a
            className="button button--primary"
            href={`/admin/leads/export${query({ status: filters.status, q: filters.q })}`}
          >
            Export CSV
          </a>
        </div>

        <FilterView
          tabs={[
            {
              href: `/admin/leads${query({ q: filters.q })}`,
              label: 'All',
              count: all,
              active: !filters.status,
            },
            ...LEAD_STATUSES.map((status) => ({
              href: `/admin/leads${query({ status, q: filters.q })}`,
              label: STATUS_LABELS[status],
              count: counts[status],
              active: filters.status === status,
            })),
          ]}
        >
          <form className="admin-search" role="search">
            {filters.status ? <input type="hidden" name="status" value={filters.status} /> : null}
            <label className="sr-only" htmlFor="lead-search">
              Search leads
            </label>
            <input
              id="lead-search"
              name="q"
              type="search"
              defaultValue={filters.q}
              placeholder="Search name, phone, service or location"
            />
            <button className="button" type="submit">
              Search
            </button>
          </form>

          {rows.length === 0 ? (
            <p className="admin-empty">
              {all === 0
                ? 'No leads yet. Inquiries from the website will appear here.'
                : 'No leads match these filters.'}
            </p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Received</th>
                    <th scope="col">Name</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Inquiry</th>
                    <th scope="col">Location</th>
                    <th scope="col">Status</th>
                    <th scope="col">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((lead) => (
                    <tr key={lead.id}>
                      <td>{formatDate(lead.createdAt)}</td>
                      <td>
                        <Link href={`/admin/leads/${lead.id}`}>{lead.name}</Link>
                      </td>
                      <td>{lead.phone}</td>
                      <td>{lead.subject}</td>
                      <td>{lead.location ?? '—'}</td>
                      <td>
                        <span className="admin-status" data-status={lead.status}>
                          {STATUS_LABELS[lead.status]}
                        </span>
                      </td>
                      <td>
                        <DeleteLeadButton id={lead.id} name={lead.name} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pages > 1 ? (
            <nav className="admin-pager" aria-label="Pagination">
              {filters.page > 1 ? (
                <Link href={`/admin/leads${query({ ...filters, page: filters.page - 1 })}`}>
                  ← Previous
                </Link>
              ) : (
                <span />
              )}
              <span>
                Page {filters.page} of {pages}
              </span>
              {filters.page < pages ? (
                <Link href={`/admin/leads${query({ ...filters, page: filters.page + 1 })}`}>
                  Next →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          ) : null}
        </FilterView>
      </main>
    </>
  );
}
