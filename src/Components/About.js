import React from "react";
import aboutimg from "./assets/about.webp"

// AboutLuxeThread.jsx
// Single-file React component (Bootstrap 5) for a static "About" page
// Exported as default. Drop into a React app that includes Bootstrap CSS.

export default function AboutLuxeThread() {
  return (
    <main className="bg-light text-dark">
      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-md-6">
             <h1 className="display-5 fw-bold mb-3">
               About LuxeThread
            </h1>
            <p className="text-uppercase text-muted small mb-2">Elevated everyday wear — crafted with intention</p>
           
            <p className="lead text-secondary">
              LuxeThread blends timeless silhouettes with responsible materials to create clothing
              that feels premium, fits easily, and lasts. We design for people who want pieces that
              work hard in their wardrobe — and for the planet.
            </p>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <a href="#shop" className="btn btn-dark btn-lg shadow-sm">
                Shop the collection
              </a>
              <a href="#sustainability" className="btn btn-outline-secondary btn-lg">
                Our sustainability promise
              </a>
            </div>
          </div>
          <div className="col-md-6">
            <img
              src={aboutimg}
              alt="LuxeThread clothing on a display"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>

        <div id="why" className="row mt-5 g-4">
          {[
            {
              title: "Design Philosophy",
              body:
                "Minimal, intentional, and utility-forward. We start with the wearer's life — clothes should make the day easier, not louder.",
            },
            {
              title: "Materials & Craft",
              body:
                "We use certified organic cotton, recycled fibers, and low-impact dyes. Partner factories are audited for fair labor and quality.",
            },
            {
              title: "Durability & Care",
              body:
                "Simple repairs, timeless cuts, and clear care instruction mean pieces stay in rotation for years — saving money and waste.",
            },
          ].map((card) => (
            <div key={card.title} className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{card.title}</h5>
                  <p className="card-text text-secondary">{card.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div id="sustainability" className="mt-5 p-5 bg-white rounded shadow-sm">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h2 className="fw-bold">Sustainability you can trust</h2>
              <p className="text-secondary">
                We measure our impact and set annual targets for reduced water use, lower carbon
                footprint, and responsible material sourcing. When possible we choose recycled
                packaging and climate-neutral shipping.
              </p>
            </div>
            <div className="col-md-4 d-flex justify-content-around">
              <div className="text-center">
                <p className="h3 fw-bold mb-0">65%</p>
                <p className="small text-muted">Recycled / organic fabrics</p>
              </div>
              <div className="text-center">
                <p className="h3 fw-bold mb-0">24/7</p>
                <p className="small text-muted">Customer support</p>
              </div>
            </div>
          </div>
        </div>

        <div id="team" className="mt-5">
          <h3 className="fw-bold mb-3">Meet the makers</h3>
          <p className="text-secondary mb-4">
            A small team of designers, cutters, and stitchers who obsess over fit.
          </p>
          <div className="row g-4">
            {[
              { name: "Amina K.", role: "Founder & Creative Director" },
              { name: "Ravi P.", role: "Head of Production" },
              { name: "Leah S.", role: "Sustainability Lead" },
            ].map((p) => (
              <div key={p.name} className="col-md-4">
                <div className="d-flex align-items-center p-3 bg-white rounded shadow-sm">
                  <div className="rounded-circle bg-light d-flex justify-content-center align-items-center me-3" style={{ width: "56px", height: "56px" }}>
                    <span className="fw-bold text-muted">{p.name.split(" ")[0][0]}</span>
                  </div>
                  <div>
                    <div className="fw-semibold">{p.name}</div>
                    <div className="text-muted small">{p.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="cta" className="mt-5 p-5 bg-white rounded shadow-sm d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <h4 className="fw-bold">Want to see our lookbook?</h4>
            <p className="text-secondary mb-0">Sign up for seasonal drops, behind-the-scenes, and care guides.</p>
          </div>
          <form className="d-flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              aria-label="email"
              type="email"
              placeholder="you@domain.com"
              className="form-control"
            />
            <button className="btn btn-dark">Subscribe</button>
          </form>
        </div>

        <footer className="mt-5 text-muted small text-center">
          <p>
            &copy; {new Date().getFullYear()} LuxeThread — Designed for everyday refinement. All rights
            reserved.
          </p>
        </footer>
      </section>
    </main>
  );
}
