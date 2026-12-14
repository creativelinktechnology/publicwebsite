import React, { useEffect, useState } from 'react';
import './Admin.css';

// Private dashboard for company passwords. The server checks the sign-in on every request.
const call = async (body) => {
    const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error ?? 'The server didn’t answer.'), { status: res.status });
    return data;
};

const date = (value) => (value ? new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'Never');

const statusOf = (code) => {
    if (!code.active) return 'Off';
    return code.expiresAt && new Date(code.expiresAt) <= new Date() ? 'Expired' : 'Active';
};

const Admin = () => {
    const [codes, setCodes] = useState(null); // null means signed out
    const [password, setPassword] = useState('');
    const [company, setCompany] = useState('');
    const [days, setDays] = useState('30');
    const [created, setCreated] = useState(null);
    const [error, setError] = useState('');

    const run = async (body) => {
        setError('');
        try {
            const data = await call(body);
            if (data.codes) setCodes(data.codes);
            return data;
        } catch (err) {
            if (err.status === 401) setCodes(null);
            setError(err.message);
            return null;
        }
    };

    // Stay signed in across reloads while the session cookie lasts.
    useEffect(() => {
        call({ action: 'list' }).then((data) => setCodes(data.codes)).catch(() => {});
    }, []);

    const login = async (e) => {
        e.preventDefault();
        if (await run({ action: 'login', password })) {
            setPassword('');
            await run({ action: 'list' });
        }
    };

    const create = async (e) => {
        e.preventDefault();
        const data = await run({ action: 'create', company, days });
        if (data) {
            setCreated({ company: company.trim(), code: data.created });
            setCompany('');
        }
    };

    const logout = async () => {
        await run({ action: 'logout' });
        setCodes(null);
        setCreated(null);
    };

    if (!codes) {
        return (
            <section className="section admin">
                <form className="wrap admin-login" onSubmit={login}>
                    <h2>Admin</h2>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin password" aria-label="Admin password" autoComplete="current-password" />
                    <button type="submit" className="btn btn-ink">Sign in</button>
                    <p className="admin-error" role="alert">{error}</p>
                </form>
            </section>
        );
    }

    return (
        <section className="section admin" data-clarity-mask="True">
            <div className="wrap">
                <div className="admin-top">
                    <h2>Company passwords</h2>
                    <button type="button" className="text-link" onClick={() => run({ action: 'list' })}>Refresh</button>
                    <button type="button" className="text-link" onClick={logout}>Sign out</button>
                </div>

                <form className="admin-new" onSubmit={create}>
                    <label>
                        Company
                        <input value={company} onChange={(e) => setCompany(e.target.value)} maxLength={80} required />
                    </label>
                    <label>
                        Expires
                        <select value={days} onChange={(e) => setDays(e.target.value)}>
                            <option value="7">In 7 days</option>
                            <option value="30">In 30 days</option>
                            <option value="90">In 90 days</option>
                            <option value="0">Never</option>
                        </select>
                    </label>
                    <button type="submit" className="btn btn-ink">Create password</button>
                </form>
                <p className="admin-error" role="alert">{error}</p>

                {created && (
                    <div className="admin-created" role="status">
                        <p>Password for <strong>{created.company}</strong>. Copy it now, because it can&rsquo;t be shown again.</p>
                        <code>{created.code}</code>
                        <button type="button" className="btn btn-sun" onClick={() => navigator.clipboard.writeText(created.code)}>Copy</button>
                    </div>
                )}

                <div className="admin-table">
                    <table>
                        <thead>
                            <tr><th>Company</th><th>Created</th><th>Times opened</th><th>Last opened</th><th>Expires</th><th>Status</th><th /></tr>
                        </thead>
                        <tbody>
                            {codes.map((c) => (
                                <tr key={c._id}>
                                    <td><strong>{c.company}</strong><small>ends in {c.hint}</small></td>
                                    <td>{date(c.createdAt)}</td>
                                    <td>
                                        {c.opens > 0 ? (
                                            <details>
                                                <summary>{c.opens}</summary>
                                                {[...c.history].reverse().map((t) => <small key={t}>{date(t)}</small>)}
                                            </details>
                                        ) : 0}
                                    </td>
                                    <td>{date(c.lastOpenedAt)}</td>
                                    <td>{c.expiresAt ? date(c.expiresAt) : 'Never'}</td>
                                    <td><span className={`admin-status is-${statusOf(c).toLowerCase()}`}>{statusOf(c)}</span></td>
                                    <td className="admin-actions">
                                        <button type="button" onClick={() => run({ action: 'setActive', id: c._id, active: !c.active })}>
                                            {c.active ? 'Switch off' : 'Switch on'}
                                        </button>
                                        <button type="button" onClick={() => window.confirm(`Delete the password for ${c.company} and its history?`) && run({ action: 'delete', id: c._id })}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {codes.length === 0 && <tr><td colSpan="7">No passwords yet. Create one above.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default Admin;
