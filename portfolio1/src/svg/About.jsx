import React, { useEffect } from "react";
import useReveal from "../hooks/useReveal";
import "../styles/About.css"
// Simple scroll reveal hook

// Stats data
const stats=[{num:"2+", label:"EXPERIENCE"},{num:"6+",label:"PROJECT"}
,{num:"10+",label:"ASSIGNMENT"},{num:"7+",label:"programming languages"}];
function About() {
  useReveal();

  return (
    <section id="about"  >
 
 <div  style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",animationDelay:"0.5s"}} >
    <h2  className="reveal" style={{textAlign:"center"}}> ABOUT ME</h2>
    <div   className="reveal"  style={{marginRight:"20px",animationDelay:"1s"}} >

      <p>Frontend Developer with 1+ year of hands-on experience building responsive,
         accessible, 
         and user-friendly web interfaces using HTML, CSS, JavaScript, and React.
          
       </p>
          <p> Skilled in developing reusable UI components, integrating REST APIs, and improving 
          application performance and accessibility. Passionate about clean code and problem-solving,
           with growing expertise in Data Structures & Algorithms, AI fundamentals,
            and advanced web development..</p>
        
      </div>
    <div className="reveal"  style={{display:"grid",gridTemplateColumns:"1fr 1fr " ,gap:"10px",
    animationDelay:"0.8s"}}>
        {stats.map((item)=>{return(
            <div  className="glassCard" key={item.label}>
                <h1>{item.num}</h1>
                <p>{item.label}</p>
                </div>
        )})}

    </div>

 </div>

      

 
  
    </section>
  );
}

export default About;