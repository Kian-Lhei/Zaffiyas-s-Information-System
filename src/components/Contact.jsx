import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title" style={{ color: '#fff' }}>Contact Us</h2>
                <div className="contact-grid">
                    <div className="contact-info">
                        <h3>Visit Us</h3>
                        <div className="contact-info-item">
                            <span>📍</span>
                            <p>[Purok 4, Brgy. Conchu], [Trece Martires], [Cavite]</p>
                        </div>

                        <h3>Call Us</h3>
                        <div className="contact-info-item">
                            <span>📞</span>
                            <p>0935-798-0807</p>
                        </div>

                        <h3>Opening Hours</h3>
                        <div className="contact-info-item">
                            <span>🕒</span>
                            <p>Monday - Sunday: 10:00 AM - 9:00 PM</p>
                        </div>

                        <h3>Follow Us</h3>
                        <div className="contact-info-item">
                            <a href="https://www.facebook.com/profile.php?id=61586847867630" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                                Facebook Page
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
