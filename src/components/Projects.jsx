import React from 'react';
import './Proficiencies.css';

const Projects = () => {
    return (
        <div id="projects" className="proficiencies-section">
            <div className="hero-grid">
                <div className="hero-title-col">
                    <h2 className="proficiencies-title">Projects</h2>
                </div>
                <div className="hero-content-col">
                    <div className="info-row">
                        <span className="info-label">Recent</span>
                        <div className="info-text">
                            <p>Portfolio Website</p>
                            <p>E-commerce Platform</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
