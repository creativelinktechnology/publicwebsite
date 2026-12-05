import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Contact.css';
import PageHeader from '../components/ui/PageHeader';
import { company } from '../data/company';

const channels = [
    { label: 'Call us', value: company.phone, href: company.tel },
    { label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { label: 'Visit the office', value: company.address, href: company.map, external: true },
    { label: 'Facebook', value: '@creativelinkpvtltd', href: company.facebook, external: true },
];

const Contact = () => (
    <>
        <PageHeader title="Get in touch" lead="Talk to our IT team in Kathmandu about your software, website or mobile app." />

        <section className="section">
            <ul className="wrap channels">
                {channels.map((c) => (
                    <li key={c.label}>
                        <a href={c.href} {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}>
                            <span>{c.label}</span>
                            <strong>{c.value}</strong>
                            <ArrowUpRight size={28} aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    </>
);

export default Contact;
