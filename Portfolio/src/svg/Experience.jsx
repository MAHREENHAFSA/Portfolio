

import React, { useEffect } from "react";
import "../styles/Experience.css"
const dotColors = ["#22d3ee", "#a78bfa", "#f472b6"];

// Job data
const jobs = [
  
  {
    period: "2023 — 2025",
    role: "Full Stack Developer",
    company: "FULL STACK ACADEMY",
    points: [
      "Built React SPA with real-time features using Socket.io and Redux",
      "Designed MongoDB schemas and optimized queries for 40% performance gain",
      "Developed RESTful APIs consumed by mobile and web clients",
    ],
  },
  {
    period: "2020 — 2020",
    role: "Fund raiser",
    company: "INYF organization",
    points: [
      "Developed responsive React components with 100% test coverage",
      "Collaborated with designers to implement pixel-perfect UIs",
      "Integrated third-party APIs including payment gateways and maps",
    ],
  },
];

function Experience() {
  // Simple scroll animation
  useEffect(() => {
    const elements = document.querySelectorAll(".expreveal");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
        else{
            entry.target.classList.remove("visible");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="Experience">
      <h2>Experience</h2>

      {/* Main container */}
      <div style={{ padding: "20px 40px", position: "relative" }}>
        
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: 30,
            top:0,
            bottom: 0,
            width: 2,
            background: "linear-gradient(to bottom, #22d3ee, transparent)",
          }}
        />

        {/* Loop through jobs */}
        {jobs.map((job, index) => (
        <div className="expreveal"
        style={{
          position: "relative", 
          paddingLeft: "40px",
          marginBottom: "40px",}} key={index} >
    
           <div 
            style={{borderRadius:"50%",background:dotColors[index],position: "absolute",
            left: 24,
            top: 5,
            width: 10,
            height: 10,display:"relative"}}/>
             <p style={{ color: "#22d3ee", fontSize: "12px" }}>
              {job.period}
            </p>

            <h3 >{job.role}</h3>

            <p style={{ color: "#a78bfa" }}>{job.company}</p>

            <ul>
              {job.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
         </div>
       ))}
     </div>
    </section>
  );
}

export default Experience;