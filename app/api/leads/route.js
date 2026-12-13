import { listLeads, createLead, parseLead, tooManyRequests } from '@/lib/leads';
import { checkAdmin, adminError } from '@/lib/admin';

// READ (admin only)
export async function GET(request) {
  const auth = checkAdmin(request);
  if (auth !== 'ok') return adminError(auth);
  return Response.json(listLeads());
}

// CREATE (public contact form)
export async function POST(request) {
  const ip = (request.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
  if (tooManyRequests(ip)) return Response.json({ error: 'too_many' }, { status: 429 });

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }
  const { data, error } = parseLead(body);
  if (error === 'spam') return Response.json({ ok: true }, { status: 201 }); // silently ignore bots
  if (error) return Response.json({ error }, { status: 400 });

  const lead = createLead(data);
  return Response.json({ ok: true, id: lead.id }, { status: 201 });
}
