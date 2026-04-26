import React from 'react'
import {useEffect} from "react"

function useSkills(){
    useEffect(()=>{
        const elements=document.querySelector(".revealskill");
        const observer=new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if(entry.is)
            })
        })

    },[])

}
export default useSkills;