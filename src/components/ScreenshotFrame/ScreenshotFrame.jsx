import React from 'react';
import './ScreenshotFrame.css';

const ScreenshotFrame = ({ image, alt, address }) => (
    <div className="shot">
        <div className="shot-bar">
            <i /><i /><i />
            {address && <span>{address}</span>}
        </div>
        <div className="shot-body">
            {image ? (
                <img src={image} alt={alt} width="1280" height="800" loading="lazy" decoding="async" />
            ) : (
                <div className="shot-empty">{alt}</div>
            )}
        </div>
    </div>
);

export default ScreenshotFrame;
