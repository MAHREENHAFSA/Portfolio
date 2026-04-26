import React from 'react'
import {useEffect} from 'react'
function useReveal(){
    useEffect(()=>{
        const elements = document.querySelectorAll(".reveal");
         const observer=new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if(entry.isIntersecting)
                {
                    entry.target.classList.add("active");
                } 
                else{
                    entry.target.classList.remove("active")
                }
            })
         }) 
    
         elements.forEach((el) => observer.observe(el));
     
         return () => observer.disconnect();
       }, []);
    
    }
export default useReveal;
