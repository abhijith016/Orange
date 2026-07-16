import {
  FiArrowRight,
  FiMapPin,
  FiSmartphone,
  FiMail,
} from "react-icons/fi";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">

      {/* NEWSLETTER */}

      <div className="footer-newsletter">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-5 col-md-6">

              <h2>Newsletter</h2>

              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy text.
              </p>

            </div>

            <div className="col-lg-6 offset-lg-1 col-md-6">

              <div className="newsletter-input">

                <input
                  type="email"
                  placeholder="Enter your email address"
                />

                <button>
                  <FiArrowRight />
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* FOOTER MAIN */}

      <div className="footer-main">

        <div className="container">

          <div className="row">

            {/* ABOUT */}

            <div className="col-lg-6 col-md-6 footer-about">

              <h2>ORANGE PR</h2>

              <p>
                Orange PR is Dubai's leading communication company, specializing
                in cultural, lifestyle, fashion and art. Our agency was founded
                on a culture of smart strategic thinking, creativity, and
                innovation that delivers successful solutions to our local,
                national, and international customer base. Our ability to create
                and execute dynamic, forward-thinking PR campaigns quickly, while
                maintaining quality, increasing visibility, and achieving the
                targeted objectives or aims, is the key to our success.
              </p>

            </div>


            {/* QUICK LINKS */}

            <div className="col-lg-3 col-md-3 footer-links">

              <h3>QUICK LINKS</h3>

              <a href="#home">HOME</a>
              <a href="#services">PR SERVICES</a>
              <a href="#about">ABOUT US</a>
              <a href="#contact">CONTACT US</a>

            </div>


            {/* CONTACT */}

            <div className="col-lg-3 col-md-3 footer-contact">

              <h3>CONTACT INFO</h3>

              <div className="footer-contact-item">
                <FiMapPin />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=FD+First+Floor+Incubator+Building+Masdar+City+Abu+Dhabi+United+Arab+Emirates"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FD - First Floor Incubator Building
                  <br />
                  Masdar City, Abu Dhabi
                  <br />
                  United Arab Emirates
                </a>
              </div>

              <div className="footer-contact-item">
                <FiSmartphone />

                <a href="tel:+971585873195">
                  +971 58 58 7 3195
                </a>
              </div>

              <div className="footer-contact-item">
                <FiMail />

                <a href="mailto:maria@orangepragency.com">
                  maria@orangepragency.com
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* FOOTER BOTTOM */}

      <div className="footer-bottom">

        <div className="container">

          <div className="footer-bottom-inner">

            <p>
              © 2025 Orange PR Agency. &nbsp;|&nbsp; Design & Development by :
              MightyWarners Technologies
            </p>

            <div className="footer-socials">

              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaLinkedinIn />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaPinterestP />
              </a>

              <a href="#">
                <FaYoutube />
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;