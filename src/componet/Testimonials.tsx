import testimonials from "../data/testimonials";
import "../styles/Testimonials.css";
function Testimonials() {
  return (
    <section id="testimonials" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h6 className="text-primary fw-bold">CLIENT TESTIMONIALS</h6>

          <h2 className="fw-bold">What Our Clients Say</h2>

          <p className="text-muted">
            Trusted by businesses, organizations and individuals.
          </p>
        </div>

        <div
          id="testimonialCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >
          <div className="carousel-inner">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div className="card border-0 shadow-lg rounded-4">
                      <div className="card-body p-5 text-center">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="rounded-circle mb-4 shadow"
                          width="120"
                          height="120"
                        />

                        <div className="mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <i
                              key={i}
                              className="bi bi-star-fill text-warning fs-5 me-1"
                            ></i>
                          ))}
                        </div>

                        <p className="lead fst-italic text-muted mb-4">
                          "{testimonial.review}"
                        </p>

                        <h4 className="fw-bold mb-1">{testimonial.name}</h4>

                        <p className="text-muted mb-2">
                          {testimonial.position} • {testimonial.company}
                        </p>

                        <span className="badge bg-primary px-3 py-2">
                          {testimonial.service}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon bg-dark rounded-circle p-3"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon bg-dark rounded-circle p-3"></span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
