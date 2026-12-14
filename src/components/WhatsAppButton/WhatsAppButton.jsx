import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { company } from '../../data/company';
import './WhatsAppButton.css';

const href = `${company.whatsapp.split('?')[0]}?text=${encodeURIComponent('Hello Creative Link, I have a question.')}`;

// Floating chat button on every page except the admin screen.
const WhatsAppButton = () => {
    if (useLocation().pathname.startsWith('/admin')) return null;

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp">
            <MessageCircle size={32} strokeWidth={1.8} aria-hidden="true" />
            <Phone size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
        </a>
    );
};

export default WhatsAppButton;
