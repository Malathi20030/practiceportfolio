import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <div id="home" className="hero-section">
            <div className="hero-grid">
                {/* Left Column: Title */}
                <div className="hero-title-col">
                    <h1 className="hero-title">
                        Jake Smith
                    </h1>
                </div>

                {/* Right Column: Content */}
                <div className="hero-content-col">

                    {/* Profile Image with Grid */}
                    <div className="image-wrapper">
                        {/* Use the global bg-grid-pattern class */}
                        <div className="bg-grid-pattern image-grid-bg"></div>
                        <div className="profile-image-container">
                            <img
                                src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=400&auto=format&fit=crop"
                                alt="Profile"
                                className="profile-image"
                            />
                        </div>
                    </div>

                    {/* Info Block */}
                    <div className="info-row">
                        <span className="info-label">About</span>
                        <div className="info-text">
                            <p>Full Stack Developer</p>
                            <p>Based in Berlin</p>
                            <p>5+ Years Experience</p>
                            <p className="text-highlight">Open to Work</p>
                        </div>
                    </div>

                    {/* Separator */}
                    <div className="separator"></div>

                    {/* Bio Block */}
                    <div className="info-row">
                        <span className="info-label"></span> {/* Spacer or could be empty */}
                        <p className="info-text">
                            When I’m not coding, you’ll find me on the tennis court, gaming, or sharing a good meal with friends.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Hero;
