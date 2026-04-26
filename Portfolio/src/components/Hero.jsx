import React from "react";
import useScroll from "../hooks/useScroll";
import "../styles/Hero.css";
import Contact from "../svg/Contact";
function Hero() {

    useScroll();


   const heroStyle={
    display:"flex", 
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: "100vh",
    maxWidth: "1000px",
    margin: "0 auto",
    gap: "50px",
    }

   
  
  
   const buttonBase={
    padding: "10px 20px",
    textDecoration: "none",
    fontSize: "14px",
    borderRadius: "4px",
   }

   const button={
display:"flex",
justifyContent:"flex-start",
gap:"50px"
   }
   


  return (   
 <>
  
 <section  style={heroStyle}>
 

<div style={{position:"absolute"}} >
<p  className="fade" style={{animationDelay:"0.3s",color:"cyan",}}>Full Stack Developer</p>
 <h1>
    <span  className="fade" style={{animationDelay:"0.5s",color:"white",fontSize:"60px"}} >MAHREEN </span>
        <br/> &nbsp; &nbsp; &nbsp;<span className="fade" style={{animationDelay:"1s",color:"cyan" ,fontSize:"60px",}}>HAFSA</span></h1>
        <p className="fade" style={{animationDelay:"1.2s",color:"white"}}>
            mern full stack developer
        </p>
        <p className="fade"  style={{animationDelay:"1.5s",color:"cyan"}}>
        I build modern web apps using React, Node.js, and MongoDB.
        </p>
        <div style={button}>
        <a  className="fade" href=""  style={{...buttonBase, animationDelay:"1.6s",
         border: "1px solid cyan",  color: "cyan"}}>view work</a>
        <a className="fade"  href="./svg/Contact.jsx" style={{...buttonBase, animationDelay:"1.7s", 
        border: "1px solid cyan",  color: "cyan"}} >contact</a>
        </div>
        </div>
        <img className="fade"  src="/images/astronaut.gif"  style={{  width: "700px",
      height: "auto",position:"relative",
      animationDelay: "1.5s",marginLeft:"400px"}} />


 </section>
 </>
  );
}
export default Hero;