import React from 'react';
import './Proficiencies.css';

const Proficiencies = () => {
    return (
        <div id="proficiencies" className="proficiencies-section">
            <div className="hero-grid"> {/* Reusing hero-grid for consistency */}

                {/* Left Column: Title */}
                <div className="hero-title-col">
                    <h2 className="proficiencies-title">
                        Proficiencies
                    </h2>
                </div>

                {/* Right Column: Content */}
                <div className="hero-content-col">
                    <div className="info-row">
                        <span className="info-label">Skills</span>
                        <div className="info-text">
                            <p>API Design</p>
                            <p>Frontend Architecture</p>
                            <p>Backend Logic</p>
                            <p>UX and Layout</p>
                        </div>
                    </div>

                    <div className="separator"></div>

                    <div className="info-row">
                        <span className="info-label">Tools</span>
                        <div className="info-text">
                            <p>VS Code</p>
                            <p>Figma</p>
                            <p>Postman</p>
                            <p>Notion</p>
                            <p>Swift</p>
                            <p>API</p>
                        </div>
                    </div>

                    <div className="separator"></div>

                    <div className="info-row">
                        <span className="info-label">Tech Stack</span>
                        <div className="info-text">
                            <p>React</p>
                            <p>Next.js</p>
                            <p>Framer Motion</p>
                            <p>Express</p>
                            <p>JavaScript</p>
                            <p>Python</p>
                            <p>SQL</p>
                        </div>
                    </div>

                    <div className="separator"></div>

                    <div className="info-row">
                        <span className="info-label">Spoken Languages</span>
                        <div className="info-text">
                            <p>English</p>
                            <p>German</p>
                            <p>Spanish</p>
                            <p>Chinese</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Proficiencies;
