import React from 'react';
import './Badge.css';

const Badge = () => {
    return (
        <div className="badge-container">
            <div className="badge">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0H14V4.66667H7L0 11.6667V0Z" fill="black" />
                    <path d="M7 4.66667H14V9.33333L7 16.3333V4.66667Z" fill="black" fillOpacity="0.5" />
                </svg>
                <span className="badge-text">Made in Framer</span>
            </div>
        </div>
    );
};

export default Badge;
