
import React, { useEffect, useRef } from "react";
 
const styles={
    dot:{position:"fixed",
left:0,top:0,width:12,height:12,
background:"#22d3ee",borderRadius:"50%",pointerEvents:"none",
zIndex:9999,transform:"translate(-50%,-50%)",mixBlendMode:"screen",
boxShadow: "0 0 12px #22d3ee, 0 0 30px #22d3ee",
transition: "width 0.2s, height 0.2s",
        
    },
    ring:
    {position:"fixed",left:0,top:0,
    width:50,height:54,
    background:"transparent",
     border: "1px solid #22d3ee",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 9997,            // Just under the dot
    transform: "translate(-50%,-50%)",
    transition: "width 0.3s, height 0.3s", cursor :"none",

    }
}
function Customcursor()
{
    const dotRef=useRef(null);
    //here dotRef will store small cursor now

    const ringRef=useRef(null);
    //here ringRef will store the bigger ring element


    
    useEffect(()=>{
//function usef to runs when mouse moves
const moveCursor=(e)=>{
  if(dotRef.current){
    dotRef.current.style.left=e.clientX+"px"; //mouse X position
    dotRef.current.style.top=e.clientY+"px"; //mouse Y position
  }
  if(ringRef.current)
  {
    ringRef.current.style.left=e.clientX+"px";
    ringRef.current.style.top=e.clientY+"px";
  }
};
document.addEventListener("mousemove",moveCursor);
return()=>{document.removeEventListener("mousemove",moveCursor);}
    },[]);

    
return(<>
<div ref={dotRef} style={styles.dot} />
<div ref={ringRef} style={styles.ring}/>
 </>)}
export default Customcursor;