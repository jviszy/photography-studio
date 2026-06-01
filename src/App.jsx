import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import { Camera, X, CheckCircle } from "lucide-react";
import "./App.css";

const galleryItems = [
  {
    title: "Luxury Weddings",
    image:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Studio Portraits",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
  },
  {
    title: "Event Coverage",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
  },
  {
    title: "Fashion Editorials",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop",
  },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);

    const lenis = new Lenis({
      duration: 1.4,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <motion.div
          className="logo-mark"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          LS
        </motion.div>

        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          LUMIÈRE STUDIO
        </motion.h1>

        <motion.div
          className="loader-line"
          initial={{ width: 0 }}
          animate={{ width: "180px" }}
          transition={{ duration: 1.2 }}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="cursor-glow"></div>

      <nav className="navbar">
        <div className="brand">
          <div className="brand-logo">LS</div>
          <h2>Lumière Studio</h2>
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#events">Services</a>
          <a href="#booking">Book</a>
        </div>
      </nav>

      <section className="hero">
        <div className="overlay"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3 }}
        >
          <p className="studio-tag">PREMIUM PHOTOGRAPHY EXPERIENCE</p>

          <h1>
            Photography That <span>Feels</span> Like Memory
          </h1>

          <p className="hero-text">
            Weddings, portraits, fashion, lifestyle and emotional event
            storytelling crafted with cinematic detail.
          </p>

          <a href="#booking" className="btn primary">
            Start Booking
          </a>
        </motion.div>
      </section>

      <section className="about">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Camera size={42} className="camera-icon" />
          <h2>Visual Storytelling</h2>
          <p>
            We don’t just capture faces. We capture presence, emotion, movement
            and the small details that make a moment unforgettable.
          </p>
        </motion.div>
      </section>

      <section className="services" id="events">
        <p className="studio-tag">OUR SERVICES</p>
        <h2>Tailored Photography Packages</h2>

        <div className="service-grid">
          {["Portrait Sessions", "Wedding Coverage", "Event Photography"].map(
            (item, index) => (
              <motion.div
                className={`service-card ${index === 1 ? "featured" : ""}`}
                key={item}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <h3>{item}</h3>
                <p>
                  Premium photography, editing, retouching and delivery designed
                  around your story.
                </p>
                <span>Photography • Retouching • Delivery</span>
              </motion.div>
            )
          )}
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <p className="studio-tag">SELECTED WORK</p>
        <h2>Featured Photography</h2>

        <div className="gallery">
          {galleryItems.map((item, index) => (
            <motion.div
              className={`card ${index === 1 ? "tall" : ""} ${
                index === 3 ? "wide" : ""
              }`}
              key={item.title}
              style={{ backgroundImage: `url(${item.image})` }}
              initial={{ opacity: 0, y: 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.045, rotate: index % 2 ? -1 : 1 }}
              transition={{ duration: 0.8 }}
              onClick={() => setSelectedImage(item)}
            >
              <div className="card-overlay">
                <h3>{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button>
              <X />
            </button>
            <img src={selectedImage.image} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="testimonials">
        <p className="studio-tag">CLIENT WORDS</p>
        <h2>Trusted by Clients</h2>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “The images felt cinematic and emotional. Every important moment
              was captured beautifully.”
            </p>
            <h4>— Wedding Client</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “The session was smooth, professional and the final edits looked
              premium.”
            </p>
            <h4>— Portrait Client</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “They told the full story of our event, not just random pictures.”
            </p>
            <h4>— Event Client</h4>
          </div>
        </div>
      </section>

      <section className="booking" id="booking">
        <p className="studio-tag">BOOK A SESSION</p>
        <h2>Start Your Photography Experience</h2>
        <p>
          Fill the form below. For the demo, this shows an on-site booking
          confirmation instead of sending users away immediately.
        </p>

        <form
          className="booking-form"
          onSubmit={(e) => {
            e.preventDefault();
            setBooked(true);
            e.target.reset();
          }}
        >
          <input name="name" type="text" placeholder="Your Name" required />
          <input name="phone" type="tel" placeholder="Phone Number" required />

          <select name="shootType" required>
            <option value="">Select Shoot Type</option>
            <option>Wedding Photography</option>
            <option>Birthday Shoot</option>
            <option>Portrait Session</option>
            <option>Fashion Shoot</option>
            <option>Corporate Event</option>
          </select>

          <textarea
            name="message"
            placeholder="Tell us about your session"
            required
          ></textarea>

          <button type="submit">Submit Booking Request</button>
        </form>

        {booked && (
          <motion.div
            className="success-message"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CheckCircle size={24} />
            Booking request received. The studio will contact you shortly.
          </motion.div>
        )}
      </section>

      <footer className="footer">
        <div>
          <h2>Lumière Studio</h2>
          <p>
            Premium photography studio for weddings, portraits, fashion and
            unforgettable events.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <a href="#">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#booking">Booking</a>
        </div>

        <div>
          <h4>Contact</h4>
          <p>+234 000 000 0000</p>
          <p>studio@email.com</p>
          <p>Lagos, Nigeria</p>
        </div>

        <div className="footer-bottom">
          <p>
            Demo website — real logo, images, Instagram and WhatsApp links will
            be replaced after client meeting.
          </p>
        </div>
      </footer>
    </div>
  );
}