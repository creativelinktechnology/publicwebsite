import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, lead, children }) => (
    <header className="page-header">
        <div className="wrap page-header-grid">
            <h1>
                {title}
                <span className="dot" />
            </h1>
            <div className="page-header-side">
                <p>{lead}</p>
                {children}
            </div>
        </div>
        <div className="stripes" aria-hidden="true" />
    </header>
);

export default PageHeader;
