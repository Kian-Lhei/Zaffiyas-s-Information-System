import React from 'react';
import aboutImg from '../assets/About.png';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Us</h2>
                <div className="about-content">
                    <div className="about-image-container">
                        <img
                            src={aboutImg}
                            alt="About Zaffiyas"
                            style={{
                                width: '100%',
                                maxWidth: '100%',
                                borderRadius: '12px',
                                boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                                display: 'block'
                            }}
                        />
                    </div>
                    <div className="about-text-container">
                        <p>
                            Welcome to <strong>Zaffiya's Calamares, Pork Liver & Chicken House</strong>!
                            We are dedicated to serving you the freshest and most delicious street-style comfort food.
                            Our special recipe calamares is the talk of the town - crispy on the outside, tender on the inside.
                        </p>
                        <br />
                        <p>
                            Whether you are looking for a quick snack or a full meal with our savory chicken and pork liver dishes,
                            Zaffiya's is the place to be. We pride ourselves on clean preparation and affordable prices.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
