import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import { Camera, MessageCircle, X } from "lucide-react";
import "./App.css";

const galleryItems = [
  {
    title: "Weddings",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Portrait Sessions",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Concerts & Events",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Fashion Photography",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);

    const lenis = new Lenis({
      duration: 1.2,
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
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Lumière
        </motion.h1>

        <motion.div
          className="loader-line"
          initial={{ width: 0 }}
          animate={{ width: "180px" }}
          transition={{ duration: 1.5, delay: 0.4 }}
        />
      </div>
    );
  }

  return (
    <div
      className="app"
      onMouseMove={(e) => {
        const glow = document.querySelector(".mouse-glow");

        if (glow) {
          glow.style.left = `${e.clientX}px`;
          glow.style.top = `${e.clientY}px`;
        }
      }}
    >
      <div className="mouse-glow"></div>

      <nav className="navbar">
        <h2>Lumière</h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#events">Services</a>
          <a href="#booking">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="overlay"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <p className="studio-tag">LUXURY PHOTOGRAPHY STUDIO</p>

          <h1>
            Capturing <span>Moments</span> <br />
            That Feel Alive
          </h1>

          <p className="hero-text">
            Weddings, portraits, fashion and timeless visual storytelling.
          </p>

          <div className="hero-buttons">
            <a
              href="https://wa.me/2340000000000"
              target="_blank"
              className="btn primary"
            >
              <MessageCircle size={18} />
              Book on WhatsApp
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              className="btn secondary"
            >
              <span>📸</span>
              Instagram
            </a>
          </div>
        </motion.div>
      </section>

      <section className="about">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <Camera size={40} className="camera-icon" />

          <h2>Visual Storytelling</h2>

          <p>
            Every image is crafted to preserve emotions, energy and moments
            that deserve to live forever.
          </p>
        </motion.div>
      </section>

      <section className="services">
        <p className="studio-tag">OUR SERVICES</p>

        <h2>Tailored Photography Packages</h2>

        <div className="service-grid">
          <motion.div
            className="service-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3>Studio Portraits</h3>

            <p>
              Clean, premium portraits for birthdays, personal branding and
              profiles.
            </p>

            <span>Portraits • Editing • Retouching</span>
          </motion.div>

          <motion.div
            className="service-card featured"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3>Wedding Coverage</h3>

            <p>
              Full storytelling coverage for traditional, white and civil
              weddings.
            </p>

            <span>Photos • Highlights • Albums</span>
          </motion.div>

          <motion.div
            className="service-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3>Event Photography</h3>

            <p>
              Professional coverage for birthdays, corporate events, concerts
              and launches.
            </p>

            <span>Events • Guests • Moments</span>
          </motion.div>
        </div>
      </section>

      <section className="floating-showcase">
        <div>
          <p className="studio-tag">CINEMATIC EXPERIENCE</p>

          <h2>Frames That Move With Emotion</h2>

          <p>
            A visual experience built to make every visitor feel the quality,
            depth and emotion behind the studio’s work.
          </p>
        </div>

        <div className="floating-images">
          <img src={galleryItems[0].image} alt="" />
          <img src={galleryItems[1].image} alt="" />
          <img src={galleryItems[3].image} alt="" />
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <h2>Featured Work</h2>

        <motion.div
          className="gallery"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              className={`card ${
                index === 1 ? "tall" : ""
              } ${index === 3 ? "wide" : ""}`}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: index * 0.15 }}
              whileHover={{ scale: 1.04 }}
              onClick={() => setSelectedImage(item)}
              style={{
                backgroundImage: `url('${item.image}')`,
              }}
            >
              <div className="card-overlay">
                <h3>{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button>
            <X size={30} />
          </button>

          <img src={selectedImage.image} alt="" />

          <h3>{selectedImage.title}</h3>
        </div>
      )}

      <section className="events" id="events">
        <p className="studio-tag">WHAT WE COVER</p>

        <h2>Photography for Every Occasion</h2>

        <div className="event-grid">
          <div>Wedding Ceremonies</div>
          <div>Birthday Shoots</div>
          <div>Fashion Campaigns</div>
          <div>Corporate Events</div>
          <div>Graduation Shoots</div>
          <div>Baby Showers</div>
          <div>Concerts</div>
          <div>Studio Portraits</div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-box">
          <h2>250+</h2>
          <p>Events Covered</p>
        </div>

        <div className="stat-box">
          <h2>120+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="stat-box">
          <h2>8+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat-box">
          <h2>15k+</h2>
          <p>Photos Delivered</p>
        </div>
      </section>

      <section className="testimonials">
        <p className="studio-tag">CLIENT WORDS</p>

        <h2>What Clients Say</h2>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “The photos felt alive. Every smile, every detail, every emotion
              was captured beautifully.”
            </p>

            <h4>— Wedding Client</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “Professional, creative and easy to work with. The final images
              looked premium.”
            </p>

            <h4>— Portrait Client</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “They didn’t just cover our event, they told the story of the
              entire day.”
            </p>

            <h4>— Event Client</h4>
          </div>
        </div>
      </section>

      <section className="booking" id="booking">
        <h2>Ready to Book a Session?</h2>

        <p>
          Reach the studio instantly through WhatsApp or send a booking request
          directly from the website.
        </p>

        <div className="hero-buttons">
          <a
            href="https://wa.me/2340000000000"
            target="_blank"
            className="btn primary"
          >
            <MessageCircle size={18} />
            Book on WhatsApp
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            className="btn secondary"
          >
            <span>📸</span>
            Book on Instagram
          </a>
        </div>

        <form
          className="booking-form"
          onSubmit={(e) => {
            e.preventDefault();

            const name = e.target.name.value;
            const phone = e.target.phone.value;
            const shootType = e.target.shootType.value;
            const message = e.target.message.value;

            const whatsappMessage =
              `Hello, I want to book a photography session.%0A%0A` +
              `Name: ${name}%0A` +
              `Phone: ${phone}%0A` +
              `Shoot Type: ${shootType}%0A` +
              `Message: ${message}`;

            window.open(
              `https://wa.me/2340000000000?text=${whatsappMessage}`,
              "_blank"
            );
          }}
        >
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            required
          />

          <select
            name="shootType"
            required
          >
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

          <button type="submit">
            Send Booking Request
          </button>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <h2>Lumière</h2>

          <p>
            Luxury photography studio focused on timeless storytelling,
            cinematic visuals and unforgettable moments.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>

          <a href="#">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#events">Services</a>
          <a href="#booking">Book Session</a>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>

          <p>+234 000 000 0000</p>
          <p>studio@email.com</p>
          <p>Lagos, Nigeria</p>
        </div>

        <div className="footer-bottom">
          <p>
            Demo website — final images, studio details and booking links will
            be customized for the client.
          </p>
        </div>
      </footer>

      <a
        href="https://wa.me/2340000000000"
        className="floating-btn"
        target="_blank"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}