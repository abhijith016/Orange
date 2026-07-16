import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import "./Testimonials.css";

import person1 from "../../assets/testimonials-1.png";
import person2 from "../../assets/testimonials-2.png";
import person3 from "../../assets/testimonials-3.png";
import person4 from "../../assets/testimonials-4.png";
import person5 from "../../assets/testimonials-5.png";
import person6 from "../../assets/testimonials-6.png";
import person7 from "../../assets/testimonials-7.png";
import person8 from "../../assets/testimonials-8.png";
// import person2 from "../../assets/about-image.png";
// import person3 from "../../assets/about-image.png";

const testimonials = [
  {
    image: person1,
    name: "James Andrews",
    role: "CEO and Founder of the Company",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    image: person4,
    name: "Sarah Williams",
    role: "Marketing Director",
    text:
      "Orange PR helped us create meaningful communication strategies that connected our brand with the right audience and delivered amazing results.",
  },
  {
    image: person8,
    name: "Michael Anderson",
    role: "Brand Manager",
    text:
      "The team understood our vision perfectly and created a powerful campaign that helped our brand grow and reach new audiences.",
  },
];

const testimonialImages = [
  person1,
  person2,
  person3,
  person4,
  person5,
  person6,
  person7,
  person8,
  person5,
  person2,
  person1,
  person6,
  person3,
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevTestimonial = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) =>
      (prev + 1) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section className="testimonials-section">

      <div className="container">

        {/* IMAGE COLLAGE */}
        <div className="testimonial-collage">

          {testimonialImages.map((image, index) => (
            <div
              key={index}
              className={`testimonial-person testimonial-person-${index + 1}`}
            >
              <img
                src={image}
                alt="Testimonial"
              />
            </div>
          ))}

        </div>

        {/* TITLE */}
        <h2 className="testimonials-title">
          TESTIMONIALS
        </h2>

        {/* CAROUSEL CONTENT */}
        <div
          className="testimonial-content"
          key={activeIndex}
        >

          <div className="testimonial-author-image">
            <img
              src={currentTestimonial.image}
              alt={currentTestimonial.name}
            />
          </div>

          <p className="testimonial-text">
            {currentTestimonial.text}
          </p>

          <h3>
            {currentTestimonial.name}
          </h3>

          <span>
            {currentTestimonial.role}
          </span>

        </div>

        {/* CONTROLS */}
        <div className="testimonial-controls">

          <button
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            <FiArrowLeft />
          </button>

          <span>
            {String(activeIndex + 1).padStart(2, "0")}
            {" / "}
            {String(testimonials.length).padStart(2, "0")}
          </span>

          <button
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            <FiArrowRight />
          </button>

        </div>

      </div>

    </section>
  );
};

export default Testimonials;