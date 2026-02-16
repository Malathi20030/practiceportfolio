import React from 'react';
import './Proficiencies.css';
import './Work.css';

const Education = () => {
    return (
        <div id="education" className="proficiencies-section">
            <div className="hero-grid">
                <div className="hero-title-col">
                    <h2 className="proficiencies-title">Education</h2>
                </div>
                <div className="hero-content-col">

                    {/* Item 1 */}
                    <div className="work-item">
                        <h3 className="work-title">MSc in Computer Science</h3>
                        <div className="work-meta">
                            <span>📅 2016 - 2017</span>
                            <span>🎓 UVA</span>
                            <span>📍 Amsterdam</span>
                        </div>
                        <p className="work-desc">
                            In my thesis, I developed a class method for data transferring between big-sized operating systems.
                        </p>
                    </div>

                    <div className="separator" style={{ marginBottom: '2rem' }}></div>

                    {/* Item 2 */}
                    <div className="work-item">
                        <h3 className="work-title">BSc in Computer Science</h3>
                        <div className="work-meta">
                            <span>📅 2013 - 2016</span>
                            <span>🎓 UVA</span>
                            <span>📍 Amsterdam</span>
                        </div>
                        <p className="work-desc">
                            The bachelor told me everything about the fundamentals of computer science.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Education;
