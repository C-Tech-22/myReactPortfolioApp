import { useState } from "react";

const portfolioData = [
  {
    id: 1,
    title: "School Management System",
    category: "Web Development",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    id: 2,
    title: "Restaurant Website",
    category: "Web Development",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    id: 3,
    title: "Business Logo",
    category: "Graphics",
    image: "https://picsum.photos/600/400?random=3",
  },
  {
    id: 4,
    title: "Flyer Design",
    category: "Graphics",
    image: "https://picsum.photos/600/400?random=4",
  },
  {
    id: 5,
    title: "Luxury Wardrobe",
    category: "Interior",
    image: "https://picsum.photos/600/400?random=5",
  },
  {
    id: 6,
    title: "Modern Kitchen",
    category: "Interior",
    image: "https://picsum.photos/600/400?random=6",
  },
  {
    id: 7,
    title: "Business Card",
    category: "Printing",
    image: "https://picsum.photos/600/400?random=7",
  },
  {
    id: 8,
    title: "Roll-up Banner",
    category: "Printing",
    image: "https://picsum.photos/600/400?random=8",
  },
];

const categories = [
  "All",
  "Web Development",
  "Graphics",
  "Interior",
  "Printing",
];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData
      : portfolioData.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h6 className="text-primary">OUR PORTFOLIO</h6>
          <h2 className="fw-bold">Recent Projects</h2>
        </div>

        {/* Filter Buttons */}

        <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn ${
                activeCategory === category
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}

        <div className="row">
          {filteredProjects.map((project) => (
            <div className="col-lg-4 col-md-6 mb-4" key={project.id}>
              <div className="card border-0 shadow h-100">
                <img
                  src={project.image}
                  className="card-img-top"
                  alt={project.title}
                />

                <div className="card-body">
                  <span className="badge bg-primary mb-2">
                    {project.category}
                  </span>

                  <h5>{project.title}</h5>

                  <button className="btn btn-outline-primary mt-2">
                    View Project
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

export default Portfolio;
