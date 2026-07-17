import plans from "../data/pricing.tsx";

function Pricing() {
  return (
    <section id="pricing" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h6 className="text-primary">OUR PRICING</h6>
          <h2 className="fw-bold">Choose Your Package</h2>
          <p className="text-muted">
            Flexible pricing designed for businesses of every size.
          </p>
        </div>

        <div className="row">
          {plans.map((plan) => (
            <div className="col-lg-4 col-md-6 mb-4" key={plan.id}>
              <div
                className={`card border-${plan.color} shadow-lg h-100 ${
                  plan.popular ? "border-3" : ""
                }`}
              >
                {plan.popular && (
                  <div className="card-header bg-primary text-white text-center fw-bold">
                    ⭐ MOST POPULAR
                  </div>
                )}

                <div className="card-body text-center">
                  <i
                    className={`${plan.icon} display-4 text-${plan.color}`}
                  ></i>

                  <h3 className="mt-3">{plan.name}</h3>

                  <span className={`badge bg-${plan.color} mb-3`}>
                    {plan.badge}
                  </span>

                  <h1 className={`display-4 fw-bold text-${plan.color}`}>
                    {plan.price}
                  </h1>

                  <p className="text-muted">One-time Payment</p>

                  <ul className="list-group list-group-flush my-4">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="list-group-item">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className={`btn btn-${plan.button} w-100`}>
                    Choose Plan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
