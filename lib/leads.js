// In-memory leads store (survives hot reloads via globalThis).
// On Vercel it resets on cold starts; swap for a real database when you need persistence.

const g = globalThis;
if (!g.__dsLeads) {
  g.__dsLeads = [];
  g.__dsNextLeadId = 1;
  g.__dsRate = new Map();
}

export const STATUSES = ['new', 'contacted', 'done'];

export const listLeads = () => [...g.__dsLeads].reverse();

export function createLead(data) {
  const lead = { id: g.__dsNextLeadId++, status: 'new', createdAt: new Date().toISOString(), ...data };
  g.__dsLeads.push(lead);
  return lead;
}

export function updateLead(id, patch) {
  const lead = g.__dsLeads.find((l) => l.id === Number(id));
  if (!lead) return null;
  Object.assign(lead, patch);
  return lead;
}

export function deleteLead(id) {
  const i = g.__dsLeads.findIndex((l) => l.id === Number(id));
  if (i === -1) return false;
  g.__dsLeads.splice(i, 1);
  return true;
}

// Allow at most 5 submissions per IP per 10 minutes.
export function tooManyRequests(ip) {
  const now = Date.now();
  const recent = (g.__dsRate.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    g.__dsRate.set(ip, recent);
    return true;
  }
  recent.push(now);
  g.__dsRate.set(ip, recent);
  return false;
}

// Validates a lead payload. Returns { data } or { error }.
export function parseLead(body) {
  if (!body || typeof body !== 'object') return { error: 'invalid' };
  if (body.website) return { error: 'spam' }; // honeypot field
  const name = String(body.name ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const businessType = String(body.businessType ?? '').trim().slice(0, 80);
  const pkg = String(body.package ?? '').trim().slice(0, 120);
  const message = String(body.message ?? '').trim().slice(0, 1000);

  if (name.length < 2 || name.length > 80) return { error: 'name' };
  if (!/^[+\d][\d\s()-]{6,20}$/.test(phone)) return { error: 'phone' };
  return { data: { name, phone, businessType, package: pkg, message } };
}
