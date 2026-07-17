import "bootstrap/dist/js/bootstrap.bundle.min.js";

const services = [
  {
    icon: "bi-code-slash",
    title: "Website Development",
    description: "Responsive and modern business websites.",
  },
  {
    icon: "bi-phone",
    title: "Mobile Apps",
    description: "Android and iOS applications.",
  },
  {
    icon: "bi-laptop",
    title: "Software Development",
    description: "Custom web applications and business systems.",
  },
  {
    icon: "bi-palette",
    title: "Graphic Design",
    description: "Creative branding and visual identity.",
  },
  {
    icon: "bi-printer",
    title: "Printing Services",
    description: "Quality printing for businesses.",
  },
  {
    icon: "bi-house-door",
    title: "Interior Design",
    description: "Modern furniture and interior solutions.",
  },
];

function Services() {
  return (
    <section id="services" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h6 className="text-primary">OUR SERVICES</h6>

          <h2 className="fw-bold">What We Do</h2>
        </div>

        <div className="row">
          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className={`${service.icon} display-4 text-primary`}></i>

                  <h4 className="mt-3">{service.title}</h4>

                  <p className="text-muted">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
