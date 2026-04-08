import React from 'react'
import Navbar from './components/Navbar.jsx';   
import LandingPage from './Components/LandingPage.jsx';
import Marqee from './Components/Marqee.jsx';
import About from './Components/About.jsx';
import Eyes from './Components/Eyes.jsx';
import Featured from './Components/Featured.jsx';
import Cards from './Components/Cards.jsx';
import Footer from './Components/Footer.jsx';
import LocomotiveScroll from 'locomotive-scroll';
import Files from './Components/Files.jsx';
// import Brothereyes from './Components/Brothereyes.jsx';


function App() {
  
  const locomotiveScroll = new LocomotiveScroll();
  return (
    <div className= "w-full h-screen relative py-8 bg-zinc-100">
        
      <Navbar/>
      <LandingPage/>
      <Marqee/>
      <About/>
      <Eyes/>
      <Featured/>
      <Files/>
      <Cards/>
      <Footer/>
     
    </div>
    
  )
}

export default App;