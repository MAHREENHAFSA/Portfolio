import React, { useEffect } from "react";
import "../styles/Skills.css";

const skkills=[{name:"HTML & CSS",level:100},
{name:"javascript",level:89},{name:"MONGODB",level:50},{name:"Reactjs",level:70},
{name:"Bootstrap",level:80},{name:"Express",level:80},{name:"Nodejs",level:70},
{name:"AI",level:60}]

function Skills() {
    useEffect(()=>{
        const elements=document.querySelectorAll(".skillreveal");
        const bars=document.querySelectorAll(".bar");
        const observer=new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if(entry.isIntersecting)
                {
                    entry.target.classList.add("visible");
                
            
                if(entry.target.dataset.width)
                {
                    entry.target.style.width=entry.target.dataset.width+"%";
                }}
                else{
                    entry.target.classList.remove("visible");
                }
            })
        })

        elements.forEach((el) => observer.observe(el));
        bars.forEach((bar) => observer.observe(bar));
    
        return () => observer.disconnect();
    },[])

return(
    <section id="skills" style={{marginTop:"250px"}}>
        <h2  className="skillreveal" style={{animationDelay:"0.3s"}}>SKILLS</h2>
        <div className="skillreveal" style={{display:"grid" ,gridTemplateColumns:"1fr 1fr 1fr",margin:"150px 100px"}} >
           {skkills.map((skkill)=>{return(
            <div  key={skkill.name} className="skillreveal glasscard"  style={{ animationDelay:"0.5s"}}>
                <h3 className="skillreveal">{skkill.name}</h3>
             
            <button>{skkill.level} "%</button>
                <div style={{ background: "#333", height: "5px" }}>

                <div className="bar"  data-width={skkill.level}
                   style={{
                      width: "0%",
                      height: "100%",
                       background: "cyan",
                    transition: "2s" }} />   
                </div>
            </div>
           )
           })}



        </div>
   




    </section>

)
}
 
export default Skills;