import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Ticker from "@/components/Ticker";

export default function AboutPage() {
  return (
    <>
      <Ticker />
      <Header />
      <main>
        <div
          style={{
            position: "relative",
            height: 400,
            overflow: "hidden",
            background:
              "linear-gradient(135deg, #1a1008 0%, #2c1f0a 40%, #0d1520 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url('https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1400&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.4,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: "clamp(40px, 7vw, 80px)",
                fontWeight: 300,
                letterSpacing: ".2em",
                color: "#fff",
              }}
            >
              About Us
            </h1>
            <div
              style={{
                width: 60,
                height: 1,
                background: "#c9a84c",
                margin: "16px auto 0",
              }}
            />
          </div>
        </div>

        <section style={{ background: "#f5f0e6", padding: "80px 40px" }}>
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <span
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "#c9a84c",
                display: "block",
                marginBottom: 16,
              }}
            >
              Our Story
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 400,
                letterSpacing: ".1em",
                marginBottom: 32,
                color: "#0d0d0d",
              }}
            >
              Crafted for the Modern Bangladeshi
            </h2>
            <div
              style={{
                width: 40,
                height: 1,
                background: "#c9a84c",
                margin: "0 auto 40px",
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 15,
                lineHeight: 1.9,
                color: "#555",
                marginBottom: 24,
              }}
            >
              AURLEN was born from a simple belief — that premium quality
              fashion should be accessible to everyone in Bangladesh. We design
              every piece with the modern Bangladeshi man in mind, combining
              international aesthetics with local sensibility.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 15,
                lineHeight: 1.9,
                color: "#555",
                marginBottom: 24,
              }}
            >
              From our signature oversized tees to our premium Eid collections,
              every garment is carefully crafted using quality fabrics and
              attention to detail. We believe in clothing that makes you feel
              confident, comfortable, and uniquely yourself.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 15,
                lineHeight: 1.9,
                color: "#555",
              }}
            >
              Based in Chittagong, Bangladesh — we ship across the country and
              stand behind every product with our 15-day exchange policy.
            </p>
          </div>
        </section>

        <section style={{ background: "#0d0d0d", padding: "80px 40px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <h2
                style={{
                  fontFamily: "var(--font-serif), Georgia, serif",
                  fontSize: "clamp(28px, 4vw, 44px)",
                  fontWeight: 400,
                  letterSpacing: ".1em",
                  color: "#fff",
                }}
              >
                Why AURLEN
              </h2>
              <div
                style={{
                  width: 40,
                  height: 1,
                  background: "#c9a84c",
                  margin: "16px auto 0",
                }}
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 32,
              }}
            >
              {[
                {
                  icon: "✦",
                  title: "Premium Quality",
                  desc: "Every fabric is hand-selected for comfort, durability, and style that lasts.",
                },
                {
                  icon: "◎",
                  title: "Fast Delivery",
                  desc: "Free delivery on orders over ৳2,500 across Bangladesh within 2-3 days.",
                },
                {
                  icon: "↩",
                  title: "15-Day Exchange",
                  desc: "Not satisfied? Exchange hassle-free within 15 days of purchase.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    background: "#141414",
                    border: "1px solid #2a2a2a",
                    padding: "40px 32px",
                    textAlign: "center",
                    transition: "border-color .3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "#c9a84c")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "#2a2a2a")
                  }
                >
                  <div
                    style={{ fontSize: 28, color: "#c9a84c", marginBottom: 20 }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "#fff",
                      marginBottom: 16,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "rgba(255,255,255,.5)",
                      lineHeight: 1.8,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
