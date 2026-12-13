'use client';

import { useCallback, useEffect, useState } from 'react';

const STATUS_LABEL = { new: 'ახალი', contacted: 'დაკავშირებული', done: 'დასრულებული' };

// Owner-only page: read, update and delete leads. Georgian only on purpose.
export default function AdminView() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const headers = useCallback((pw) => ({ 'Content-Type': 'application/json', 'x-admin-password': pw }), []);

  const load = useCallback(
    async (pw) => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/leads', { headers: headers(pw) });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'შეცდომა');
        setLeads(data);
        setAuthed(true);
        try {
          sessionStorage.setItem('adminPw', pw);
        } catch {}
      } catch (err) {
        setAuthed(false);
        setError(err.message);
        try {
          sessionStorage.removeItem('adminPw');
        } catch {}
      } finally {
        setLoading(false);
      }
    },
    [headers]
  );

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('adminPw');
      if (saved) {
        setPassword(saved);
        load(saved);
      }
    } catch {}
  }, [load]);

  async function setStatus(id, status) {
    try {
      const res = await fetch(`/api/leads/${id}`, { method: 'PUT', headers: headers(password), body: JSON.stringify({ status }) });
      if (!res.ok) throw new Error((await res.json()).error || 'შეცდომა');
      await load(password);
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    if (!window.confirm('დარწმუნებული ხართ, რომ გსურთ წაშლა?')) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: 'DELETE', headers: headers(password) });
      if (!res.ok) throw new Error((await res.json()).error || 'შეცდომა');
      await load(password);
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    setAuthed(false);
    setLeads([]);
    setPassword('');
    try {
      sessionStorage.removeItem('adminPw');
    } catch {}
  }

  return (
    <section className="sec wrap top">
      <h1 className="page-title">განაცხადები</h1>

      {!authed ? (
        <form
          className="card quote-form narrow"
          onSubmit={(e) => {
            e.preventDefault();
            load(password);
          }}
        >
          <label>
            <span>პაროლი</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button className="btn btn-wa" type="submit" disabled={loading}>
            {loading ? 'მოწმდება...' : 'შესვლა'}
          </button>
          {error && <p className="notice error">{error}</p>}
        </form>
      ) : (
        <>
          <div className="row between">
            <p className="sub">სულ: {leads.length}</p>
            <button className="btn btn-ghost" onClick={logout}>
              გასვლა
            </button>
          </div>
          {error && <p className="notice error">{error}</p>}
          {leads.length === 0 ? (
            <p className="note">ჯერ განაცხადები არ არის.</p>
          ) : (
            <ul className="leads">
              {leads.map((lead) => (
                <li key={lead.id} className="card lead">
                  <div className="lead-head">
                    <strong>{lead.name}</strong>
                    <span className={`status ${lead.status}`}>{STATUS_LABEL[lead.status]}</span>
                  </div>
                  <a className="link" href={`tel:${lead.phone}`}>
                    {lead.phone}
                  </a>
                  <p>
                    {lead.businessType} · {lead.package}
                  </p>
                  {lead.message && <p className="msg">{lead.message}</p>}
                  <small>{new Date(lead.createdAt).toLocaleString('ka-GE')}</small>
                  <div className="row">
                    {Object.keys(STATUS_LABEL).map((s) => (
                      <button key={s} className={lead.status === s ? 'btn btn-wa sm' : 'btn btn-ghost sm'} onClick={() => setStatus(lead.id, s)}>
                        {STATUS_LABEL[s]}
                      </button>
                    ))}
                    <button className="btn btn-danger sm" onClick={() => remove(lead.id)}>
                      წაშლა
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
