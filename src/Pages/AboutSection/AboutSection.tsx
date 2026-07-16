import {
    FiUsers,
    FiCalendar,
    FiAward,
    FiActivity,
} from "react-icons/fi";

import "./AboutSection.css";

import aboutImage from "../../assets/about-image.png";

const AboutSection = () => {
    return (
        <section id="about" className="about-section">

            <div className="about-bg-text">
                ORANGE
            </div>

            <div className="container">

                {/* SECTION HEADING */}
                <div className="about-title">
                    <h2>
                        Think. Create.
                        <br />
                        Promote.
                    </h2>
                </div>

                {/* IMAGE + DESCRIPTION */}
                <div className="row about-content align-items-start">

                    {/* IMAGE */}
                    <div className="col-lg-4 col-md-4 col-12">
                        <div className="about-image-wrapper">
                            <img
                                src={aboutImage}
                                alt="Orange PR"
                            />
                        </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div className="col-lg-8 col-md-8 col-12">
                        <div className="about-description">

                            <p>
                                Orange PR is Dubai’s leading communication company, specializing
                                in cultural, lifestyle, fashion and art. Our agency was founded
                                on a culture of smart strategic thinking, creativity, and
                                innovation that delivers successful solutions to our local,
                                national, and international customers.
                                Our ability to create and execute dynamic, forward-thinking PR
                                campaigns quickly, while maintaining quality, increasing
                                visibility, and achieving the targeted objectives or aims, is the
                                key to our success.
                                By offering a full turn-key solution, companies partner with us
                                because of our unique approach, which allows us to build a solid
                                connection with you and your brand.
                            </p>

                            <button className="about-read-btn">
                                READ MORE
                            </button>

                        </div>
                    </div>

                </div>

            </div>

            {/* STATS */}
            <div className="about-stats">

                <div className="container">

                    <div className="row stats-container">

                        <div className="col-lg-3 col-md-6 col-sm-12 stat-item">
                            <div className="stat-icon">
                                <FiUsers />
                            </div>

                            <div>
                                <span>Our Clients</span>
                                <strong>208</strong>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 col-sm-12 stat-item">
                            <div className="stat-icon">
                                <FiCalendar />
                            </div>

                            <div>
                                <span>Events</span>
                                <strong>355</strong>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 col-sm-12 stat-item">
                            <div className="stat-icon">
                                <FiAward />
                            </div>

                            <div>
                                <span>Years of Experience</span>
                                <strong>10</strong>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 col-sm-12 stat-item">
                            <div className="stat-icon">
                                <FiActivity />
                            </div>

                            <div>
                                <span>Materials</span>
                                <strong>15049</strong>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default AboutSection;