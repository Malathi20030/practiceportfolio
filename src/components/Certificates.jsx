import React from 'react';
import './Proficiencies.css';
import './Work.css';

const Certificates = () => {
    return (
        <div id="certificates" className="proficiencies-section">
            <div className="hero-grid">
                <div className="hero-title-col">
                    <h2 className="proficiencies-title">Certificates</h2>
                </div>
                <div className="hero-content-col">

                    {/* Item 1 */}
                    <div className="work-item">
                        <h3 className="work-title">Certified Cloud Practitioner</h3>
                        <div className="work-meta">
                            <span>2019 at Cambridge</span>
                        </div>
                    </div>

                    <div className="separator" style={{ marginBottom: '2rem' }}></div>

                    {/* Item 2 */}
                    <div className="work-item">
                        <h3 className="work-title">IBM Coding</h3>
                        <div className="work-meta">
                            <span>2016 at IBM</span>
                        </div>
                    </div>

                    <div className="separator" style={{ marginBottom: '2rem' }}></div>

                    {/* Item 3 */}
                    <div className="work-item">
                        <h3 className="work-title">Coding for Dashboards</h3>
                        <div className="work-meta">
                            <span>2018 at OneTech</span>
                        </div>
                    </div>
                    <div className="separator" style={{ marginBottom: '2rem' }}></div>

                </div>
            </div>
        </div>
    );
};

export default Certificates;
