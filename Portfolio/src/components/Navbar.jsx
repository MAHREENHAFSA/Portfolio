import React from "react";


function Navbar() {
 const navStyle={
position:"fixed",
width:"100%",
top:0,display:"flex",
justifyContent:"space-evenly",
alignItems:"center",
background: "rgba(0,0,0,0.2)",
 }
 const logoStyle={ color: "white",

 fontSize: "40px",
 fontWeight: "bold",
 textDecoration: "none",

 }
 const linkStyle={
    listStyle:"none",
    display:"flex",
    gap:"40px",
   

 }
 const listStyle={ textDecoration:"none",color:"white", fontSize:"25px",

 }
  return (
   <nav  style={navStyle}>
    <a style={logoStyle}>MAHREEN HAFSA</a>
    <ul style={linkStyle}>
        <li ><a href="#about" style={listStyle}>About</a></li> 
        <li ><a  href="#skills" style={listStyle}>Skills</a></li>  
        <li ><a href="#projects" style={listStyle}>Projects</a></li>  
        <li ><a href="#Experience" style={listStyle}>Experience</a></li>   

       
        
    </ul>


   </nav>
  );
}

export default Navbar;
