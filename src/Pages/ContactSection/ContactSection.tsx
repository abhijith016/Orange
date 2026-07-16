import { useState } from "react";
import { toast } from "react-toastify";

import "./ContactSection.css";

import contactImage from "../../assets/contact-image.png";

interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const ContactSection = () => {
  const [formData, setFormData] = useState<ContactForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactForm, string>>
  >({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof ContactForm, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.firstName)) {
      newErrors.firstName = "Enter a valid first name";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.lastName)) {
      newErrors.lastName = "Enter a valid last name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10 digit phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fill all fields correctly");
      return;
    }

    toast.success("Your message has been sent successfully!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-image">
        <img
          src={contactImage}
          alt="Get in touch"
        />
      </div>

      <div className="contact-form-wrapper">

        <div className="contact-form-card">

          <h2>GET IN TOUCH</h2>

          <form onSubmit={handleSubmit} noValidate>

            <div className="row g-3">

              <div className="col-md-6">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? "input-error" : ""}
                />

                {errors.firstName && (
                  <small className="form-error">
                    {errors.firstName}
                  </small>
                )}
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? "input-error" : ""}
                />

                {errors.lastName && (
                  <small className="form-error">
                    {errors.lastName}
                  </small>
                )}
              </div>

              <div className="col-md-6">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "input-error" : ""}
                />

                {errors.email && (
                  <small className="form-error">
                    {errors.email}
                  </small>
                )}
              </div>

              <div className="col-md-6">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    if (value.length <= 10) {
                      setFormData((prev) => ({
                        ...prev,
                        phone: value,
                      }));
                    }

                    setErrors((prev) => ({
                      ...prev,
                      phone: "",
                    }));
                  }}
                  className={errors.phone ? "input-error" : ""}
                />

                {errors.phone && (
                  <small className="form-error">
                    {errors.phone}
                  </small>
                )}
              </div>

              <div className="col-12">
                <textarea
                  name="message"
                  placeholder="Enter your comments here"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? "input-error" : ""}
                />

                {errors.message && (
                  <small className="form-error">
                    {errors.message}
                  </small>
                )}
              </div>

              <div className="col-12">
                <button type="submit">
                  SUBMIT
                </button>
              </div>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;