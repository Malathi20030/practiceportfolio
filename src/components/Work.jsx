import React from 'react';
import './Proficiencies.css';
import './Work.css';

const Work = () => {
    return (
        <div id="work" className="proficiencies-section">
            <div className="hero-grid">
                <div className="hero-title-col">
                    <h2 className="proficiencies-title">Work</h2>
                </div>
                <div className="hero-content-col">

                    {/* Item 1 */}
                    <div className="work-item">
                        <h3 className="work-title">Full Stack Developer</h3>
                        <div className="work-meta">
                            <span>📅 2022 - Now</span>
                            <span>🏢 LuminoTech</span>
                            <span>📍 Berlin</span>
                        </div>
                        <p className="work-desc">
                            At LuminoTech, I strengthened my foundation in algorithms, data structures, and software engineering.
                        </p>
                    </div>

                    <div className="separator" style={{ marginBottom: '2rem' }}></div>

                    {/* Item 2 */}
                    <div className="work-item">
                        <h3 className="work-title">Junior Developer</h3>
                        <div className="work-meta">
                            <span>📅 2017 - 2019</span>
                            <span>🔦 Torch</span>
                            <span>📍 Tokyo</span>
                        </div>
                        <p className="work-desc">
                            Supported front-end back-end developer on client projects and internal tools, gaining hands-on coding experience in real-world environments.
                        </p>
                    </div>

                    <div className="separator" style={{ marginBottom: '2rem' }}></div>

                    {/* Item 3 */}
                    <div className="work-item">
                        <h3 className="work-title">Internship</h3>
                        <div className="work-meta">
                            <span>📅 2016 - 2017</span>
                            <span>☁️ Cloud</span>
                            <span>📍 Berlin</span>
                        </div>
                        <p className="work-desc">
                            Assisted in developing cloud-based features and automation tools while learning agile workflows and DevOps practices.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Work;
