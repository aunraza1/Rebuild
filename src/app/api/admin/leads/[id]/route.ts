import { idSchema, leadStatusSchema } from '@/features/admin/schema';
import { deleteLead, getLead, setLeadStatus } from '@/features/leads/service';
import { getAdmin } from '@/lib/server/auth/session';
import { apiError, fieldErrors, json, readJson } from '@/lib/server/http';

/** Update a lead's status. */
export async function PATCH(request: Request, { params }: RouteContext<'/api/admin/leads/[id]'>) {
  if (!(await getAdmin())) return apiError(401, 'Please sign in again.');
  const { id } = await params;
  if (!idSchema.safeParse(id).success) return apiError(404, 'Lead not found.');

  const body = await readJson(request);
  if (body instanceof Response) return body;
  const parsed = leadStatusSchema.safeParse(body);
  if (!parsed.success) return apiError(422, 'Choose a valid status.', fieldErrors(parsed.error));

  if (!(await getLead(id))) return apiError(404, 'Lead not found.');
  await setLeadStatus(id, parsed.data.status);
  return json({ ok: true, status: parsed.data.status });
}

/** Permanently delete a lead. */
export async function DELETE(request: Request, { params }: RouteContext<'/api/admin/leads/[id]'>) {
  if (!(await getAdmin())) return apiError(401, 'Please sign in again.');
  const { id } = await params;
  if (!idSchema.safeParse(id).success) return apiError(404, 'Lead not found.');

  // Same origin and JSON checks as the other mutations.
  const body = await readJson(request);
  if (body instanceof Response) return body;

  if (!(await deleteLead(id))) return apiError(404, 'Lead not found.');
  return json({ ok: true });
}
