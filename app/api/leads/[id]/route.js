import { updateLead, deleteLead, STATUSES } from '@/lib/leads';
import { checkAdmin, adminError } from '@/lib/admin';

// UPDATE the status of a lead (admin only)
export async function PUT(request, { params }) {
  const auth = checkAdmin(request);
  if (auth !== 'ok') return adminError(auth);

  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }
  if (!STATUSES.includes(body?.status)) return Response.json({ error: 'არასწორი სტატუსი' }, { status: 400 });

  const lead = updateLead(id, { status: body.status });
  if (!lead) return Response.json({ error: 'ვერ მოიძებნა' }, { status: 404 });
  return Response.json(lead);
}

// DELETE a lead (admin only)
export async function DELETE(request, { params }) {
  const auth = checkAdmin(request);
  if (auth !== 'ok') return adminError(auth);

  const { id } = await params;
  if (!deleteLead(id)) return Response.json({ error: 'ვერ მოიძებნა' }, { status: 404 });
  return Response.json({ deleted: true });
}
