import { useEffect, useRef, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import "./WhatWeDo.css";

import mediaImage from "../../assets/pr-media.webp";
import influencerImage from "../../assets/pr-media-2.jpeg";
import eventsImage from "../../assets/pr-media-3.jpg";

const experts = [
    {
        title: "Media Relations",
        image: mediaImage,
        description:
            "Orange PR builds strong media relations and creates meaningful communication for brands.",
    },
    {
        title: "Influencer Management",
        image: influencerImage,
        description:
            "We connect brands with the right influencers to create authentic and impactful campaigns.",
    },
    {
        title: "Events",
        image: eventsImage,
        description:
            "From concept to execution, we create memorable events that connect brands with people.",
    },
];

const WhatWeDo = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const cardsRef = useRef<HTMLDivElement>(null);

    const nextCard = () => {
        setActiveIndex((prev) => (prev + 1) % experts.length);
    };

    useEffect(() => {
        const activeCard = cardsRef.current?.children[
            activeIndex
        ] as HTMLElement;

        if (activeCard) {
            activeCard.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center",
            });
        }
    }, [activeIndex]);

    return (
        <section id="services" className="what-we-do-section">

            <div className="what-we">

                <div className="row align-items-center">

                    {/* LEFT CONTENT */}
                    <div className="col-lg-4 col-md-4 what-we-do-content">

                        <h2>
                            WHAT WE DO
                            <br />
                            <strong>EXPERTS</strong>
                        </h2>

                        <p className="what-we-do-subtitle">
                            We build brands.
                        </p>

                        <p className="what-we-do-description">
                            Lorem Ipsum is simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum has been the industry's standard dummy text.
                        </p>

                        <button className="what-we-do-btn">
                            READ MORE
                        </button>

                        <div className="what-we-do-pagination">
                            <span>
                                {String(activeIndex + 1).padStart(2, "0")}
                            </span>

                            <span>/ 03</span>
                        </div>

                    </div>

                    {/* RIGHT CARDS */}
                    <div className="col-lg-8 col-md-8">

                        <div className="row">

                            <div
                                className="experts-cards"
                                ref={cardsRef}
                            >

                                {experts.map((expert, index) => {

                                    const position =
                                        (index - activeIndex + experts.length) %
                                        experts.length;

                                    return (
                                        <div
                                            key={expert.title}
                                            className={`expert-card expert-card-${position}`}
                                            onClick={() => setActiveIndex(index)}
                                        >

                                            <img
                                                src={expert.image}
                                                alt={expert.title}
                                            />

                                            <div className="expert-card-overlay" />

                                            <div className="expert-card-content">

                                                <h3>{expert.title}</h3>

                                                <p>{expert.description}</p>

                                            </div>

                                            {position === 0 && (
                                                <button
                                                    className="expert-next-btn"
                                                    onClick={nextCard}
                                                >
                                                    <FiArrowRight />
                                                </button>
                                            )}

                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default WhatWeDo;