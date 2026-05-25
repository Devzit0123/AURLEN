"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Ticker from "@/components/Ticker";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle = {
    width: "100%",
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    padding: "14px 16px",
    fontFamily: "var(--font-sans), sans-serif",
    fontSize: 13,
    color: "#fff",
    outline: "none",
    transition: "border-color .2s",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    fontFamily: "var(--font-sans), sans-serif",
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: ".18em",
    textTransform: "uppercase" as const,
    color: "rgba(255,255,255,.45)",
    display: "block",
    marginBottom: 8,
  };

  return (
    <>
      <Ticker />
      <Header />
      <main>
        <div
          style={{
            position: "relative",
            height: 360,
            overflow: "hidden",
            background: "linear-gradient(135deg, #1a1008 0%, #0d1520 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url('https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1400&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.35,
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
              Contact Us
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

        <section style={{ background: "#0d0d0d", padding: "80px 40px" }}>
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
            }}
          >
            {/* Info */}
            <div>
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
                Get In Touch
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-serif), Georgia, serif",
                  fontSize: 40,
                  fontWeight: 400,
                  color: "#fff",
                  letterSpacing: ".08em",
                  marginBottom: 24,
                }}
              >
                We'd Love to Hear From You
              </h2>
              <div
                style={{
                  width: 40,
                  height: 1,
                  background: "#c9a84c",
                  marginBottom: 40,
                }}
              />

              {[
                {
                  icon: "📞",
                  label: "Phone / WhatsApp",
                  value: "+880 1313 767 678",
                  href: "tel:+8801313767678",
                },
                {
                  icon: "✉️",
                  label: "Email",
                  value: "info@aurlenbd.com",
                  href: "mailto:info@aurlenbd.com",
                },
                {
                  icon: "📍",
                  label: "Location",
                  value: "Chittagong, Bangladesh",
                  href: "#",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{ display: "flex", gap: 16, marginBottom: 32 }}
                >
                  <div style={{ fontSize: 24, width: 40, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-sans), sans-serif",
                        fontSize: 9,
                        fontWeight: 600,
                        letterSpacing: ".2em",
                        textTransform: "uppercase",
                        color: "#888",
                        marginBottom: 6,
                      }}
                    >
                      {item.label}
                    </div>
                    <a
                      href={item.href}
                      style={{
                        fontFamily: "var(--font-sans), sans-serif",
                        fontSize: 15,
                        color: "#fff",
                        textDecoration: "none",
                        transition: "color .2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "#c9a84c")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "#fff")
                      }
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}

              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {[
                  {
                    color: "#25D366",
                    href: "https://wa.me/8801313767678",
                    label: "WhatsApp",
                  },
                  { color: "#1877F2", href: "#", label: "Facebook" },
                  { color: "#E1306C", href: "#", label: "Instagram" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: s.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      textDecoration: "none",
                      fontSize: 12,
                      fontWeight: 700,
                      fontFamily: "var(--font-sans), sans-serif",
                      transition: "transform .2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    {s.label[0]}
                  </a>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              {sent ? (
                <div
                  style={{
                    background: "#141414",
                    border: "1px solid #c9a84c",
                    padding: "60px 40px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                  <h3
                    style={{
                      fontFamily: "var(--font-serif), Georgia, serif",
                      fontSize: 28,
                      color: "#fff",
                      marginBottom: 12,
                    }}
                  >
                    Message Sent!
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "rgba(255,255,255,.5)",
                    }}
                  >
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: 20 }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 16,
                    }}
                  >
                    <div>
                      <label style={labelStyle}>Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        style={inputStyle}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor = "#c9a84c")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor = "#2a2a2a")
                        }
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        style={inputStyle}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor = "#c9a84c")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor = "#2a2a2a")
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "#c9a84c")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "#2a2a2a")
                      }
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Message</label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "#c9a84c")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "#2a2a2a")
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      background: "#c9a84c",
                      color: "#0d0d0d",
                      border: "none",
                      padding: "16px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "background .2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#a07e30")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "#c9a84c")
                    }
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
