import React from 'react';
import img1 from '../assets/image.png';
import img2 from '../assets/image copy 2.png';
import img3 from '../assets/image copy 3.png';
import img4 from '../assets/image copy 4.png';
import img5 from '../assets/image copy 5.png';

const images = [img1, img2, img3, img4, img5];

const ImageCarousel = () => {
    return (
        <section className="carousel-section">
            <h2 className="carousel-title">Experience the Taste of <span style={{ color: 'var(--color-secondary)', display: 'block', fontSize: '0.8em' }}>Zaffiya's Calamares, Pork Liver & Chicken House</span></h2>
            <div className="carousel-container">
                <div className="carousel-track">
                    {/* Double the images to create seamless loop */}
                    {images.map((img, index) => (
                        <div className="carousel-slide" key={`original-${index}`}>
                            <img src={img} alt={`Delicious Food ${index + 1}`} />
                        </div>
                    ))}
                    {images.map((img, index) => (
                        <div className="carousel-slide" key={`duplicate-${index}`}>
                            <img src={img} alt={`Delicious Food ${index + 1}`} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImageCarousel;
