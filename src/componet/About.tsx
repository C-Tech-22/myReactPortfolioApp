import aboutImage from "../assets/images/about.jpg";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4">
            <img
              src={aboutImage}
              alt="About ClevTech"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">
            <h6 className="text-primary fw-bold">ABOUT US</h6>

            <h2 className="fw-bold mb-4">
              We Build Digital Experiences That Grow Businesses
            </h2>

            <p className="text-muted">
              ClevTech Global Ventures is a technology-driven company providing
              professional web development, branding, software solutions,
              printing, interior design, and digital transformation services.
            </p>

            <div className="row mt-4">
              <div className="col-6 mb-3">
                <h4 className="text-primary">100+</h4>
                <p>Completed Projects</p>
              </div>

              <div className="col-6 mb-3">
                <h4 className="text-primary">98%</h4>
                <p>Customer Satisfaction</p>
              </div>

              <div className="col-6">
                <h4 className="text-primary">24/7</h4>
                <p>Support</p>
              </div>

              <div className="col-6">
                <h4 className="text-primary">5★</h4>
                <p>Client Reviews</p>
              </div>
            </div>

            <button className="btn btn-primary mt-3">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
