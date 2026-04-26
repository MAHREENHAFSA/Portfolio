import { useState } from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Skills from './svg/Skills'
import Project from './svg/Projects'
import StarField from './components/starfield'
import About from './svg/About'
import Experience from './svg/Experience'
import Contact from './svg/Contact'
import Footer from './svg/Footer'
import Nebula from './components/Nebula'
import Customcursor from './components/Customcursor'
 

import "./styles/global.css";
import "./App.css"
function App() {
 

  return (
    <>


    <Customcursor />
    <Nebula/>
<StarField/>
    <Navbar/>
    <main>
    <Hero/>
    <About/>
    <Skills/>  
    <Experience/>
    <Project/>
    <Contact/>
    <Footer/>
    </main>
  
   
               
                
    </>
  )
}

export default App
