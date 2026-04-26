import React, { useEffect } from 'react'

function useScroll()
{
    useEffect(()=>{
        const elements=document.querySelectorAll(".fade");

        const observer=new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if(entry.isIntersecting)
                {
                    entry.target.classList.add("active")
                }
                else{
                    entry.target.classList.remove("active");
                }
            })
           
        })
        elements.forEach((el)=>observer.observe(el));
            
        return()=>observer.disconnect();
    },[])

}
export default useScroll;