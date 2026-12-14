import React from 'react';
import { ArrowUpRight, LockOpen } from 'lucide-react';
import ScreenshotFrame from '../ScreenshotFrame/ScreenshotFrame';

// One software project. Styled by .case in pages/Portfolio.css.
const ProjectCase = ({ item, unlocked }) => (
    <article className="case">
        <div className="case-shot">
            <ScreenshotFrame image={item.image} alt={`${item.name} for ${item.client}`} />
        </div>
        <div className="case-info">
            {unlocked && <span className="case-unlocked"><LockOpen size={13} aria-hidden="true" /> Unlocked</span>}
            <span className="case-client">{item.client}</span>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <ul>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            {item.url && (
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-link">
                    Learn more <ArrowUpRight size={16} />
                </a>
            )}
        </div>
    </article>
);

export default ProjectCase;
