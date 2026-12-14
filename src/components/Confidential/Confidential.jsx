import React, { useEffect, useRef, useState } from 'react';
import { Lock, LockOpen } from 'lucide-react';
import './Confidential.css';
import ProjectCase from '../ProjectCase/ProjectCase';
import { company } from '../../data/company';
import { confidentialWebsites, confidentialSoftware } from '../../data/projects';

// Nothing about the locked projects is in this file: no names, no screens.
// The server sends them only for a valid company password.
const unlock = async (password) => {
    const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()).projects;
};

const request = `${company.whatsapp.split('?')[0]}?text=${encodeURIComponent('Hello Creative Link, I would like to see your confidential work.')}`;

const lockedCount = confidentialWebsites + confidentialSoftware;

const Confidential = () => {
    const [password, setPassword] = useState('');
    const [projects, setProjects] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const section = useRef(null);
    const input = useRef(null);
    const toggled = useRef(false);

    // The page changes height on unlock and lock, so bring the section back into view.
    useEffect(() => {
        if (projects) toggled.current = true;
        if (toggled.current) section.current.scrollIntoView();
    }, [projects]);

    const submit = async (e) => {
        e.preventDefault();
        if (!password) return setError('Enter the password.');
        setBusy(true);
        setError('');
        try {
            setProjects(await unlock(password));
            setPassword('');
        } catch (err) {
            setError({
                401: 'That password didn’t work. Try again.',
                429: 'Too many tries. Wait 15 minutes and try again.',
            }[err.message] ?? 'This isn’t available right now. Message us on WhatsApp.');
        }
        setBusy(false);
    };

    if (projects) {
        return (
            // Keeps the unlocked screens and text out of Microsoft Clarity recordings.
            <section id="confidential" ref={section} className="section confidential" data-clarity-mask="True">
                <div className="wrap">
                    <div className="head">
                        <div>
                            <span className="confidential-state is-open"><LockOpen size={15} aria-hidden="true" /> Unlocked</span>
                            <h2>Confidential work</h2>
                        </div>
                        <p>
                            Shown to you in confidence. Please don&rsquo;t share it.{' '}
                            <button type="button" className="text-link" onClick={() => setProjects(null)}>Lock again</button>
                        </p>
                    </div>
                    {projects.length === 0 && (
                        <p>Your password works, but there are no projects to show yet. <a href={request} className="text-link">Message us on WhatsApp</a></p>
                    )}
                    {projects.map((item) => <ProjectCase key={item.client + item.name} item={item} unlocked />)}
                </div>
            </section>
        );
    }

    return (
        <section id="confidential" ref={section} className="section section-ink confidential">
            <div className="wrap">
                <div className="confidential-story">
                    <span className="confidential-state"><Lock size={15} aria-hidden="true" /> {lockedCount} projects locked</span>
                    <h2>Confidential work<span className="dot" /></h2>
                    <p>Some of the work we do stays private, at our clients&rsquo; request. Enter the password we gave you to see it.</p>
                </div>

                <form className="confidential-gate" onSubmit={submit} noValidate>
                    <div className="confidential-row">
                        <input
                            ref={input}
                            type="password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                            placeholder="Password"
                            aria-label="Password"
                            autoComplete="current-password"
                        />
                        <button type="submit" className="btn btn-sun" disabled={busy}>
                            {busy ? 'Unlocking…' : 'Unlock'}
                        </button>
                    </div>
                    <p className="confidential-error" role="alert">{error}</p>
                    <a href={request} target="_blank" rel="noopener noreferrer">Request access on WhatsApp</a>
                </form>

                <ul className="confidential-cards">
                    {Array.from({ length: lockedCount }, (_, i) => (
                        <li key={i}>
                            <button type="button" onClick={() => input.current.focus()}>
                                <span className="confidential-screen" aria-hidden="true">
                                    <i /><i /><i />
                                    <span className="confidential-lock"><Lock size={20} /></span>
                                </span>
                                <strong>Confidential project</strong>
                                <small>Locked</small>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Confidential;
