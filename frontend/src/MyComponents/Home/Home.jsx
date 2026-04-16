import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

import headerImg1 from "../../Data/main-header-1.jpg";
import headerImg2 from "../../Data/main-header-1.jpg";
import headerImg3 from "../../Data/main-header-2.jpg";
import gallery from "../../Data/thumb-gallery.jpg";
import amenities from "../../Data/thumb-amneities.jpg";
import packagesImg from "../../Data/thumb-packages.jpg";
import page4 from "../../Data/cta.jpg";
import img1 from "../../Data/features/1.jpg";
import img2 from "../../Data/features/2.jpg";
import img3 from "../../Data/features/3.jpg";
import img4 from "../../Data/features/4.jpg";
import img5 from "../../Data/features/5.jpg";
import img6 from "../../Data/features/6.jpg";
import bgImg from "../../Data/6.jpg";

const Home = () => {
  return (
    <main className="premium-home">

      {/* ================= HERO CAROUSEL ================= */}
      <div
        id="home-carousel"
        className="carousel slide carousel-fade position-relative"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
             <div className="hero-overlay"></div>
             <img src={headerImg1} className="d-block w-100 hero-img" alt="slide1" />
             <div className="carousel-caption">
                <span className="location-tag animate-slide-up">PARADISE FOUND</span>
                <h1 className="display-1 fw-bold animate-fade-in">Hideaway Resort</h1>
                <p className="animate-slide-up delay-1">The Art of Luxury Living</p>
                <div className="mt-4 animate-fade-in delay-2">
                   <Link to="/rooms" className="btn btn-gold btn-lg px-5 py-3 rounded-0 fw-bold">BOOK NOW</Link>
                </div>
             </div>
          </div>
          <div className="carousel-item">
             <div className="hero-overlay"></div>
             <img src={headerImg3} className="d-block w-100 hero-img" alt="slide3" />
             <div className="carousel-caption">
                <span className="location-tag animate-slide-up">PRIVATE ESCAPE</span>
                <h1 className="display-1 fw-bold">Relax & <em>Rejuvenate</em></h1>
                <p>Bespoke experiences tailored just for you</p>
                <div className="mt-4">
                   <Link to="/packages" className="btn btn-gold-outline btn-lg px-5 py-3 rounded-0 fw-bold">OUR OFFERS</Link>
                </div>
             </div>
          </div>
        </div>
      </div>


      {/* ================= QUICK NAV ================= */}
      <section id="home-quick-nav" className="py-5 bg-darker">
        <div className="container">
          <div className="row g-0 text-center shadow-lg rounded overflow-hidden">
            <div className="col-md-4">
              <Link to="/gallery" className="quick-nav-item">
                 <img src={gallery} alt="Gallery" />
                 <div className="label">THE GALLERY</div>
              </Link>
            </div>
            <div className="col-md-4 border-start border-end border-dark">
              <Link to="/amenities" className="quick-nav-item">
                 <img src={amenities} alt="Amenities" />
                 <div className="label">LUXURY AMENITIES</div>
              </Link>
            </div>
            <div className="col-md-4">
              <Link to="/packages" className="quick-nav-item">
                 <img src={packagesImg} alt="Packages" />
                 <div className="label">SPECIAL OFFERS</div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section id="home-about" className="py-100">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
               <div className="about-img-stack">
                  <img src={img1} className="img-main shadow-lg" alt="resort" />
                  <img src={img2} className="img-sub shadow-lg" alt="resort sub" />
                  <div className="experience-badge">
                     <span className="number">10+</span>
                     <span className="text">Years of<br/>Excellence</span>
                  </div>
               </div>
            </div>
            <div className="col-lg-6 ps-lg-5">
              <h5 className="text-gold tracking-widest mb-3">SINCE 2012</h5>
              <h2 className="display-4 fw-bold mb-4">Hideaway Resort Story</h2>
              <p className="lead text-secondary mb-4">
                A sanctuary where nature meets absolute luxury. Explore our curated spaces designed for the discerning traveler.
              </p>
              <div className="row g-4 mb-5">
                 <div className="col-6">
                    <h4 className="fw-bold gold-text">Private & Secure</h4>
                    <p className="small text-muted">Complete privacy in our secluded gardens.</p>
                 </div>
                 <div className="col-6">
                    <h4 className="fw-bold gold-text">Ocean Front</h4>
                    <p className="small text-muted">Breathtaking views from every corner.</p>
                 </div>
              </div>
              <Link to="/rooms" className="btn btn-gold px-5 py-3 fw-bold rounded-0">EXPLORE OUR ROOMS</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PAGE 4 (CTA) ================= */}
      <section id="home-page4" className="parallax-section" style={{backgroundImage: `url(${page4})`}}>
        <div className="hero-overlay-dark"></div>
        <div className="content container text-center position-relative z-1">
          <h2 className="display-3 fw-bold mb-4">
            Eagerly <em>waiting</em> to welcome you.
          </h2>
          <Link to="/rooms">
            <button className="btn btn-gold btn-lg px-5 py-3 fw-bold rounded-0 mt-3">CONSIDER YOUR STAY</button>
          </Link>
        </div>
      </section>

      {/* ================= PAGE 5 (CONTACT & SOCIAL) ================= */}
      <section id="home-page5" className="py-5">
        <div className="container">
          <div className="row g-5">

            <div className="col-lg-6">
              <h5 className="mb-4 text-uppercase tracking-wide">
                Paradise Island, Stone Ridge, NY 12345
              </h5>
              <div className="map-container rounded overflow-hidden shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d27228.31301290907!2d72.5796329!3d23.05191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1756983407823!5m2!1sen!2sin"
                  style={{ border: 0, width: "100%", height: "350px" }}
                  loading="lazy"
                  title="Google Map"
                ></iframe>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="text-uppercase tracking-wide m-0">Follow Us</h5>
                <span className="text-muted small">Instagram / Facebook / Twitter</span>
              </div>

              <div className="row g-2">
                <div className="col-4"><img src={img1} className="img-fluid rounded hover-zoom" alt="social 1" /></div>
                <div className="col-4"><img src={img2} className="img-fluid rounded hover-zoom" alt="social 2" /></div>
                <div className="col-4"><img src={img3} className="img-fluid rounded hover-zoom" alt="social 3" /></div>
                <div className="col-4"><img src={img4} className="img-fluid rounded hover-zoom" alt="social 4" /></div>
                <div className="col-4"><img src={img5} className="img-fluid rounded hover-zoom" alt="social 5" /></div>
                <div className="col-4"><img src={img6} className="img-fluid rounded hover-zoom" alt="social 6" /></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PAGE 6 (NEWSLETTER) ================= */}
      <section
        id="home-page6"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="overlay"></div>
        <div className="content container text-center">
          <h2 className="newsletter-title">Join the <em>Hideaway</em> Newsletter</h2>
          <p className="newsletter-subtitle text-light">Subscribe to receive updates and promotional offers.</p>

          <form className="newsletter-form mt-4 mx-auto">
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter Email Here"
                className="form-control"
                required
              />
              <button className="btn btn-gold px-4 fw-bold" type="submit">Subscribe</button>
            </div>
          </form>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer id="home-footer">
        <div className="container text-center py-4">
          <p className="mb-2 text-muted">© Hideaway Resort 2026 | Developed by Aryan & Krish</p>
          <div className="footer-links">
            <Link to="/">Home</Link> | <Link to="/rooms">Book Now</Link> | <span>Contact</span> | <span>Events</span> | <span>Policies</span>
          </div>
        </div>
      </footer>

    </main>
  );
};

export default Home;
;