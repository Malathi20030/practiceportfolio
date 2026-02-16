import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Proficiencies.css';
import './Contact.css';

const Contact = () => {
    return (
        <div id="contact" className="proficiencies-section">
            <div className="hero-grid">
                <div className="hero-title-col">
                    <h2 className="proficiencies-title">Contact</h2>
                </div>
                <div className="hero-content-col">

                    <a href="mailto:hello@example.com" className="contact-link">
                        <span>Mail</span>
                        <ArrowRight />
                    </a>

                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                        <span>GitHub</span>
                        <ArrowRight />
                    </a>

                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                        <span>LinkedIn</span>
                        <ArrowRight />
                    </a>

                </div>
            </div>
        </div>
    );
};

export default Contact;
