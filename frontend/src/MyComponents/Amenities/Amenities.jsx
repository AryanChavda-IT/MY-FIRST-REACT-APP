import React from "react";
import "./Amenities.css";

const Amenities = () => {
  const amenityList = [
    { title: "Infinity Swimming Pool", icon: "🌊", desc: "Enjoy panoramic views while swimming in our temperature-controlled infinity pool." },
    { title: "Spa & Wellness Center", icon: "🧘‍♀️", desc: "Rejuvenate your senses with holistic treatments and world-class therapies." },
    { title: "Private Beach Access", icon: "🏖️", desc: "Step out onto pristine, untouched sands reserved exclusively for our guests." },
    { title: "Free High-Speed WiFi", icon: "⚡", desc: "Stay connected anytime, anywhere within the resort premises." },
    { title: "Multi-Cuisine Restaurant", icon: "🍽️", desc: "Savor exquisite culinary delights prepared by internationally acclaimed chefs." },
    { title: "Gym & Fitness Center", icon: "🏋️", desc: "Keep up with your fitness regime using our state-of-the-art equipment." },
    { title: "Airport Pickup & Drop", icon: "✈️", desc: "Experience seamless travel with our luxury chauffeur services." },
    { title: "24/7 Room Service", icon: "🛎️", desc: "Enjoy personalized dining and assistance around the clock." },
    { title: "Bonfire & Outdoor Activities", icon: "🔥", desc: "Create unforgettable memories under the starlit sky." },
    { title: "Luxury Bar & Lounge", icon: "🍸", desc: "Sip on signature cocktails crafted by expert mixologists." }
  ];

  return (
    <main className="amenities-page">
      <section className="amenities-hero">
        <div className="container text-center text-white">
          <h1 className="display-4 fw-bold mb-3 section-title-gold">Bespoke <em>Amenities</em></h1>
          <p className="lead opacity-75 mx-auto" style={{maxWidth: '600px'}}>Designed for the discerning traveler, our facilities promise unparalleled comfort, privacy, and indulgence.</p>
        </div>
      </section>

      <section className="amenities-grid py-5">
        <div className="container">
          <div className="row g-5">
            {amenityList.map((am, i) => (
              <div className="col-lg-4 col-md-6" key={i}>
                <div className="premium-amenity-card">
                  <div className="amenity-icon">{am.icon}</div>
                  <h4 className="fw-bold gold-text mb-3">{am.title}</h4>
                  <p>{am.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Amenities;
