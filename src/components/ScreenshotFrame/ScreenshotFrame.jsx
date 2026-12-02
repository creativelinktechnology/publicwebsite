import React from 'react';
import './ScreenshotFrame.css';
import { ImageIcon } from 'lucide-react';

// A browser-style frame. Shows the screenshot when `image` is set,
// otherwise an empty slot ready for one.
const ScreenshotFrame = ({ image, alt, address }) => (
    <div className="shot-frame">
        <div className="shot-bar">
            <span className="shot-dot" />
            <span className="shot-dot" />
            <span className="shot-dot" />
            {address && <span className="shot-address">{address}</span>}
        </div>
        <div className="shot-body">
            {image ? (
                <img src={image} alt={alt} loading="lazy" />
            ) : (
                <div className="shot-empty">
                    <ImageIcon size={28} strokeWidth={1.5} />
                    <span>Screenshot</span>
                </div>
            )}
        </div>
    </div>
);

export default ScreenshotFrame;
