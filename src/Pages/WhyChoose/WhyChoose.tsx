import "./WhyChoose.css";

import cardImage1 from "../../assets/about-image.png";
import cardImage2 from "../../assets/about-image.png";
import cardImage3 from "../../assets/about-image.png";

const chooseCards = [
  {
    number: "01",
    title: "MARKET ENTRY",
    image: cardImage1,
    description:
      "We provide end-to-end PR and digital marketing solutions for businesses entering new markets.",
  },
  {
    number: "02",
    title: "STRONG MEDIA RELATIONSHIPS",
    image: cardImage2,
    description:
      "Our network spans top media and influencers, creating strong relationships for your brand.",
  },
  {
    number: "03",
    title: "LOCALIZED STRATEGY",
    image: cardImage3,
    description:
      "We tailor our campaigns to resonate with local audiences, culture and market needs.",
  },
];

const WhyChoose = () => {
  return (
    <section className="why-choose-section">

      <div className="container">

        <div className="why-choose-box">

          <h2>WHY CHOOSE CONCEPT PR?</h2>

          <div className="choose-cards">

            {chooseCards.map((card, index) => (
              <div
                className={`choose-card choose-card-${index + 1}`}
                key={card.number}
              >

                <div className="choose-card-top">

                  <span className="choose-number">
                    {card.number}
                  </span>

                  <img
                    src={card.image}
                    alt={card.title}
                  />

                </div>

                <div className="choose-card-content">

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default WhyChoose;