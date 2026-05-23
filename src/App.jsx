import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div className="card">
      <img
        src="https://img.freepik.com/premium-vector/waffle-vector-background-food-wafer-illustration-dessert-design-graphic-pattern-texture-s_1013341-99178.jpg?w=360"
        alt="Waffle Home"
        className="hero-image"
      />

      <h2>Freshly Made Waffles 🧇</h2>

      <p>
        Welcome to Waffle Delight! We serve warm, crispy, and delicious waffles
        made fresh every day. Perfect for snacks, desserts, or cravings anytime.
      </p>
    </div>
  );
}

function About() {
  return (
    <div className="card">
      <img
        src="https://media.craiyon.com/2025-06-08/JhmQu5O8RPyuj7S2pWFjkg.webp"
        alt="About Waffle"
        className="hero-image"
      />

      <h2>About Waffle Delight</h2>

      <p>
        Waffle Delight started with a simple dream — to bring joy through
        affordable and tasty waffles. We focus on quality ingredients, creative
        toppings, and a cozy food experience.
      </p>

      <p>
        From classic waffles to modern flavors, we aim to satisfy every sweet
        craving.
      </p>
    </div>
  );
}

function Contact() {
  return (
    <div className="card">
      <h2>Contact Us 📞</h2>

      <p>
        We’d love to hear from you! Reach out for orders, inquiries, or feedback.
      </p>

      <div className="contact-box">
        <p><b>Email:</b> waffledelight@gmail.com</p>
        <p><b>Phone:</b> 0912-345-6789</p>
        <p><b>Location:</b> Waffle provice, Waffy street.</p>
        <p><b>Opening Hours:</b> 9:00 AM - 9:00 PM</p>
      </div>

      <p className="note">
        🚚 We also accept online orders and delivery requests nearby.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <nav>
          <div className="nav-left">
            🧇 Waffle Delight
          </div>

          <div className="nav-right">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}