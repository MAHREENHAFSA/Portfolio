import React, { useEffect } from "react";
import "../styles/Projects.css"
const projects = [
  {
    title: "Zerodha Dashboard clone",
    type: "Trading dashboard",
    desc: "A responsive clone of the Zerodha trading dashboard showing stock data, portfolio insights,and charts with a clean UI.",
    stack: ["MongoDB", "React", "Node"],
  },
  {
    title: "TODO list",
    type: "Everyday task webdesign",
    desc: "It manages your everyday to-do list and makes ur day easier",
    stack: ["HTML", "CSS", "React","Js"],
  },
  {
    title: "Zerodha website ",
    type: "Zerodha trading web design",
    desc: "This is an advertisement and also the website which gives you all the details and contact of this website",
    stack: ["HTML", "CSS", "React"],
  },
  {
    title:"FoodMart Web Design",
    type:"foodmart ",
    desc:"A visually appealing grocery/e-commerce website design focusing on UI/UX and responsive layouts.",
    stack:["HTML","CSS","Js"],
  }
  ,
  {
    title:"Full Stack Academy Website Design",
    type:"academy website",
    desc:"A clean and responsive educational platform UI showcasing courses, instructors, and student features.",
    stack:["HTML","CSS"]
  },
  {
    title:"Airbnb Clone",
    type:"booking website",
    desc:"A full-stack clone of Airbnb with property listings, booking functionality, authentication, and responsive UI.",
    stack:["React"," Node.js"," Express", "MongoDB"," JavaScript", "CSS"],
  }
,
  {
    title: "AI Restaurant Website",
    type: "AI assistance in a rest.",
    desc: "A modern restaurant website featuring AI-based recommendations, interactive UI, and responsive design.",
    stack: ["React"," Node.js", "OpenAI API", "JavaScript", "CSS"],
  },
  {
    title: "AI Assistant Chatbot",
    type: "AI assisting bot",
    desc: "An AI-powered chatbot that answers user queries in real time using API integration and natural language responses.",
    stack: ["React"," Node.js", "OpenAI API", "JavaScript", "CSS"],
  },
];

function Projects() {

  // scroll animation
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
        }
      });
    }, { threshold: 0.2 });

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects">
      <h2>Projects</h2>

      {/* GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr  ",position:"relative",margin:"80px 100px",
        gap: "50px"
      }}>

        {projects.map((p, index) => (
          <div key={index} className="reveal card">

           
            <h3>{p.title}</h3>
            <p style={{ color: "violet" }}>{p.type}</p>

            <p>{p.desc}</p>

            
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
              {p.stack.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>

            {/* BUTTONS */}
            <div style={{ marginTop: "10px" }}>
              <button className="btn">Live</button>
              <button className="btn-outline">Code</button>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;