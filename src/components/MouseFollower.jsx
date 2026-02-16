
import React, { useEffect, useState } from 'react';
import './MouseFollower.css';

const MouseFollower = () => {
    const followerRef = React.useRef(null);
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isVisible) setIsVisible(true);

            if (followerRef.current) {
                // Use transform instead of left/top for better performance (GPU acceleration)
                followerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isVisible]);

    if (!isVisible) return null; // Initially hidden until mouse moves

    return (
        <div
            ref={followerRef}
            className="mouse-follower"
            // Start centered on initial render (if visible) or wait for move
            style={{ left: 0, top: 0 }}
        />
    );
};

export default MouseFollower;
