import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiPlay } from "react-icons/fi";
import "./HeroSection.css";

import heroImage1 from "../../assets/Mask group (1).png";
import heroImage2 from "../../assets/orange-hero.jpeg";
import heroImage3 from "../../assets/orange-hero-2.jpeg";

const heroImages = [
    heroImage1,
    heroImage2,
    heroImage3,
];

const HeroSection = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    const nextSlide = () => {
        setActiveSlide((prev) => (prev + 1) % heroImages.length);
    };

    const prevSlide = () => {
        setActiveSlide((prev) =>
            prev === 0 ? heroImages.length - 1 : prev - 1
        );
    };

    const [videoOpen, setVideoOpen] = useState(false);

    return (
        <section id="home"
            className="hero-section"
            style={{
                backgroundImage: `url("${heroImages[activeSlide]}")`,
            }}
        >
            <div className="hero-overlay" />

            <div className="container hero-content">
                <div className="row align-items-center h-100">

                    <div className="col-lg-7 col-md-7 hero-text-wrapper">
                        <div className="hero-text">

                            <h1>
                                <span className="thin-text">FRESH</span>
                                <br />

                                <span className="bold-text">JUICY</span>
                                <br />

                                <span className="bold-text">BRIGHT</span>
                            </h1>

                            <p className="hero-description">
                                Streamlining Media Relations for Brands. Orange PR manages
                                media relations, freeing clients to focus on daily operations,
                                while ensuring campaign initiatives are constantly
                                monitored and updated for success.
                            </p>

                        </div>
                    </div>

                    <div className="col-lg-5 col-md-5 hero-video-wrapper">
                        <div className="hero-video-card">

                            {!videoOpen ? (
                                <>
                                    <img
                                        src="/images/hero/video-1.jpg"
                                        alt="Orange PR"
                                    />

                                    <button
                                        className="hero-play-btn"
                                        onClick={() => setVideoOpen(true)}
                                    >
                                        <FiPlay />
                                    </button>
                                </>
                            ) : (
                                <iframe
                                    className="hero-youtube-video"
                                    src="https://www.youtube.com/embed/KJjY-rYz1cA?autoplay=1"
                                    title="Orange PR Video"
                                    allow="autoplay; encrypted-media"
                                    allowFullScreen
                                />
                            )}

                        </div>
                    </div>

                </div>
            </div>

            <div className="hero-slider-controls">
                <div className="container hero-slider-inner">

                    <button className="hero-explore-btn">
                        EXPLORE
                    </button>

                    <div className="hero-slider-arrows">

                        <button onClick={prevSlide}>
                            <FiArrowLeft />
                        </button>

                        <div className="hero-dots">
                            {heroImages.map((_, index) => (
                                <button
                                    key={index}
                                    className={`hero-dot ${activeSlide === index ? "active" : ""
                                        }`}
                                    onClick={() => setActiveSlide(index)}
                                />
                            ))}
                        </div>

                        <button onClick={nextSlide}>
                            <FiArrowRight />
                        </button>

                    </div>

                </div>
            </div>

        </section>
    );
};

export default HeroSection;