export default function Home() {
  return (
    <div style={{ fontFamily: "Segoe UI, Arial, sans-serif", backgroundColor: "#fdfdfd", color: "#222" }}>
      {/* Navbar */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 60px",
          backgroundColor: "#0d1b2a",
          color: "white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: "bold", letterSpacing: "1px" }}>
          Global Creative Studio
        </h1>
        <nav style={{ display: "flex", gap: "30px", fontSize: "16px" }}>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>Home</a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>Services</a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>Portfolio</a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 40px",
          background: "linear-gradient(135deg, #ffffff, #e6faff)",
        }}
      >
        <div style={{ maxWidth: "500px", marginRight: "40px" }}>
          <h2 style={{ fontSize: "48px", color: "#0d1b2a", marginBottom: "20px", lineHeight: "1.2" }}>
            Designing <span style={{ color: "#1e90ff" }}>World-Class</span> Experiences
          </h2>
          <p style={{ fontSize: "18px", marginBottom: "30px", color: "#333" }}>
            We are a global creative agency delivering top-notch design, branding,
            and marketing solutions that inspire businesses and engage customers.
          </p>
          <button
            style={{
              backgroundColor: "#1e90ff",
              color: "white",
              padding: "14px 28px",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            Get Started
          </button>
        </div>
        {/* Hero Image */}
        <div style={{ maxWidth: "500px" }}>
          <img
            src="/agency.jpg"
            alt="Creative Agency"
            style={{
              width: "100%",
              borderRadius: "16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            }}
          />
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: "80px 40px", textAlign: "center", backgroundColor: "#f9f9f9" }}>
        <h3 style={{ fontSize: "36px", marginBottom: "50px", color: "#0d1b2a" }}>Our Services</h3>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "12px",
              width: "280px",
              boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h4 style={{ fontSize: "22px", marginBottom: "15px", color: "#1e90ff" }}>Branding</h4>
            <p>Crafting powerful brand identities that make businesses unforgettable.</p>
          </div>
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "12px",
              width: "280px",
              boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h4 style={{ fontSize: "22px", marginBottom: "15px", color: "#1e90ff" }}>Web Design</h4>
            <p>Modern, responsive, and engaging websites for a global audience.</p>
          </div>
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "12px",
              width: "280px",
              boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h4 style={{ fontSize: "22px", marginBottom: "15px", color: "#1e90ff" }}>Marketing</h4>
            <p>Global campaigns that connect with people everywhere.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#0d1b2a",
          color: "white",
          textAlign: "center",
          padding: "30px",
          marginTop: "60px",
        }}
      >
        <p style={{ margin: 0, fontSize: "16px" }}>
          © 2025 Global Creative Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
