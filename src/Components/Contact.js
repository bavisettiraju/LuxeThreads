import React from "react";

// ContactPage.jsx
// Bootstrap 5 based static Contact page for LuxeThread
// Exported as default. Drop into a React app that includes Bootstrap CSS.

export default function ContactPage() {
  return (
    <main className="bg-light text-dark">
      <section className="container py-5">
        <header className="text-center mb-5">
          <h1 className="fw-bold">Contact Us</h1>
          <p className="text-secondary">We’d love to hear from you. Whether you have a question about our products, sustainability, or anything else — our team is ready to help.</p>
        </header>

        <div className="row g-5">
          <div className="col-md-6">
            <h4 className="fw-bold mb-3">Get in Touch</h4>
            <form onSubmit={(e) => e.preventDefault()} className="needs-validation">
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" className="form-control" id="name" placeholder="Your Name" required />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" className="form-control" id="email" placeholder="you@domain.com" required />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea className="form-control" id="message" rows="5" placeholder="Type your message..." required></textarea>
              </div>
              <button type="submit" className="btn btn-dark">Send Message</button>
            </form>
          </div>

          <div className="col-md-6">
            <h4 className="fw-bold mb-3">Our Details</h4>
            <ul className="list-unstyled">
              <li className="mb-3">
                <i className="bi bi-geo-alt-fill me-2 text-dark"></i>
                LuxeThread HQ, 123 Fashion Street, Mumbai, India
              </li>
              <li className="mb-3">
                <i className="bi bi-telephone-fill me-2 text-dark"></i>
                +91 98765 43210
              </li>
              <li className="mb-3">
                <i className="bi bi-envelope-fill me-2 text-dark"></i>
                support@luxethread.com
              </li>
            </ul>

            <h5 className="fw-bold mt-4 mb-3">Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-dark fs-4"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-dark fs-4"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-dark fs-4"><i className="bi bi-twitter-x"></i></a>
            </div>
          </div>
        </div>

        <footer className="mt-5 text-muted small text-center">
          <p>&copy; {new Date().getFullYear()} LuxeThread — All rights reserved.</p>
        </footer>
      </section>
    </main>
  );
}