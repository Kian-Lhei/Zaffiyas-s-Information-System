import React from 'react';
import menuImg1 from '../assets/Menus.png';
import menuImg2 from '../assets/Menus2.png';

const Menu = () => {
    return (
        <section id="menu" className="menu-section">
            <div className="container">
                <h2 className="section-title">Our Menu</h2>

                <div className="menu-display" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
                    <img
                        src={menuImg1}
                        alt="Zaffiyas Menu Page 1"
                        style={{
                            maxWidth: '500px',
                            width: '100%',
                            height: 'auto',
                            borderRadius: '8px',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                        }}
                    />
                    <img
                        src={menuImg2}
                        alt="Zaffiyas Menu Page 2"
                        style={{
                            maxWidth: '500px',
                            width: '100%',
                            height: 'auto',
                            borderRadius: '8px',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Menu;
