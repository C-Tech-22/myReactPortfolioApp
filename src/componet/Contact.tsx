import Mainbg from "../data/Contact.tsx";
import "../styles/Contact.css";
function Contact() {
  const bg = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <section id="contact" className="py-5" style={Mainbg}>
      <div className="container">
        {/* Section Header */}

        <div className="text-center mb-5">
          <h6 className="text-primary fw-bold">CONTACT US</h6>

          <h2 className="fw-bold">Let's Build Something Amazing Together</h2>

          <p className="text-white">
            Have a project idea? Contact ClevTech Global Ventures and let's
            bring your vision to life.
          </p>
        </div>

        <div className="row g-1">
          {/* Contact Information */}

          <div className="col-lg-5 ">
            <div className="card border-0 shadow h-100">
              <div className="card-body p-4">
                <h3 className="fw-bold mb-4">Get In Touch</h3>

                <div className="d-flex mb-4">
                  <i className="bi bi-geo-alt-fill text-primary fs-3 me-3"></i>

                  <div>
                    <h6>Location</h6>
                    <p className="text-muted">Nigeria</p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <i className="bi bi-envelope-fill text-primary fs-3 me-3"></i>

                  <div>
                    <h6>Email</h6>
                    <p className="text-muted">info@clevtech.com</p>
                  </div>
                </div>

                <div className="d-flex mb-4 contact-info-item">
                  <i className="bi bi-telephone text-white fs-3 me-3"></i>

                  <div>
                    <h6>Phone</h6>

                    <p className="text-muted">+234 9073502837</p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <i className="bi bi-clock-fill text-primary fs-3 me-3"></i>

                  <div>
                    <h6>Business Hours</h6>

                    <p className="text-muted">
                      Monday - Saturday
                      <br />
                      8:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

                {/* Social Media */}

                <div>
                  <h6>Follow Us</h6>

                  <a
                    href="#"
                    className="btn btn-outline-primary rounded-circle me-2"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>

                  <a
                    href="#"
                    className="btn btn-outline-dark rounded-circle me-2"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>

                  <a
                    href="#"
                    className="btn btn-outline-success rounded-circle"
                  >
                    <i className="bi bi-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}

          <div className="col-lg-7">
            <div className="card border-0 shadow" style={bg}>
              <div className="card-body p-4">
                <h3 className="fw-bold mb-4">Send Us A Message</h3>

                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Full Name</label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email Address</label>

                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone Number</label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="+234"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Service Needed</label>

                      <select className="form-select">
                        <option>Select Service</option>

                        <option>Website Development</option>

                        <option>Mobile App Development</option>

                        <option>Graphics Design</option>

                        <option>Printing</option>

                        <option>Interior Design</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Project Budget</label>

                    <select className="form-select">
                      <option>Select Budget</option>

                      <option>Below ₦100,000</option>

                      <option>₦100,000 - ₦500,000</option>

                      <option>₦500,000 - ₦1,000,000</option>

                      <option>Above ₦1,000,000</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Message</label>

                    <textarea
                      rows={5}
                      className="form-control"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button className="btn btn-primary btn-lg w-100">
                    <i className="bi bi-send-fill me-2"></i>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
