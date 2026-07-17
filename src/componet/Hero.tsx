function Hero() {
  return (
    <section
      id="home"
      className="bg-dark text-white text-center py-5"
      style={{ minHeight: "90vh" }}
    >
      <div className="container">
        <h1 className="display-4 fw-bold">ClevTech Global Ventures</h1>

        <p className="lead mt-4">
          Building Modern Websites, Business Solutions, Branding, Printing &
          Interior Designs.
        </p>

        <button className="btn btn-success btn-lg mt-4 me-3">
          <a href="#contact" className="text-white text-decoration-none">
            Hire Us
          </a>
        </button>

        <button className="btn btn-outline-light btn-lg mt-4">
          <a href="#portfolio" className="text-white text-decoration-none">
            View Portfolio
          </a>
        </button>
      </div>
    </section>
  );
}

export default Hero;
