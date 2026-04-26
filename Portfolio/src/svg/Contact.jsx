// ============================================================
// Contact.jsx — Centred contact section with social links and email.
// ============================================================

import React, { useEffect } from "react";

// Social link data: icon SVG path, label, and URL
const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/MAHREENHAFSA",
    // SVG path that draws the GitHub logo
    path: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/mahreenn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "GMAIL",
    href: "mahreenhafsa11@gmail.com",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

function Contact() {
  // Scroll-reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" style={{ textAlign: "center" }}>
      {/* Limit max width and centre horizontally */}
      <div style={{ maxWidth: 650, margin: "0 auto" }}>

        {/* Centre-aligned section tag */}
        <div className="section-tag" style={{ justifyContent: "center" }}>
       Contact
        </div>

        <h2 className="section-title">
          Initiate <span className="glow-cyan">Contact</span>
        </h2>

        {/* Glass card containing all contact elements */}
        <div className="glass-card reveal" style={{ padding: "4rem 3rem" }}>

          {/* Subtitle */}
          <p style={{
            fontSize: "1rem",
            color: "rgba(226,232,240,0.5)",
            lineHeight: 1.8, marginBottom: "2.5rem",
          }}>
            Open to new missions, freelance projects, and full-time opportunities.
            Let's build something extraordinary together.
          </p>

          {/* Social link buttons */}
          <div style={{
            display: "flex", justifyContent: "center",
            gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem",
          }}>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: "flex", alignItems: "center", gap: "0.6rem",
                  fontFamily: "'Space Mono',monospace",
                  fontSize: "0.72rem", letterSpacing: "2px",
                  textDecoration: "none", padding: "0.75rem 1.5rem",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(226,232,240,0.6)",
                  borderRadius: 2, transition: "all 0.3s", cursor: "none",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#22d3ee";
                  e.currentTarget.style.color = "#22d3ee";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(226,232,240,0.6)";
                }}
              >
                
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d={link.path} />
                </svg>
                {link.label}
              </a>
            ))}
          </div>

        
          <a
            href="mahreenhafsa11@gmail.com"
            style={{
              fontFamily: "'Orbitron',monospace",
              fontSize: "1.1rem",
              background: "linear-gradient(135deg,#22d3ee,#a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700, letterSpacing: "1px",
              textDecoration: "none",
            }}
          >
          mahreenhafsa11@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;